# Niana · 街角交互作品集 (GitHub Pages 多文件源码版)

已将原单文件作品集拆分为标准多文件静态站点，所有图片与字体已抽离至 `assets/` 目录并完成 WebP 瘦身，方便直接托管到 GitHub Pages 及供 GPT / AI 代码助手完整阅读与修改。

## 文件结构
- `index.html` — 主页（3D 交互街景与昼夜切换）
- `journal-edition.html` — 交互设计手记目录
- `coffee-case.html` — 零刻 LINK COFFEE 案例详情页
- `link-coffee.html` — 零刻咖啡移动端交互原型
- `link-cat.html` — 猫咪签语交互弹窗页
- `film-case.html` — 如影随心案例详情页
- `security-case.html` — 智眸安防报价工具案例（替换第三个主入口）
- `living-case.html` — Smart Living 历史案例，保留直接访问
- `security-case.css` / `security-case.js` — 智眸案例排版与交互说明
- `security-street.css` — 工作室与需求简报样式
- `assets/` — 已压缩优化的 WebP 图片、SVG 与 WOFF 字体资源

## 快速部署到 GitHub Pages
1. 在 GitHub（`niana3584`）新建一个 Public 仓库（例如 `niana-street`）。
2. 解压本压缩包，将文件夹内的所有文件（`index.html`、`*.html`、`assets/`、`.nojekyll`、`README.md`）上传到仓库根目录。
3. 进入仓库 **Settings → Pages → Build and deployment**，选择 **Deploy from a branch** → `main` 分支 `/ (root)` → 点击 **Save**。
4. 等待约 1 分钟，访问：`https://niana3584.github.io/niana-street/`
