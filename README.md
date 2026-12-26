# 任夏君（Ricky Ren）个人主页

基于南京大学数字经济与管理学院本科期间的真实学业、科研、实习、调研、竞赛、学生工作与官媒公开报道系统重构的静态个人主页与数字档案。网站完全自包含，无外部阻断字体或第三方框架依赖，在国内外网络环境下均可秒开。

## 目录结构

```text
ricky-ren-portfolio/
├── build.mjs                  # 静态站点构建脚本（Node.js，零外部依赖）
├── .github/workflows/
│   └── deploy-pages.yml       # GitHub Pages 自动部署工作流
├── src/
│   └── data/
│       ├── projects.mjs       # 22 项核心项目（3 科研 + 5 竞赛 + 4 实习 + 4 调研 + 6 校园专题）
│       ├── campus.mjs         # 学生工作任职脉络、25 项活动台账、9 张现场影像与 22 篇官媒报道
│       ├── coursework.mjs     # 4 项本科专业课习作与课堂汇报归档（独立次级子页）
│       ├── timeline.mjs       # 2024.08–2026.12 完整 22 节点成长时间轴与个人发展方向
│       ├── academics.mjs      # 官方成绩单（55 条）、分学期绩点、政治素养、荣誉清单与 7 份脱敏证书
│       └── special-cases.mjs  # 专题图表画廊、实证结果表、美赛动态权重模拟器与官方报道出处
└── dist/                      # 可直接部署或本地预览的静态站点成品
    ├── index.html             # 首页（核心亮点、四项代表作、四大维度、实习与现场照片）
    ├── projects.html          # 科研与竞赛专页（8 项核心科研与学科竞赛，支持分类与检索）
    ├── experience.html        # 实习与调研专页（4 段机构实习 + 4 项制造业田野调研）
    ├── campus.html            # 学生工作、公共服务与媒体报道专页（25 项台账 + 22 篇报道）
    ├── education.html         # 学业成绩可视化、55 条成绩检索、荣誉清单与 7 份脱敏获奖证书
    ├── timeline.html          # 可筛选 22 节点成长时间轴与个人发展方向
    ├── coursework.html        # 课程习作与课堂汇报归档（独立低权重子页，4 项）
    ├── cases/*.html           # 26 个独立专题详情页（22 核心 + 4 课程习作）
    ├── styles.css             # 浅色默认 + 深色切换响应式样式系统
    ├── app.js / library.js / campus.js / courses.js / timeline.js / mcm.js
    └── media/*.webp           # 经压缩优化的真实摄影、学术图表与脱敏荣誉证书素材
```

## 本地构建与预览

1. 修改 `src/data/*.mjs` 中的内容后，重新构建全部页面（6 个主页面 + 1 个课程归档子页 + 26 个详情页）：

```bash
node build.mjs
```

2. 本地启动静态服务预览：

```bash
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

浏览器打开 `http://127.0.0.1:8765` 即可完整查看。

## 免费上线部署方式（任选其一）

### 方式一：Cloudflare Pages（推荐，免费不限流量，支持直接拖拽文件夹）
1. 登录 [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Direct Upload**。
2. 直接拖入本项目的 `dist` 文件夹，输入项目名（例如 `ricky-ren`），约 10 秒即可生成公开 HTTPS 访问链接（`https://ricky-ren.pages.dev`）。
3. 也支持连接 GitHub 仓库：构建命令填 `node build.mjs`，输出目录填 `dist`，此后每次 `git push` 自动更新。

### 方式二：GitHub Pages（已内置自动化工作流）
1. 在 GitHub 新建公开仓库（如 `ricky-ren-portfolio` 或个人主站仓库 `WU-rxj.github.io`）。
2. 在本项目根目录执行：
```bash
git init -b main
git add .
git commit -m "Update portfolio phase 2"
git remote add origin https://github.com/WU-rxj/ricky-ren-portfolio.git
git push -u origin main
```
3. 在仓库 **Settings → Pages → Source** 中选择 **GitHub Actions**，仓库内置的 `.github/workflows/deploy-pages.yml` 会自动构建并部署上线。

### 方式三：Netlify Drop（零命令，10 秒上线）
打开 [app.netlify.com/drop](https://app.netlify.com/drop)，将 `dist` 文件夹直接拖进网页即可生成公开 HTTPS 链接。

### 方式四：腾讯云 EdgeOne Pages 免费版（面向国内高校与企业访问速度最稳）
登录腾讯云 EdgeOne Pages，直接连接 GitHub 仓库或上传 `dist` 静态产物，即可享受国内低延迟 CDN 加速。
