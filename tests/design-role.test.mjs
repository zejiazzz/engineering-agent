import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { test } from "node:test";
import { hostIds, hostPlan } from "../host-adapters.mjs";

const engineeringSkillMarker = "business-agent-managed: engineering-agent";

function assertDesignSources(prompt, bundle) {
  const bundledSkill = join(bundle, "skills", "ui-design-explorer-skill", "SKILL.md");
  assert.ok(prompt.includes(JSON.stringify(bundledSkill)), bundledSkill);
  assert.match(prompt, /优先读取项目指定的技能入口/);
  assert.match(prompt, /明确选用已启用的宿主同名技能 ui-design-explorer-skill/);
  assert.match(prompt, /宿主未预装.*直接读取共享包内置入口/);
  assert.match(prompt, /按该文件所在目录解析相对资源/);
  assert.match(prompt, /明确禁用该技能.*所选入口访问被拒.*禁止改用其他副本/);
}

function roleBody(role) {
  if (role.path.endsWith(".toml")) {
    return JSON.parse(role.content.match(/^developer_instructions = (.+)$/m)[1]);
  }
  return role.content;
}

test("host role prompts and ordinary subtasks use the same product, development and testing entries", (t) => {
  const root = mkdtempSync(join(tmpdir(), "delivery-roles-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const bundle = join(root, "共享角色 with spaces");
  const names = ["product-manager", "developer", "tester"];
  for (const host of hostIds) {
    for (const bundleOnly of [false, true]) {
      const { outputs } = hostPlan(host, bundle, { hostDir: join(root, host), bundleOnly });
      const entries = outputs.filter(({ kind, marker }) => kind === "instructions" || marker === engineeringSkillMarker);
      for (const entry of entries) {
        assert.match(entry.content, /项目指定的角色优先/);
        assert.match(entry.content, /主 Agent 按用户授权.*git-delivery/);
        for (const name of names) assert.ok(entry.content.includes(join(bundle, "roles", name + ".md")), host + " " + name);
      }
      if (["workbuddy", "deepseek-harness"].includes(host)) {
        assert.ok(entries.length > 0, host);
        assert.equal(outputs.length, entries.length, host);
        for (const entry of entries) {
          assert.match(entry.content, /职责入口.*交给宿主可用的独立子任务/);
          assert.match(entry.content, /code-reviewer.*独立只读审查/);
          assert.ok(entry.content.includes(join(bundle, "compose.mjs")), host);
        }
        continue;
      }
      for (const name of names) {
        const marker = "business-agent-managed: " + name;
        const role = outputs.find((output) => output.marker === marker);
        assert.ok(role, host + " " + name);
        assert.equal(role.kind, "managed");
        const prompt = roleBody(role);
        for (const candidate of names) {
          assert.equal(prompt.includes(join(bundle, "roles", candidate + ".md")), name === candidate, host + " " + name);
        }
        assert.match(prompt, /项目指定的职责定义优先/, name);
        assert.match(prompt, /禁止暂存、提交、推送/, name);
        if (host === "codex") {
          assert.ok(role.content.includes('name = "' + name + '"'));
        } else if (host === "claude-code") {
          // 省略 tools 以继承项目已授权的 MCP 工具，只屏蔽角色不应使用的工具。
          assert.doesNotMatch(role.content, /^tools:/m, name);
          const denied = new Set(role.content.match(/^disallowedTools: (.+)$/m)[1].split(", "));
          const expected = ["Agent", "Task"];
          if (name === "product-manager") expected.push("Bash");
          assert.deepEqual(denied, new Set(expected), name);
        } else if (host === "cursor") {
          assert.doesNotMatch(role.content, /^readonly: true$/m, name);
        } else {
          assert.equal(host, "opencode");
          assert.match(role.content, /^mode: subagent$/m, name);
          const denies = [...role.content.matchAll(/- action: (\w+)\n    resource: "\*"\n    effect: deny/g)];
          const expected = name === "product-manager" ? ["shell", "subagent"] : ["subagent"];
          assert.deepEqual(new Set(denies.map(([, action]) => action)), new Set(expected), name);
        }
      }
    }
  }
});

test("host plans expose project-first design and review roles with host-specific tool boundaries", (t) => {
  const root = mkdtempSync(join(tmpdir(), "design-role-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const bundle = join(root, "共享包 with spaces");
  for (const host of hostIds) {
    const { outputs } = hostPlan(host, bundle, { hostDir: join(root, host) });
    const instructions = outputs[0].content;
    assert.match(instructions, /处理当前仓库的.*UI 设计与出稿.*先读取/);
    assert.match(instructions, /项目指定的角色优先/);
    assert.match(instructions, /已启用且命中的规则/);
    assert.match(instructions, /需要分派且项目未指定该职责的角色时/);
    const entries = outputs.filter(({ kind, marker }) => kind === "instructions" || marker === engineeringSkillMarker);
    for (const entry of entries) {
      assert.match(entry.content, /向每个 UI 设计执行者（包括项目指定的角色）传入以下内置技能绝对路径/);
      assertDesignSources(entry.content, bundle);
      if (entry.marker === engineeringSkillMarker) assert.match(entry.content, /^description: .*UI 设计与出稿/m);
    }
    const roles = outputs.filter(({ path }) => basename(path).startsWith("ui-designer."));
    if (["workbuddy", "deepseek-harness"].includes(host)) {
      assert.deepEqual(roles, []);
      assert.match(instructions, /交给宿主可用的独立子任务/);
      assert.match(instructions, /设计子任务不改业务代码、不提交、不启动其他角色/);
      continue;
    }

    assert.equal(roles.length, 1, host);
    assert.match(instructions, /调用宿主登记的相应命名角色/);
    const [designer] = roles;
    const reviewer = outputs.find(({ path }) => basename(path).startsWith("code-reviewer."));
    assert.equal(designer.kind, "managed");
    assert.equal(designer.marker, "business-agent-managed: ui-designer");
    assert.match(reviewer.content, /实际装配的 code-review 入口及项目适配器/);
    assert.match(reviewer.content, /compose\.mjs/);
    assert.doesNotMatch(reviewer.content, /plugins\/code-review\.md/);
    assertDesignSources(roleBody(designer), bundle);
    assert.match(designer.content, /可预览附件/);
    assert.match(designer.content, /待出稿/);
    assert.match(designer.content, /写入 Figma.*明确授权/);
    assert.match(designer.content, /禁止编写或修改业务代码、暂存或提交、启动其他角色/);

    if (host === "codex") {
      assert.match(designer.content, /^name = "ui-designer"$/m);
      assert.match(roleBody(designer), /^你是 UI 设计子 Agent/);
      assert.match(designer.content, /^features\.request_permissions_tool = false$/m);
      continue;
    }

    const frontmatter = designer.content.match(/^---\n([\s\S]+?)\n---\n/)[1];
    if (host === "claude-code") {
      assert.doesNotMatch(frontmatter, /^skills:/m);
      assert.match(designer.content, /Read.*直接读取共享包内置入口/);
      const tools = new Set(frontmatter.match(/^tools: (.+)$/m)[1].split(", "));
      assert.deepEqual(tools, new Set(["Read", "Glob", "Grep", "Write", "Edit", "WebFetch", "WebSearch"]));
      const reviewerTools = new Set(reviewer.content.match(/^tools: (.+)$/m)[1].split(", "));
      assert.deepEqual(reviewerTools, new Set(["Read", "Glob", "Grep", "Bash"]));
    } else if (host === "cursor") {
      assert.match(frontmatter, /^name: ui-designer$/m);
      assert.match(frontmatter, /^model: inherit$/m);
      assert.doesNotMatch(frontmatter, /^readonly: true$/m);
      assert.match(reviewer.content, /^readonly: true$/m);
    } else {
      assert.equal(host, "opencode");
      assert.match(frontmatter, /^mode: subagent$/m);
      const denies = [...frontmatter.matchAll(/- action: (\w+)\n    resource: "\*"\n    effect: deny/g)];
      assert.deepEqual(denies.map(([, action]) => action), ["shell", "subagent"]);
      assert.match(reviewer.content, /- action: edit\n    resource: "\*"\n    effect: deny/);
    }
  }
});

test("bundle-only installs deliver the shared design skill path without host skill registration", (t) => {
  const root = mkdtempSync(join(tmpdir(), "design-entry-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const bundle = join(root, "custom bundle");
  for (const host of hostIds) {
    const hostDir = join(root, host);
    const { outputs } = hostPlan(host, bundle, { hostDir, bundleOnly: true });
    assert.ok(outputs.every(({ kind }) => kind !== "instructions"), host);
    assert.ok(outputs.every(({ path }) => path !== join(hostDir, "skills", "ui-design-explorer-skill", "SKILL.md")), host);
    if (!["codex", "opencode"].includes(host)) {
      const skill = outputs.find(({ marker }) => marker === engineeringSkillMarker);
      assert.ok(skill, host);
      assert.match(skill.content, /^description: .*UI 设计与出稿/m);
      assert.match(skill.content, /向每个 UI 设计执行者（包括项目指定的角色）传入以下内置技能绝对路径/);
      assertDesignSources(skill.content, bundle);
    }
    if (!["workbuddy", "deepseek-harness"].includes(host)) {
      const designer = outputs.find(({ marker }) => marker === "business-agent-managed: ui-designer");
      assert.ok(designer, host);
      assertDesignSources(roleBody(designer), bundle);
    }
  }
});
