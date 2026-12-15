# v1.0.0 发布前验证记录（2026-12-15）

本记录对应仓库发布前的本地验证结果。所有命令都在仓库根目录执行，`REAL_PY` 指向 `C:\Python314\python.exe`。

## 环境

- Windows，Node.js **v24.16.0**
- Python **3.14.5**（sqlite3 3.50.4，pandas 2.3.3，openpyxl 3.1.5，matplotlib 3.10.9）
- 真实 Chrome **158.0.8127.37**（页面 E2E）
- 路径 `python` 解析到 `C:\Python314\python.exe`；跨平台 CI 使用 Node 22 + Python 3.14 并设置 `REAL_PY=python`

## 自动化校验

| 命令 | 结果 |
|---|---|
| `node --test` | **184 项：183 通过，0 失败，1 跳过**（跳过项为可选的真实 B 站取流集成测试，仅 `HD_LIVE=1` 时运行；耗时约 3.2s） |
| `node research/smoke.cjs` | **182 项断言全部通过**（jsdom 加载 `index.html` 并执行页面脚本） |
| `node tools/oracle.cjs` | 115 条对照用例，**不一致 0，内部错误 0**（对照 CPython 3.14.5） |
| `node tools/oracle.cjs` | 115 条对照用例，**不一致 0，内部错误 0**（对照 CPython 3.14.5；`help()` 文本随平台/版本换行变化，只校验函数签名一致） |
| `node tools/check-lessons.cjs --python` | 校验通过：**18 章 / 93 步 / 76 个预测问答**，浏览器解释器与本机 Python 运行成功且输出逐字一致 |
| `node tools/verify-project.cjs` | 全部通过：**7 步**代码真实运行、输出逐字一致、4 种差异都能找出、Excel 已导出 |
| `node tools/check-localwork.cjs` | 全部通过：**4 个本机作业**真实运行、输出与产物一致（`report.txt` 31 B、`phones.txt` 26 B、`practice.db` 8192 B + `totals.txt` 35 B、`sales.png` 33818 B） |
| `node tools/check-reviews.cjs` | 校验通过：**10 组 / 30 种写法**；其中 1 种（`mbpp-104 / operator.itemgetter`）标为 `local`，只在本机终端运行 |
| `node tools/bank-verify.js` | **117 道题**（断言型 43、输出型 74）；参考答案问题 0 个，真实 Python 输出对不上 0 个 |
| `node tools/check-project.cjs` | 项目数据校验通过：**7 步 / 2 个数据集**，每步 why 与 sample 数据一致 |

`node --test` 覆盖：备份/恢复与 16 MB 上限、117 道练习与参考答案、复习 58 张卡片排期与复习统计、18 章视频映射、互动课堂（93 步代码运行 + 输出逐字一致 + 预测问答合法 + 真改校验 + 原样运行不加 XP）、解释器语法回归与语义（BigInt、Unicode、字节、装饰器、异常继承、`with`、`super()` 等）、执行轨迹、错题→复习卡桥接、本机实操作业（真实 Python）、代码评审数据、项目结构、学习体检与首答/无提示记录、高清助手参数校验/缓存/Cookie 解析。

## GitHub Actions CI

- run `49484982435`（commit `83be46c`，2026-12-15）：Ubuntu 与 Windows 两个 job **全部步骤通过**（Node 22 + Python 3.14，`actions/checkout@v7`、`actions/setup-node@v7`、`actions/setup-python@v7`），覆盖 `node --test`、页面冒烟、oracle、课堂示例、实战项目、本机作业、代码评审、题库与项目数据校验。
- 首次 CI 排障记录：① `npm install --prefix research` 在 runner 上解析到仓库根导致 ENOENT，改为 `working-directory: research`；② CPython 3.12 的 `sum()` 对混合 int/float 不做补偿，与 3.14 的浏览器解释器输出不同，项目统一以 Python 3.14 为基线（README 与 CI 同步）；③ `help()` 文本随平台/终端宽度不同，oracle 仅在函数签名一致时把文本差异单独计数，不计入不一致。

## 真实浏览器 E2E（Chrome，`file://`）

