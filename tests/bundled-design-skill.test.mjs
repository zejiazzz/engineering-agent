import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import {
  cpSync, lstatSync, mkdirSync, mkdtempSync, readFileSync,
  readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join, relative } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const source = fileURLToPath(new URL("../", import.meta.url));
const design = "skills/ui-design-explorer-skill";
const engineering = "skills/engineering-agent/SKILL.md";
const cases = "knowledge/cases";
const recorder = "scripts/record-case.py";
const hosts = {
  codex: { dir: ".codex", rules: "AGENTS.md", roles: "toml" },
  "claude-code": { dir: ".claude", rules: "CLAUDE.md", roles: "md" },
  cursor: { dir: ".cursor", skill: true, roles: "md" },
  workbuddy: { dir: ".workbuddy", skill: true },
  "deepseek-harness": { dir: ".dsh", rules: "AGENTS.md", skill: true },
  opencode: { dir: ".config/opencode", rules: "AGENTS.md", roles: "md" },
};

function fixture(t, customPackage = false) {
  const home = mkdtempSync(join(realpathSync(tmpdir()), "design home "));
  t.after(() => rmSync(home, { recursive: true, force: true }));
  const env = { ...process.env, HOME: home, USERPROFILE: home, PYTHONIOENCODING: "utf-8" };
  for (const key of ["CODEX_HOME", "CLAUDE_CONFIG_DIR", "XDG_CONFIG_HOME", "DSH_HOME", "AGENT_HARNESS_HOME"]) {
    delete env[key];
  }
  const bundle = join(home, customPackage ? "custom package" : ".agent-harness");
  if (customPackage) env.AGENT_HARNESS_HOME = bundle;
  function run(command, args, input) {
    const result = spawnSync(command, args, { cwd: home, env, input, encoding: "utf8" });
    assert.ifError(result.error);
    return result;
  }
  function install(host, ...flags) {
    return passed(run(process.execPath, [join(source, "install.mjs"), "--host", host, ...flags]));
  }
  return { home, bundle, run, install };
}

function passed(result) {
  assert.equal(result.status, 0, result.stderr);
  return result.stdout;
}

function read(path) {
  return readFileSync(path, "utf8");
}

function put(path, contents) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, contents);
}

function fileNames(root, prefix = "") {
  return readdirSync(join(root, prefix), { withFileTypes: true }).flatMap((entry) => {
    const name = prefix ? prefix + "/" + entry.name : entry.name;
    return entry.isDirectory() ? fileNames(root, name) : [name];
  }).sort();
}

function checkSkill(bundle) {
  const shipped = join(source, design);
  const installed = join(bundle, design);
  const cards = readdirSync(join(installed, cases)).sort();
  assert.equal(cards.length, 12);
  assert.ok(cards.every((card) => card.endsWith(".md")));
  assert.deepEqual(cards, readdirSync(join(shipped, cases)).sort());
  const files = [
    "SKILL.md", "references/ai-design-methods.md", "references/learning.md",
    "references/feishu-design-knowledge.md", recorder, "agents/openai.yaml",
    ...cards.map((card) => join(cases, card)),
  ];
  for (const path of files) {
    const installedFile = join(installed, path);
    assert.ok(lstatSync(installedFile).isFile(), installedFile);
    assert.deepEqual(readFileSync(installedFile), readFileSync(join(shipped, path)), installedFile);
  }
}

function checkHost({ home, bundle }, host, bundleOnly) {
  const { dir, rules, roles, skill } = hosts[host];
  const expected = [];
  if (rules && !bundleOnly) expected.push(rules);
  if (skill || (host === "claude-code" && bundleOnly)) expected.push(engineering);
  if (roles) {
    for (const name of ["code-reviewer", "ui-designer", "product-manager", "developer", "tester"]) {
      expected.push("agents/" + name + "." + roles);
    }
  }
  const hostRoot = join(home, dir);
  assert.deepEqual(fileNames(hostRoot), expected.sort(), host);
  // 从安装出来的角色或独立子任务入口读取指令，覆盖 Codex TOML 的字符串转义。
  const prompts = roles ? ["agents/ui-designer." + roles] : expected;
  const entry = join(bundle, design, "SKILL.md");
  for (const file of prompts) {
    let prompt = read(join(hostRoot, file));
    if (roles === "toml") prompt = JSON.parse(prompt.match(/^developer_instructions = (.+)$/m)[1]);
    assert.ok(prompt.includes(entry) || prompt.includes(JSON.stringify(entry)), host + " " + file);
  }
}

test("each fresh host installs the complete shared design skill and its usable entry", (t) => {
  for (const [host, { dir }] of Object.entries(hosts)) {
    const f = fixture(t);
    f.install(host);
    checkSkill(f.bundle);
    checkHost(f, host, false);
    assert.deepEqual(readdirSync(f.home).sort(), [".agent-harness", dir.split("/")[0]].sort(), host);
  }
});

test("all bundle-only hosts resolve one custom package containing spaces", (t) => {
  const f = fixture(t, true);
  for (const host of Object.keys(hosts)) {
    f.install(host, "--bundle-only");
    checkHost(f, host, true);
  }
  checkSkill(f.bundle);
  const roots = Object.values(hosts).map(({ dir }) => dir.split("/")[0]);
  assert.deepEqual(readdirSync(f.home).sort(), [basename(f.bundle), ...roots].sort());
});

