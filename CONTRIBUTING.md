# 参与贡献

感谢愿意一起把这个学习工作台做好。请先读 README 与 `docs/排查手册.md`。本项目面向中文 Python 初学者，目标是**零依赖、零构建、双击 `index.html` 可用**。

## 开发约定

- 运行时保持零第三方依赖与零构建：普通 `<script>`、IIFE、`window.__wb*` 显式钩子；不要引入需要打包或模块加载的写法（`file://` 下 ESM 不可用）。
- 改到浏览器运行资源时，同步更新 `index.html` 里对应 `?v=YYYYMMDDx` 缓存戳。
- 用中文写文案；课堂步骤保持短小：讲解不堆砌、代码示例可运行、单步代码尽量控制在约 12 行内、讲解约 220 字内。
- 不提交 Cookie/凭据、个人绝对路径、`.lnk` 快捷方式、`学习记录/` 或浏览器导出备份；提交前跑 `git status` 与 `git diff --cached` 自查。
- 隐私与安全边界变化时，同步更新 `SECURITY.md`、`PRIVACY.md` 与 README。

## 本地检查

需要 Node.js 22+（测试用到内置 `node:test`）。涉及真实 Python 的检查以 **Python 3.14** 为对照基线（3.12/3.13 的 `sum()` 混合 int/float 补偿行为不同，会出现 1 条对照差异），并安装 `pandas`、`openpyxl`、`matplotlib`。

```bash
node --test
npm --prefix research install
node research/smoke.cjs
# 以下需要真实 Python（PowerShell 用 $env:REAL_PY = "python"；bash 用 REAL_PY=python）
node tools/oracle.cjs
node tools/check-lessons.cjs --python
node tools/verify-project.cjs
node tools/check-localwork.cjs
```

- `tools/oracle.cjs` 与 `tools/verify-project.cjs` 默认使用 Windows 的 `C:\Python314\python.exe`，可用环境变量 `REAL_PY` 指向你的 Python。
- `node --test` 中联网高清集成测试只在 `HD_LIVE=1` 时运行，平时会显示 1 项跳过；其余测试必须全部通过。
- 页面冒烟测试用 jsdom，依赖仅装在 `research/node_modules`。

## 改内容时改哪里

- **互动课堂**：改 `research/lessons-drafts/part*.json`，然后 `node tools/build-lessons.js` 生成 `data-lessons.js`，再跑 `node tools/check-lessons.cjs`。不要直接手改生成文件。
- **练习题库**：改 `tools/build-bank.js`，再跑 `node tools/build-bank.js` 生成 `exercises-bank.js`。内置入门题在 `exercises.js`，判分逻辑也在那里。
- **复习卡**：改 `review.js` 里的 `CARDS`；运行 `review.test.js` 检查覆盖与调度。
- **本机作业**：改 `data-localwork.js`，并运行 `node tools/check-localwork.cjs` 确认代码在真实 Python 下输出与产物一致。
- **实战项目**：改 `data-project.js` / `project.js`，并运行 `node tools/verify-project.cjs`。
- **代码评审**：改 `data-review.js`，并运行 `tools/check-reviews.js`。

## 出题与判分规则

- 每道题必须有能通过的参考答案、必须失败的 starter、至少两条提示，并优先使用可多解判分（`accepted`）而不是死盯唯一输出。
- 判分有三层：能跑 → 输出正确 → 结构符合要求；结构检查要避开字符串/注释里的字面字符干扰（见 `exercises.js` 的 `structuralSource`）。
- 不要用只能靠正则碰巧命中的条件；新增或修改题目后跑完整 `node --test`。
- 解释器改动必须跑 `node tools/oracle.cjs`（与真实 CPython 的对照用例）与回归/语义测试；不支持的特性应给中文降级提示，不要假装支持。

## 提交与 PR

- 提交信息写清“改了什么、为什么”。一个提交只做一件事。
- PR 中说明影响的模块、跑过哪些检查；涉及页面外观的改动请附截图。
- CI（见 `.github/workflows/ci.yml`）会在 Ubuntu 与 Windows 上跑 Node 测试、jsdom 冒烟测试和真实 Python 校验；请保持全绿。