手动用真实 Chrome 打开 `index.html` 完成以下路径验收，并保存截图：

- 首页「学习体检」显示 4 项指标；无样本显示「—」，曾出现补丁后布局修正（`.health-card` 占满整行，卡片宽 870px = 网格宽，四列各 198px）。
- 练习场共 117 题；打开 `own-sql-update` 填参考解运行通过后，`__wbExerciseHealth` 记录 `firstTryKnown/firstTryPassed/hintKnown/hintFree`。
- 复习：评「熟了」后主记录 `reviewStats.good` 递增，切回首页「复习记住率」立即显示 100%（修复了评完后首页不刷新的问题，现在 `applyGrade` 末尾派发 `wb-progress` 事件）。
- 实战项目：验收清单 6 项可逐项勾选，进度显示「1 / 6」并写入项目进度；重开后保持。
- 第 10 章本机作业：显示准备说明、完整代码、运行命令与期望输出「行数 3，非空 2，字数 13」；勾选后写入完成状态与 +8 XP（本例首次完成共 30 XP），`__wbLocalWorkStats()` 返回 `{ total: 4, done: 1, chapters: ["ch10"] }`，刷新后保持；取消勾选不收回已发 XP。

截图（均已人工查看）：

- `docs/qa-20261215/dashboard-before.png` — 体检布局修复前（窄列），留作问题记录
- `docs/qa-20261215/dashboard-health.png` — 修复后的首页学习体检
- `docs/qa-20261215/practice-pass.png` — 练习通过
- `docs/qa-20261215/project-rubric.png` — 项目验收清单
- `docs/qa-20261215/localwork-ch10.png` — 第 10 章本机实操作业
- `docs/qa-20261214/` — 前期课堂与项目问题修复前后截图

## 安全与隐私检查

- 对已跟踪文件、工作区未跟踪文件与全部 git 历史做敏感信息关键词扫描（本机用户名、GitHub 账号、Token 前缀、私钥标记、`C:\Users`、`password`、`密码` 等）：只命中测试/解析代码中的示例值，无真实凭据、个人路径或学习记录。
- 从工作区与历史中移除 `Python 学习工作台.lnk`（含本机绝对路径的快捷方式）及第三方课程站点提取产物、脚本和大体积 JSON；`.gitignore` 增加 `*.lnk` 并收紧 `research/` 白名单。启动入口改为相对路径的 `启动高清助手.bat` 与 `tools/open-workbench.vbs`。
- `tools/hd-cookie.txt`、`学习记录/` 从未进入版本库；高清 Cookie 只在本机读取，不写日志，不随仓库发布。
- `tools/hd-server.cjs`：仅监听 `127.0.0.1`；校验 Host/Origin/Sec-Fetch-Site；静态资源白名单；BV 号与页码白名单；请求体 16 MB / 2 MB 上限；章节名与标题清理；临时文件 + 原子重命名；`module.exports` 供测试。
- `pyexec.js` 不含 `eval` / `Function`，无网络、无文件系统访问，限制步数/集合大小/递归深度/整数位数；页面文本先转义再渲染，Markdown 仅允许 http(s) 链接。
- 新增 [SECURITY.md](../SECURITY.md)、[PRIVACY.md](../PRIVACY.md) 说明安全边界与本地数据范围；`tools/hd-server.test.cjs` 覆盖参数校验、缓存、Cookie 解析与接口防护。

## 已知限制（不算失败）

- 真实 B 站取流集成测试本地与 CI 默认跳过（需有效 Cookie 与联网，且平台接口随时可能变化）；高清模式在文档中明确标注为可选增强、不保证长期可用。
- 真实浏览器 E2E 是本轮在开发机上人工/脚本执行并留档，CI 只跑 jsdom 冒烟测试，没有做截图视觉回归。
- `file://` 与 `http://127.0.0.1:8765` 的浏览器存储天然隔离，切换地址需要导出/导入，这是浏览器安全模型，不是数据丢失缺陷。
- 解释器是 Python 子集，不支持真实文件 I/O、`re`、`sqlite3`、`yield`、线程、`async`、第三方库；这些限制在界面、README 与速查表中如实标注，并通过本机实操作业衔接真实 Python。
