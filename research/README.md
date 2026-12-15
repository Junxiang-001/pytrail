# research/ 说明

这里放课程内容的生产资料与验证工具，不是运行时依赖；应用本体只需要仓库根目录的文件。

## 保留的文件

- `lessons-drafts/part0.json` … `part4.json`：课堂内容的源草稿。改课堂内容后运行 `node tools/build-lessons.js` 生成根目录 `data-lessons.js`，再跑 `node tools/check-lessons.cjs`（加 `--python` 可对照真实 CPython）。
- `smoke.cjs`：jsdom 页面冒烟测试。先 `npm --prefix research install`，再 `node research/smoke.cjs`。
- `*-pagelist.json`：从 Bilibili 公开接口取得的视频分 P 元数据，供 `tools/build-videos.js` 重新生成 `data-videos.js` 的章节映射；仅含标题、BV 号、分 P 信息，不含任何登录 Cookie 或视频内容。
- `2026-11-26-bilibili-hd.md`：高清取流方案调研记录（示例凭据均为占位，不含真实 Cookie）。
- `package.json` / `pnpm-lock.yaml`：冒烟测试的开发期依赖（仅 jsdom），不随应用发布。
- `probe-limits.cjs`、`probe-limits2.cjs`、`check-bank.js`：解释器能力边界与题库的辅助排查脚本。

## 已移除的内容

此前用于界面研究而抓取的第三方课程站点产物（前端 bundle、提取脚本、大体积 JSON 与报告）已从仓库与历史中移除，避免混入不属于本项目的资源和潜在许可问题。它们不属于应用运行所需内容。

## 隐私

这里的脚本和 JSON 不得包含 Cookie、令牌、个人绝对路径或学习记录。详见根目录 `PRIVACY.md` 与 `SECURITY.md`。
