# Python 学习工作台（pytrail）

[![CI](https://github.com/Junxiang-001/pytrail/actions/workflows/ci.yml/badge.svg)](https://github.com/Junxiang-001/pytrail/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

一个**零依赖、零构建**的浏览器端 Python 学习应用：双击 `index.html` 就能用，不联网也能练（视频需要联网）。它不是把视频和文档搬进网页，而是把「读 → 猜 → 跑 → 观察 → 改」做成了可验证的学习闭环。

## 能做什么

- **互动课堂（每章核心）**：PRIMM 式逐步交互——读讲解 → 看代码 → 先猜一猜 → 运行看看（高亮直接落在代码上，输出同步揭示）→ 观察点 → **改一改再跑**。18 章 93 步、76 个预测问答，每步一句微任务；只有真正改了代码（只改空白或注释不算）并运行成功才 +1 XP，改坏给中文解释。全部示例代码经真实 CPython 对照校验。
- **四步流水线**：每章按「互动课堂 → 拆记忆包 → 做练习 → 记笔记」推进，做完一步亮一个 ✓。第 14–16 章（闭包装饰器 / 正则 / SQL）标为选修；第 07 章 37 道练习按列表、切片、元组、字符串分节。右栏是**三选一标签页（视频 / 记忆包 / 笔记）**，一次只显示一项。
- **练习场**：在浏览器里真实执行 Python，真的报错、真的输出，整数用 BigInt 精确计算（`2**64` 就是 `18446744073709551616`）；支持 `bytes`、装饰器、`with`、`super()`、海象运算符、`del`、`json`、`math`、`random`、`time`。共 **117 题**（内置入门 14 题 + 改编自 MBPP 的 43 题 + 原创 60 题），输出型题支持多答案判定；做题有提示、自评、执行轨迹回放、错题本、搜索筛选。做错自动进错题本，做对自动出来。
- **自由沙盒**：没有题目，随便写；支持模拟 `input()`、多份草稿、存成 `.py` 拿到本地终端接着跑，并明示浏览器版能跑什么、不能跑什么。
- **本机实操作业（第 10 / 15 / 16 / 17 章）**：浏览器课堂用等价模型讲清道理后，给出一份**必须在本机真实 Python 里跑**的小任务——真实文本文件读写（`pathlib`）、真实 `re` 提取手机号、真实 `sqlite3` 分组汇总、真实 `matplotlib` 保存 PNG。页面提供准备说明、完整代码一键复制、运行命令、应该看到的结果与产物清单；完成后可勾选记录。4 个任务全部由 `tools/check-localwork.cjs` 在真实 Python 下验证。
- **实战项目**：「财务报表自动核对」7 步走完一个真实流程——读 CSV → 清洗金额 → 外连接找差异 → 分类汇总 → 导出带格式的 Excel。平台讲思路并提供可下载的示例数据，代码在本地终端跑（浏览器版装不了 pandas）；每步的 `output` 都由真实 pandas 跑过并逐字一致（`node tools/verify-project.cjs` 守门）。完成后有 **6 项验收清单（rubric）**：跑通并生成文件、说清 outer merge 与 indicator、说清 `round(2)` 的原因、故意改错再改回、检查 Excel 格式、换数据再跑——只由学习者自评确认，不自动加分。
- **代码评审**：10 组、30 种写法对比同一道题，讲好处 / 代价 / 什么时候选它，含反面教材。自动判分只管对错，这里管好坏；其中 1 种写法需在本机运行，页面会明确标注。
- **今日复习**：先自己想再看答案，按遗忘曲线排期——忘了当天回流，勉强 ×1.5（至少 1 天），熟了按 3 天 → 7 天 → 之后 ×2.2 递进；**58 张卡片**覆盖全部 18 章。练习做错会自动生成关联复习卡。
- **学习体检**：首页用结果而不是点击量看学习效果——练习首答通过率、无提示通过率、复习记住率、课堂动手率（真正改过再运行的比例）。没有样本时显示「—」，旧记录缺信息不计入，不猜、不灌水。
- **章节视频（选学）**：B 站「零基础财务 Python」164 节按章切好，页内直接看；第 1 章讲本机安装的几节标了「本机安装」，并说明不装也能继续在浏览器里学。宽屏看课可放大视频并同步写本章笔记，Esc 退出即停播。
- **本机自动保存**（用 `http://127.0.0.1:8765` 打开并运行本机助手时）：学习记录变化后自动写入 `学习记录/学习进度.json`，每章笔记实时写成 `学习记录/笔记/chXX-章节名.md`；换浏览器或清空浏览器数据后，从这个地址打开会自动读回。直接双击 `index.html`（`file://`）时只使用 localStorage + 手动导出/导入。
- **全部笔记**：顶部「全部笔记」汇总所有章节笔记，可按更新时间或章节排序、搜索；每张卡片直接渲染 Markdown，点「打开这一章」跳回对应章节继续写。
- **思维导图 / 速查表 / 番茄钟 / 成就**：路线与元信息随查随用；速查表每张卡都标了「练习场能不能跑」，跑不了的写清原因。

定位：这是一个工作台，不是一门课——每天跑通一件具体的小事。

## 快速开始

1. **直接打开**：双击仓库根目录的 `index.html`（`file://` 协议，完全离线可用；视频需要联网）。
2. **想要本机自动保存 / 高清播放**：
   - Windows：双击 `启动高清助手.bat`（等价于 `node tools\hd-server.cjs --open`），或双击 `tools/open-workbench.vbs` 无窗口启动；
   - 任意平台：`node tools/hd-server.cjs --open`；
   - 浏览器打开 `http://127.0.0.1:8765/`。
3. `file://` 与 `http://127.0.0.1:8765` 的浏览器存储彼此独立。第一次切换地址时，在旧页面点「导出」，到新页面点「导入」。

## 备份和换电脑

用本机助手（`127.0.0.1:8765`）学习时，工作台会自动把完整记录写到本机目录：

| 文件 | 内容 |
|---|---|
| `学习记录/学习进度.json` | 完整学习记录（与「导出」的 `-v3.json` 同格式，可直接用「导入」恢复） |
| `学习记录/笔记/ch01-初识 Python 与环境搭建.md` | 每章笔记的 Markdown 原文件（清空笔记会删掉对应文件） |

自动保存只在 `127.0.0.1` 的本机助手里生效，文件留在本机、不进版本库（`学习记录/` 已加入 `.gitignore`）。直接双击 `index.html` 时不会写文件，需要手动导出备份。

在原来学习的浏览器和地址打开工作台，点右上角「导出」。备份文件名以 `-v3.json` 结尾，包含课堂进度、笔记、练习、自测、复习、学习方法、主题、沙盒当前代码与模拟输入、已保存的草稿、实战项目进度与验收清单、本机作业完成状态。电脑上的 `.py`、CSV 和 Excel 文件需另外保管。

备份文件大小上限为 16 MB，恢复还需要目标浏览器有足够的存储空间。在目标页面点「导入」，选文件后核对提示的覆盖范围。导入会替换对应记录，建议先导出目标页面的现有进度。v2 文件保留目标页面的沙盒和项目，旧版主进度文件还会保留练习、自测、复习、学习方法和主题；旧备份里没有的草稿无法从文件恢复。

## 怎么跑测试与校验

需要 Node.js 22+（测试用到内置 `node:test`）。运行应用本身不需要 Node。涉及真实 Python 的校验以 **Python 3.14** 为对照基线，并安装 `pandas`、`openpyxl`、`matplotlib`。更低版本（3.12/3.13）在 `sum()` 的混合 int/float 补偿求和等极少数细节上可能与浏览器解释器不同。

```bash
node --test
node tools/check-localwork.cjs        # 4 个本机作业在真实 Python 下核对输出与产物
node tools/verify-project.cjs         # 实战项目 7 步代码与 Excel 产物
node tools/oracle.cjs                 # 115 条解释器对照用例，逐条对照 CPython
node tools/check-lessons.cjs --python # 18 章课堂示例对照真实 Python
node tools/check-reviews.cjs          # 代码评审数据可运行性校验
node tools/bank-verify.js             # 扩展题库参考答案 / 初始代码 / CPython 输出核对
```

用 `REAL_PY` 环境变量指定 Python 路径（PowerShell：`$env:REAL_PY = "python"`）。`tools/check-lessons.cjs --python` 默认用 `python`，`oracle.cjs` 与 `verify-project.cjs` 默认用 Windows 的 `C:\Python314\python.exe`；CI 与跨平台环境统一用 `REAL_PY` 覆盖。

当前测试基线（2026-12-15，质量门禁）：

- `node --test`：**184 项，183 通过，0 失败，1 跳过**。唯一跳过项是可选的真实 B 站取流集成测试（`HD_LIVE=1` 时才运行）。
- `node research/smoke.cjs`：用 jsdom 加载真实 `index.html` 并执行页面脚本，**182 项断言**，覆盖首页、课堂、练习、复习、项目、本机作业、备份恢复、错题同步、大字/深色与无障碍状态、学习体检联动等。
- 以上 Python 校验在 Python 3.14.5 下全部通过：115 条解释器对照无不一致（`help()` 文本随平台/版本换行变化，只校验函数签名一致；本机基线无文本差异）、18 章课堂示例逐字一致、实战项目输出与产物一致、4 个本机作业全部通过。
- CI（`.github/workflows/ci.yml`）在 Ubuntu 与 Windows 上使用 Node 22 + Python 3.14 跑完整套检查。

界面测试使用 jsdom，只装在 `research/node_modules`，不进应用：

```bash
npm --prefix research install   # 仅首次需要
node research/smoke.cjs
```

课堂内容迭代流程（内容作者）：

```bash
node tools/check-lessons.cjs research/lessons-drafts/part1.json   # 校验单份草稿
node tools/build-lessons.js                                       # 合并草稿 → data-lessons.js
node tools/check-lessons.cjs                                      # 校验合并后的完整数据
node tools/check-lessons.cjs --python                             # 再用本机 Python 逐步核对输出
node tools/exercise-snapshot.cjs --check                          # 检查已有题目是否退步
```

## 解释器支持边界（诚实清单）

`pyexec.js` 是自研的 Python 子集解释器，不使用 `eval` / `Function`，不是 CPython 的安全沙箱。它明确标注版本为「3.14（浏览器子集）」，不支持的特性给出中文降级提示，而不是假装成功：

- **支持**：整数（BigInt，精确大整数）、浮点、`bytes`、列表/元组/字典/集合、字符串与 f-string（含 `!r`/`!s`/格式说明符）、函数与默认参数、闭包、递归、类、继承、`super()`、`@classmethod`/`@staticmethod`/`property`、装饰器、`try`/`except`/`else`/`finally`、`raise`、`with`、模块 `math`/`random`/`json`/`time`、`sorted`/`lambda` 等常用内建。
- **不支持**：真实文件读写、`re`、`sqlite3`、`yield` 生成器、线程、`async/await`、`match` 等新语法与第三方库。
- 受限章节（文件、正则、SQL、可视化）先用列表/字符串/字典做等价模拟并明确说明，再通过「本机实操作业」回到真实 Python；实战项目使用真实 pandas/openpyxl。

## 高清模式（可选增强）

**为什么需要**：2026 版 B 站外链嵌入播放器把非白名单域名**硬锁在 360P**——`high_quality` 参数已被忽略，登录也没用（跨站 iframe 带不上 SameSite=None 的 Cookie）。实测记录见 `research/2026-11-26-bilibili-hd.md`。想要高清，只能由本机助手取到原生流地址，用 `<video>` 直接播。

**怎么用**：

1. 启动本机助手（见「快速开始」）。
2. 选章节并点「宽屏看课」，播放器会显示浏览器读到的实际分辨率。原生视频加载失败时，播放区下方会提示切换到嵌入播放器。
3. 1080P 需要你自己提供 B 站登录 Cookie：把 `SESSDATA` 写进 `tools/hd-cookie.txt`（一行即可；该文件已加入 `.gitignore`，绝不提交）。不提供 Cookie 时仍可使用助手与自动保存。

视频流量由浏览器直连 CDN，助手只监听 `127.0.0.1`。若 8765 被占用，可运行 `node tools/hd-server.cjs --port=8766 --open`，以后需使用同一个端口以保留学习记录。

**安全边界**：唯一监听地址是 `127.0.0.1`；`/ping`、`/stream`、`/api/*` 校验 `Host`、`Origin` 与 `Sec-Fetch-Site`，只接受本机工作台页面；静态资源走白名单；请求体有大小上限；章节名、BV 号、分页参数与状态文件都做格式校验并原子写入。Python 代码只在浏览器内的解释器里运行，服务端不执行任何用户代码，也没有代码执行接口。详细介绍见 [SECURITY.md](SECURITY.md)。

**已知依赖风险**：高清模式依赖 B 站接口与账号 Cookie，属于「可选增强」，不保证长期可用；平台策略变化时可能失效，届时嵌入播放器仍可用。

## 隐私

没有账号、没有后端、没有统计或遥测。学习记录只存在浏览器 localStorage；本机自动保存只写本机 `学习记录/`；视频/高清模式会访问 B 站，高清 Cookie 只从本机文件读取并只发给 B 站取流接口。详见 [PRIVACY.md](PRIVACY.md)。

## 目录说明

| 路径 | 内容 |
|---|---|
| `index.html` | 入口页（双击打开），按顺序加载 8 个样式表与各功能脚本 |
| `app.js` | 应用主控、视图切换、章节学习、Markdown 渲染、无障碍与主题 |
| `lesson.js` / `data-lessons.js` | 互动课堂引擎（含真改校验）/ 课堂内容（由草稿生成） |
| `localwork.js` / `data-localwork.js` | 本机实操作业卡片 / 第 10、15、16、17 章真实任务数据 |
| `exercises.js` / `exercises-bank.js` / `outdiff.js` | 练习场逻辑与判分 / 题库（117 题中的扩展题库，生成文件）/ 输出差异高亮 |
| `review.js` | 今日复习卡片与间隔排期（58 张） |
| `project.js` / `data-project.js` | 实战项目步骤、下载与验收清单 / 项目数据与 rubric |
| `sandbox.js` / `hd.js` / `local-sync.js` | 自由沙盒 / 高清模式客户端 / 本机自动保存客户端 |
| `pyexec.js` | 浏览器内 Python 子集解释器（被页面与 Node 测试共用） |
| `backup.js` | v3 备份导出/导入与恢复 |
| `dashboard.js` | 首页数据、等级/成就、学习体检（四项结果指标） |
| `method.js`、`fun.js`、`enhancements.js`、`data-*.js` | 学习方法、彩蛋、增强与内容数据 |
| `design.css`（及 `style.css` / `theme.css` 等） | 设计令牌、布局与主题样式 |
| `tools/hd-server.cjs` | 本机助手（零依赖 Node 单文件）：B 站取流代理、`/api/state`、`/api/note`，`启动高清助手.bat` 双击即开 |
| `tools/` | 题库/课堂/视频构建、解释器 oracle、项目与作业校验、测试脚本 |
| `tools/mbpp/` | MBPP 原始题目子集（CC BY 4.0，来源见 [NOTICE](NOTICE)） |
| `research/` | 课堂草稿、B 站分 P 数据、页面冒烟测试与调研记录（见 [research/README.md](research/README.md)） |
| `docs/` | 排查手册、上线前查漏补缺记录、2026-12-14/15 QA 截图 |
| `tests`（根目录 `*.test.js`、`tools/*.test.*`） | 备份、练习、课堂、复习、轨迹、视频、本机作业、解释器语义/回归、错题桥接与高清助手测试 |
| `.github/workflows/ci.yml` | 跨平台 CI |

## 开发约定

完整贡献流程见 [CONTRIBUTING.md](CONTRIBUTING.md)。摘要：

1. **零构建约束**：不引入运行时第三方依赖、打包器或框架；脚本一律普通 `<script>` 标签（保证 `file://` 双击可用）。
2. **缓存戳**：改动 `js/css` 后把 `index.html` 里对应 `?v=` 日期戳更新一下，避免浏览器拿旧缓存。
3. **渐进拆分**：改到哪个大文件，才把其中独立逻辑块拆成新文件；每次拆分单独提交。
4. **提交前**必须 `node --test` 全绿；意外发现先报告，不擅自扩大改动范围。
5. 排查报错先看 [排查手册](docs/排查手册.md)。
6. **出题边界**：受限章节（文件/正则/SQL/可视化）必须诚实声明真实操作去本地跑，并配合本机实操作业；浏览器解释器不支持的能力写进题目概念和速查表。改解释器后必须跑 `node tools/oracle.cjs` 与 `node --test`。
7. **课堂内容**：改 `research/lessons-drafts/part*.json` 草稿 → `node tools/build-lessons.js` 合并 → `node tools/check-lessons.cjs` 校验。每步讲解 ≤220 字、代码 ≤12 行，语言尽量简单；示例必须真实运行且输出逐字一致。
8. **安全与隐私**：不提交 Cookie、令牌、个人绝对路径、`.lnk` 快捷方式、`学习记录/` 或浏览器导出备份；新增网络请求或本机文件访问前先更新安全/隐私文档。

## 许可

本项目代码与原创内容以 [MIT License](LICENSE) 发布。题库部分改编自 MBPP 数据集（CC BY 4.0），视频标题与分 P 元数据来自 Bilibili 公开信息（权利归原作者）；详见 [NOTICE](NOTICE)。
