/* 本机实操作业真跑验证：node tools/check-localwork.cjs
 *
 * 第 10 / 15 / 16 / 17 章各有一个「必须在本机真跑」的作业。
 * 这个脚本用真实 Python 在临时目录里建输入文件、运行作业代码，
 * 逐字比对 stdout 与 expected，并确认 artifacts 文件真的生成了。
 * 这样页面上写的「应该看到」不是编的。
 *
 * Python 路径：优先 REAL_PY 环境变量，其次 Windows 的 C:\\Python314\\python.exe，最后 PATH 里的 python / python3 / py。
 */
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const root = path.join(__dirname, '..');

function candidates() {
  const list = [];
  if (process.env.REAL_PY) list.push(process.env.REAL_PY);
  if (process.platform === 'win32') list.push('C:\\Python314\\python.exe', 'python', 'py');
  else list.push('python3', 'python');
  return list;
}

function resolvePython() {
  for (const cmd of candidates()) {
    const r = spawnSync(cmd, ['-c', 'import sys; sys.stdout.write(sys.version.split()[0])'], { encoding: 'utf8', timeout: 15000 });
    if (r.status === 0) return { cmd, version: (r.stdout || '').trim() };
  }
  return null;
}

const ctx = { console };
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'data-localwork.js'), 'utf8'), ctx, { filename: 'data-localwork.js' });
const LOCAL_WORK = vm.runInContext('LOCAL_WORK', ctx);

const py = resolvePython();
if (!py) {
  console.error('✗ 找不到 Python。请安装 Python 3，或设置 REAL_PY 指向 python.exe。');
  process.exit(1);
}
console.log(`Python：${py.cmd}（${py.version}）`);

let bad = 0;
const chapters = Object.keys(LOCAL_WORK || {});
if (chapters.length !== 4) {
  bad++;
  console.log(`✗ 期望 4 个本机作业（ch10 / ch15 / ch16 / ch17），实际 ${chapters.length} 个：${chapters.join(', ')}`);
}

for (const chId of chapters) {
  const task = LOCAL_WORK[chId];
  const need = ['title', 'time', 'needs', 'mission', 'fileName', 'runCommand', 'setup', 'code', 'expected'];
  const missing = need.filter((k) => typeof task[k] !== 'string' || !task[k].trim());
  if (missing.length) {
    bad++;
    console.log(`✗ ${chId} 缺少字段：${missing.join(', ')}`);
    continue;
  }
  if (!Array.isArray(task.files) || !Array.isArray(task.artifacts)) {
    bad++;
    console.log(`✗ ${chId} 的 files / artifacts 必须是数组`);
    continue;
  }
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `lw-${chId}-`));
  try {
    for (const f of task.files) fs.writeFileSync(path.join(dir, f.name), f.content, 'utf8');
    const pyFile = path.join(dir, task.fileName);
    fs.writeFileSync(pyFile, task.code, 'utf8');
    const r = spawnSync(py.cmd, ['-X', 'utf8', task.fileName], { cwd: dir, encoding: 'utf8', timeout: 90000 });
    if (r.status !== 0) {
      bad++;
      console.log(`✗ ${chId} 运行失败（退出码 ${r.status}）`);
      console.log((r.stderr || '').trim().split('\n').slice(-8).join('\n'));
      continue;
    }
    const got = (r.stdout || '').replace(/\r\n/g, '\n').trimEnd();
    const want = task.expected.replace(/\r\n/g, '\n').trimEnd();
    if (got !== want) {
      bad++;
      console.log(`✗ ${chId} 输出与 expected 不一致`);
      console.log(`  期望：${JSON.stringify(want)}`);
      console.log(`  实际：${JSON.stringify(got)}`);
      continue;
    }
    const missingArtifacts = task.artifacts.filter((name) => {
      const p = path.join(dir, name);
      return !fs.existsSync(p) || fs.statSync(p).size === 0;
    });
    if (missingArtifacts.length) {
      bad++;
      console.log(`✗ ${chId} 没有生成产物：${missingArtifacts.join(', ')}`);
      continue;
    }
    const sizes = task.artifacts.map((name) => `${name} ${fs.statSync(path.join(dir, name)).size} B`).join('、');
    console.log(`✓ ${chId}  ${task.title}`);
    console.log(`    输出：${got.split('\n')[0]}`);
    console.log(`    产物：${sizes}`);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

console.log('');
console.log(bad ? `✗ 有 ${bad} 处问题` : `✓ 全部通过：${chapters.length} 个本机作业真实运行、输出与产物一致`);
process.exit(bad ? 1 : 0);
