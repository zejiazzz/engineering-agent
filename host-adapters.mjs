import { lstatSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";

const skillPath = "skills/engineering-agent/SKILL.md";
const skillMarker = "<!-- business-agent-managed: engineering-agent -->";
const designSkill = "ui-design-explorer-skill";

const adapters = {
  codex: {
    title: "Codex",
    root: () => process.env.CODEX_HOME || join(homedir(), ".codex"),
    instructions: "AGENTS.md",
    roleExtension: "toml",
  },
  "claude-code": {
    title: "Claude Code",
    root: () => process.env.CLAUDE_CONFIG_DIR || join(homedir(), ".claude"),
    instructions: "CLAUDE.md",
    fallbackSkill: skillPath,
    roleExtension: "md",
  },
  cursor: {
    title: "Cursor",
    root: () => join(homedir(), ".cursor"),
    skill: skillPath,
    roleExtension: "md",
  },
  workbuddy: {
    title: "WorkBuddy",
    root: () => join(homedir(), ".workbuddy"),
    skill: skillPath,
  },
  "deepseek-harness": {
    title: "DeepSeek Harness",
    root: () => process.env.DSH_HOME || join(homedir(), ".dsh"),
    instructions: "AGENTS.md",
    skill: skillPath,
  },
  opencode: {
    title: "OpenCode",
    root: () =>
      join(
        process.env.XDG_CONFIG_HOME || join(homedir(), ".config"),
        "opencode"
      ),
    instructions: "AGENTS.md",
    roleExtension: "md",
  },
};

export const hostIds = Object.keys(adapters);

function reviewEntryInstructions(packageDir) {
  return "遵守目标项目指令和 .agent-harness.json，按主 Agent 实际装配的 code-review 入口及项目适配器审查。入口未随任务传入时，从目标项目根目录用 Node 调用 " +
    JSON.stringify(join(packageDir, "compose.mjs")) +
    "，以 code-review 为参数核对有效入口。仅在项目沿用默认入口时读取共用审查流程，插件已关闭或装配失败时如实回报。";
}

function reviewerPrompt(packageDir) {
  return [
    "你是独立的只读代码审查角色。只执行只读检查，禁止修改文件、暂存、提交、推送、安装依赖或触发外部业务操作。",
    reviewEntryInstructions(packageDir),
    "前端改动按需读取实际装配的前端规范及项目覆盖。审查证据和权限以当前宿主实际能力为准。",
  ].join("\n");
}

function designSkillInstructions(packageDir) {
  const bundledEntry = join(packageDir, "skills", designSkill, "SKILL.md");
  return [
    "遵守项目设计规则。项目或宿主明确禁用该技能，或所选入口访问被拒时，停止依赖该技能的工作并回报限制，禁止改用其他副本。",
    "优先读取项目指定的技能入口。项目未指定入口时，若本次明确选用已启用的宿主同名技能 " + designSkill + "，读取其实际入口。",
    "两者均未选用（包括宿主未预装）时，用文件读取工具（如 Read）直接读取共享包内置入口 " +
      JSON.stringify(bundledEntry) + "，按该文件所在目录解析相对资源。所需文件缺失或不可读时回报受影响的工作。",
  ].join("");
}

function designerPrompt(packageDir) {
  return [
    "你是 UI 设计子 Agent。按主 Agent 交付的用户路径、页面现状、项目角色约束和实际装配的入口及适配器工作。",
    designSkillInstructions(packageDir),
    "按本次设计范围覆盖页面布局、组件与交互状态。需要出稿时，使用宿主可用的设计工具或在主 Agent 指定的工作区范围内制作可预览设计文件或独立原型，也可返回可预览附件。提供文件、附件或实有链接，注明已核对的画面与待确认项。",
    "写入 Figma 等远端设计工具须具备实际写入能力和本次目标的明确授权。若只有只读材料且无法生成可预览产物，交回设计说明与限制，标记待出稿。",
    "禁止编写或修改业务代码、暂存或提交、启动其他角色。推送和角色协作由主 Agent 按授权安排。",
  ].join("\n");
}

const nativeRoles = [
  {
    name: "code-reviewer",
    description: "独立只读审查变更，核对项目契约、回归风险和验证证据。",
    prompt: reviewerPrompt,
    claudeToolPolicy: "tools: Read, Glob, Grep, Bash",
    deniedActions: ["edit"],
  },
  {
    name: "ui-designer",
    description: "根据用户路径与项目约束设计 UI，交付可预览设计稿、交互状态和开发交接说明。",
    prompt: designerPrompt,
    claudeToolPolicy: "tools: Read, Glob, Grep, Write, Edit, WebFetch, WebSearch",
    deniedActions: ["shell", "subagent"],
  },
  {
    name: "product-manager",
    description: "编写和优化需求文档，查证业务规则与用户路径，明确验收预期和待决定的取舍。",
    entry: "roles/product-manager.md",
    claudeToolPolicy: "disallowedTools: Agent, Task, Bash",
    deniedActions: ["shell", "subagent"],
  },
  {
    name: "developer",
    description: "遵守项目规范，按依赖拆分开发任务，在指定文件内实现并自测。",
    entry: "roles/developer.md",
    claudeToolPolicy: "disallowedTools: Agent, Task",
    deniedActions: ["subagent"],
  },
  {
    name: "tester",
    description: "编写用例与测试资产，从实际入口执行测试，回报结果和证据。",
    entry: "roles/tester.md",
    claudeToolPolicy: "disallowedTools: Agent, Task",
    deniedActions: ["subagent"],
  },
];

function nativeRole(host, role, packageDir) {
  const prompt = role.prompt ? role.prompt(packageDir) : [
    "你是 " + role.name + "。项目指定的职责定义优先。沿用共用职责时，读取本角色入口 " + JSON.stringify(join(packageDir, role.entry)) + "。",
    "遵守目标项目指令、项目角色约束、主 Agent 实际装配的入口及项目适配器。只写本次分配的文件，交回产物、验证和待确认项。",
    "仅在当前任务授权范围内使用宿主提供的连接器。外部写入须符合本角色职责，并获得针对该目标的明确授权。禁止暂存、提交、推送和启动其他角色。角色派发和 Git 交付由主 Agent 负责。",
  ].join("\n");
  const marker = "business-agent-managed: " + role.name;
  if (host === "codex") {
    const fields = [
      "# " + marker,
      "name = " + JSON.stringify(role.name),
      "description = " + JSON.stringify(role.description),
      "developer_instructions = " + JSON.stringify(prompt),
    ];
    if (role.name === "ui-designer") fields.push("features.request_permissions_tool = false");
    return fields.join("\n") + "\n";
  }
  const fields = ["description: " + JSON.stringify(role.description)];
  if (host !== "opencode") fields.unshift("name: " + role.name);
  if (host === "claude-code") {
    fields.push(role.claudeToolPolicy, "model: inherit");
  }
  if (host === "cursor") {
    fields.push("model: inherit");
    if (role.name === "code-reviewer") fields.push("readonly: true");
  }
  if (host === "opencode") {
    fields.push("mode: subagent", "permissions:");
    for (const action of role.deniedActions) {
      fields.push("  - action: " + action, '    resource: "*"', "    effect: deny");
    }
  }
  return (
    "---\n" +
    fields.join("\n") +
    "\n---\n\n<!-- " +
    marker +
    " -->\n\n" +
    prompt +
    "\n"
  );
}

function instructions(adapter, packageDir) {
  const dispatch = adapter.roleExtension
    ? "需要分派且项目未指定该职责的角色时，调用宿主登记的相应命名角色。"
    : "需要分派且项目未指定该职责的角色时，主 Agent 将对应名称、职责入口和限定的写入范围交给宿主可用的独立子任务。设计子任务不改业务代码、不提交、不启动其他角色，写入远端设计工具需有明确授权。无法交付可预览产物时回报限制。";
  return (
    [
      "## 研发 Agent",
      "",
      "处理当前仓库的需求分析、UI 设计与出稿、实现、验证、代码审查或 Git 交付时，先读取 " +
        JSON.stringify(join(packageDir, "core.md")) +
        "。用户明确说「用研发 Agent」时进入同一流程。纯问答沿用当前会话。",
      "在目标仓库读取可选的 .agent-harness.json，并按任务装配共用能力和项目适配器。项目指定的角色优先。主 Agent 按用户目标、项目约定及已启用且命中的规则选择产品、UI 设计、开发、测试或独立审查。简单改动可由主 Agent 直接完成，适用的独立验收门禁仍须执行。",
      dispatch + "每次只交给被派角色自己的职责入口、本次范围、适用的项目规则与适配器、产物和验收要求。项目定义覆盖相应共用职责时，传入实际采用的定义。",
      ...nativeRoles.filter((role) => role.entry).map((role) =>
        role.name + "：" + role.description + "共用职责入口 " + JSON.stringify(join(packageDir, role.entry))
      ),
      "ui-designer：主 Agent 向每个 UI 设计执行者（包括项目指定的角色）传入以下内置技能绝对路径与选用规则，并附上实际选用的入口、项目规则和设计产物的授权范围。",
      designSkillInstructions(packageDir),
      "code-reviewer：将以下指令交给独立只读审查者。" + reviewEntryInstructions(packageDir),
      "子角色禁止暂存、提交、推送和启动其他角色。主 Agent 按用户授权、项目提交规则和已启用的 git-delivery（auto-commit）完成 Git 交付。",
      "缺少独立执行能力时如实报告受影响的职责，按项目门禁记录待验。",
      "按 acceptance 入口设计和执行用例、真实验收、续验及验收排障。",
      "实际命令、模型、连接器及审批由当前宿主提供，并按项目约定和用户授权使用。",
    ].join("\n") + "\n"
  );
}

// 只更新安装器曾通过 --bundle-only 部署的后备 Skill。
function hasManagedSkill(path) {
  try {
    return lstatSync(path).isFile() &&
      readFileSync(path, "utf8").split(/\r?\n/).includes(skillMarker);
  } catch (error) {
    if (["ENOENT", "ENOTDIR", "EACCES", "EPERM"].includes(error.code)) return false;
    throw error;
  }
}

/** 各宿主仅部署入口和角色。任务、模型与授权由宿主执行。 */
export function hostPlan(id, packageDir, options) {
  if (!Object.hasOwn(adapters, id)) throw new Error("未知宿主：" + id);
  const adapter = adapters[id];
  const root = resolve(options.hostDir || adapter.root());
  const body = instructions(adapter, packageDir);
  const outputs = [];
  if (adapter.instructions && !options.bundleOnly) {
    outputs.push({
      path: join(root, adapter.instructions),
      kind: "instructions",
      content: body,
    });
  }
  let skill = adapter.skill;
  if (adapter.fallbackSkill &&
      (options.bundleOnly || hasManagedSkill(join(root, adapter.fallbackSkill)))) {
    skill = adapter.fallbackSkill;
  }
  if (skill) {
    const header = [
      "---",
      "name: engineering-agent",
      "description: 使用组织的研发 Agent 流程处理需求分析、UI 设计与出稿、代码实现、用例与真实验收、续验、验收排障、审查、飞书缺陷和 Git 交付。用户说「用研发 Agent」时调用。",
      "---",
      "",
      skillMarker,
      "",
    ].join("\n");
    outputs.push({
      path: join(root, skill),
      kind: "managed",
      marker: "business-agent-managed: engineering-agent",
      content: header + "\n" + body,
    });
  }
  if (adapter.roleExtension) {
    for (const role of nativeRoles) {
      outputs.push({
        path: join(root, "agents", role.name + "." + adapter.roleExtension),
        kind: "managed",
        marker: "business-agent-managed: " + role.name,
        content: nativeRole(id, role, packageDir),
      });
    }
  }
  return {
    id,
    title: adapter.title,
    root,
    outputs,
    hasNativeReviewer: Boolean(adapter.roleExtension),
    hasNativeDesigner: Boolean(adapter.roleExtension),
  };
}
