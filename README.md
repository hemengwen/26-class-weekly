# 岭创之夏 2026 — 项目展示平台

西安电子科技大学广州研究院 · 暑期岭南创新人才工程实践活动项目成果展示平台。

## 📖 项目简介

本仓库是 **岭创之夏 2026** 活动的前端展示网站和项目代码托管平台。

- 🌐 **展示网站**：基于 [VitePress](https://vitepress.dev) 构建的项目成果展示网站
- 📂 **代码仓库**：`sources/` 目录下存放各组项目的源代码和文档

## 🚀 本地开发

```bash
# 1. 克隆仓库
git clone git@github.com:binbatlab/26-class-weekly.git
cd 26-class-weekly

# 2. 安装依赖
npm install

# 3. 启动开发服务器
npm run dev

# 4. 构建生产版本
npm run build

# 5. 预览生产版本
npm run preview
```

## 📁 项目结构

```text
26-lingchuang-summer/
├── docs/                    # VitePress 文档/网站源文件
│   ├── .vitepress/          # VitePress 配置
│   │   └── config.mts       # 站点配置文件
│   ├── index.md             # 首页
│   ├── about.md             # 关于活动
│   ├── projects/            # 作品展示页面
│   │   ├── index.md         # 项目总览
│   │   └── sample.md        # 样例项目
│   └── guide/               # 提交指南
│       └── index.md         # 小组长上传教程
├── sources/                 # 各组项目代码存放目录
│   ├── README.md            # 代码仓库说明
│   └── example/             # 样例项目代码
├── package.json             # 项目依赖
└── README.md                # 本文件
```

## 📝 小组长提交指南

如果你是小组长，需要提交项目成果，请按以下步骤操作：

1. Fork 本仓库到你的 GitHub 账号
2. 创建分支 `project/你的小组名`
3. 在 `sources/` 目录下添加项目代码
4. 在 `docs/projects/` 目录下创建项目展示页
5. 更新 `docs/projects/index.md` 项目列表
6. 提交 Pull Request

详细教程请查看：[小组长上传教程](https://binbatlab.github.io/26-class-weekly/guide/)

## 👥 参与项目

欢迎各组同学积极参与，共同打造精彩的暑期项目展示平台！

## 📄 许可证

MIT License