test("upgrading an older bundle preserves same-name user skills, including a linked skill", (t) => {
  const f = fixture(t);
  const personal = join(f.home, hosts.codex.dir, design, "SKILL.md");
  const external = join(f.home, "personal skills", "my design");
  const linked = join(f.home, hosts["claude-code"].dir, design);
  put(personal, "user-owned skill\n");
  put(join(external, "SKILL.md"), "user-owned linked skill\n");
  mkdirSync(dirname(linked), { recursive: true });
  symlinkSync(external, linked, process.platform === "win32" ? "junction" : "dir");

  f.install("codex");
  // 旧版已托管的共享包尚未发布该 Skill，宿主中另有个人同名目录。
  rmSync(join(f.bundle, design), { recursive: true });
  f.install("claude-code", "--bundle-only");
  checkSkill(f.bundle);
  f.install("codex");
  assert.deepEqual(fileNames(dirname(personal)), ["SKILL.md"]);
  assert.equal(read(personal), "user-owned skill\n");
  assert.ok(lstatSync(linked).isSymbolicLink());
  assert.equal(realpathSync(linked), realpathSync(external));
  assert.deepEqual(fileNames(external), ["SKILL.md"]);
  assert.equal(read(join(linked, "SKILL.md")), "user-owned linked skill\n");
});

test("a release missing a required design reference leaves the installed bundle and host intact", (t) => {
  const f = fixture(t);
  f.install("codex");
  const entry = join(f.bundle, design, "SKILL.md");
  const role = join(f.home, hosts.codex.dir, "agents/ui-designer.toml");
  const roleContents = read(role) + "# previous generated role\n";
  put(entry, "previous installed version\n");
  put(role, roleContents);

  const release = join(f.home, "incomplete release");
  const missing = "references/learning.md";
  cpSync(source, release, {
    recursive: true,
    filter(path) {
      const rel = relative(source, path);
      return !rel.startsWith(".") && !["tests", "coverage", "node_modules"].includes(basename(path))
        && rel !== join(design, missing);
    },
  });
  const result = f.run(process.execPath, [join(release, "install.mjs"), "--host", "codex"]);
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /learning\.md/);
  assert.equal(read(entry), "previous installed version\n");
  assert.equal(read(role), roleContents);
  assert.equal(read(join(f.bundle, design, missing)), read(join(source, design, missing)));
});

function findPython() {
  const candidates = process.platform === "win32" ? [["py", "-3"], ["python"], ["python3"]] : [["python3"], ["python"]];
  return candidates.find(([command, ...flags]) => {
    const probe = spawnSync(command, [...flags, "-c", "import sys; sys.exit(sys.version_info < (3, 9))"]);
    return probe.status === 0;
  });
}

test("the installed recorder keeps user cases across upgrades and deduplicates against the shipped seeds", (t) => {
  const python = findPython();
  if (!python) return t.skip("record-case.py requires Python 3.9+");
  const [command, ...flags] = python;
  const f = fixture(t, true);
  f.install("workbuddy");
  const installed = join(f.bundle, design);
  const library = join(f.home, ".agent-harness-data", "ui-design-explorer-skill", "cases");
  const card = {
    title: "Search field", source_url: "https://example.org/components/search", locator: "Example A",
    kind: "case", observed_on: "2026-11-27", tags: ["search"],
    observation: "Visible label", application: "Label the input", verification: "Read the form label",
  };
  function record(payload, ...args) {
    return JSON.parse(passed(f.run(command, [...flags, join(installed, recorder), "--input", "-", ...args], JSON.stringify(payload))));
  }
  const seedName = readdirSync(join(installed, cases)).sort()[0];
  const seedPath = join(installed, cases, seedName);
  const seed = read(seedPath);
  const duplicate = {
    ...card, source_url: seed.match(/\[一手来源\]\(<(.+?)>\)/)[1], locator: seed.match(/^- 位置\s+(.+)$/m)[1],
  };
  assert.deepEqual(record(duplicate), { status: "existing", path: seedPath });
  const own = record(card);
  assert.equal(own.status, "created");
  assert.equal(dirname(own.path), library);
  const previous = read(own.path);
  assert.match(previous, /Label the input/);
  assert.deepEqual(record({ ...card, title: "A revised title" }), { status: "existing", path: own.path });
  assert.deepEqual(readdirSync(library), [basename(own.path)]);

  const override = join(f.home, "chosen library");
  const explicit = record(duplicate, "--library", override);
  assert.equal(explicit.status, "created");
  assert.equal(explicit.path, join(override, seedName));
  assert.match(read(explicit.path), /Label the input/);
  checkSkill(f.bundle);

  const personalSeed = join(library, seedName);
  const revision = seed + "\n## 个人修订\n\n补充自己的验证记录。\n";
  put(personalSeed, revision);
  f.install("workbuddy");
  assert.deepEqual(record(duplicate), { status: "existing", path: personalSeed });
  assert.equal(read(personalSeed), revision);
  assert.equal(read(own.path), previous);
  assert.equal(read(seedPath), seed);
});
