# 小组长上传教程

本教程详细介绍如何将你们小组的项目成果提交到岭创之夏项目展示平台。

## 前置准备

在开始之前，请确保你已经：

1. **注册 GitHub 账号** — [https://github.com/signup](https://github.com/signup)
2. **安装 Git** — [Git 下载地址](https://git-scm.com/downloads)
3. **准备项目资料** — 整理好代码、文档、截图等材料

## 提交流程概览

```text
准备项目资料 → Fork 仓库 → 创建分支 → 添加项目文件 → 提交 PR → 审核合并 → 网站自动更新
```

## 第一步：Fork 主仓库

1. 访问主仓库：[https://github.com/binbatlab/26-class-weekly](https://github.com/binbatlab/26-class-weekly)
2. 点击右上角的 **Fork** 按钮
3. 选择 Fork 到你的个人账号下

```bash
# 克隆你 Fork 的仓库到本地
git clone git@github.com:你的用户名/26-class-weekly.git
cd 26-class-weekly
```

## 第二步：创建项目分支

```bash
# 创建并切换到你的项目分支
# 分支命名格式：project/你的小组名
git checkout -b project/你的小组名
```

> ⚠️ **分支命名规范**：使用英文小写 + 连字符，例如 `project/smart-agriculture`、`project/ai-trading`

## 第三步：添加项目文件

你需要分别在两个位置添加文件：

1. **源代码** → `sources/你的小组名/`（代码和研发文档）
2. **展示图片** → `docs/assets/你的小组名/`（网站展示用的截图）
3. **展示页面** → `docs/projects/你的小组名.md`（项目介绍页面）

### 目录结构

```text
26-lingchuang-summer/
├── sources/                          # 源代码仓库
│   └── 你的小组名/                    # 例如 smart-agriculture
│       ├── README.md                 # 项目说明文件（必需）
│       ├── src/                      # 源代码目录
│       │   ├── backend/              # 后端代码
│       │   └── frontend/             # 前端代码
│       ├── docs/                     # 项目文档
│       │   ├── requirements.md       # 需求分析
│       │   ├── design.md             # 系统设计
│       │   └── api.md                # API 文档
│       └── .gitignore                # Git 忽略文件配置
│
└── docs/                             # 网站源文件
    ├── assets/                       # 展示图片（给网站用）
    │   └── 你的小组名/                # 你组的截图文件夹
    │       ├── logo.png              # 项目 Logo（≥ 128×128px）
    │       ├── screenshot-dashboard.png  # Web 端主界面截图
    │       ├── screenshot-mobile.png     # 移动端界面截图（如有）
    │       ├── photo-hardware.jpg        # 硬件实物照片（如有）
    │       ├── architecture.png          # 系统架构图
    │       └── demo.mp4                  # 项目演示视频（可选）
    │
    └── projects/                     # 项目展示页面
        └── 你的小组名.md              # 项目介绍（必需）
```

> ⚠️ **重要区分**：`sources/` 存放项目源代码，`docs/assets/` 存放网站展示用的截图。网站只能引用 `docs/` 下的文件，不要用 GitHub 绝对路径。

### 必需内容清单

| 位置 | 文件 | 是否必需 | 说明 |
|------|------|----------|------|
| `sources/你的小组名/README.md` | 项目说明 | ✅ 必需 | 项目简介、技术栈、运行方法 |
| `sources/你的小组名/src/` | 源代码 | ✅ 必需 | 项目源代码 |
| `docs/assets/你的小组名/logo.png` | Logo | ✅ 必需 | 正方形，≥ 128×128px |
| `docs/assets/你的小组名/screenshot-dashboard.png` | 主界面截图 | ✅ 必需 | Web 端核心功能界面 |
| `docs/assets/你的小组名/architecture.png` | 架构图 | 推荐 | 系统架构图 |
| `docs/projects/你的小组名.md` | 展示页面 | ✅ 必需 | 项目介绍 Markdown |

### 📸 截图规范

项目截图是展示成果的核心内容，请严格按照以下规范准备。

| 规范项 | 要求 |
|--------|------|
| **文件格式** | PNG（截图/图表）或 JPG（照片） |
| **最大宽度** | 1200px |
| **文件大小** | ≤ 500KB（截图），≤ 2MB（照片），≤ 20MB（视频） |
| **命名规则** | 英文小写 + 连字符，如 `screenshot-dashboard.png` |
| **Logo 尺寸** | 正方形构图，≥ 128×128px |

**截图内容要求**：
- ✅ 展示核心功能页面，包含真实数据（非空白/占位状态）
- ✅ 如有硬件，提供清晰的光线充足的实物照片
- ✅ 架构图使用 draw.io、Excalidraw 等工具绘制，导出为 PNG
- ❌ 不要提交模糊、过暗、带有无关内容的截图
- ❌ 不要使用手机对着屏幕拍照（使用系统截图工具）

**推荐工具**：

| 用途 | 工具 |
|------|------|
| 界面截图 | macOS: `Cmd+Shift+4` / Windows: `Win+Shift+S` |
| 架构图 | [draw.io](https://app.diagrams.net/) / [Excalidraw](https://excalidraw.com/) |
| 图片压缩 | [TinyPNG](https://tinypng.com/) / [Squoosh](https://squoosh.app/) |
| GIF 动图 | [LICEcap](https://www.cockos.com/licecap/)(macOS) / [ScreenToGif](https://www.screentogif.com/)(Win) |

> 📖 完整的截图规范和样例请参考 [样例项目的 assets/README.md](https://github.com/binbatlab/26-class-weekly/blob/main/sources/example/assets/README.md)

::: warning 注意
请勿提交以下内容：
- `node_modules/` 目录（及类似依赖目录）
- 编译产物（`.exe`、`.class` 等）
- 包含敏感信息的配置文件（密码、密钥等）
- 大文件（单个文件超过 10MB）
:::

## 第四步：编写项目展示页

除了在 `sources/` 目录下提交代码外，你还需要在 `docs/projects/` 目录下创建项目展示页面。

### 创建展示页面

在 `docs/projects/` 目录下创建一个以小组名命名的 Markdown 文件：

```bash
# 例如
touch docs/projects/你的小组名.md
```

### 展示页面模板

请参考 [样例项目页面](/projects/sample)，模板结构如下：

```markdown
# 项目名称

## 基本信息

| 项目 | 详情 |
|------|------|
| **项目名称** | xxx |
| **小组名称** | xxx |
| **项目方向** | xxx |
| **项目周期** | 2026年7月 — 2026年8月 |

## 小组成员

| 姓名 | 角色 | GitHub |
|------|------|--------|
| xxx | 组长 | [@xxx](https://github.com/xxx) |

## 项目简介

一段话说明项目的背景、目标和解决的问题。

## 技术栈

### 前端/后端/硬件

- **语言**: xxx
- **框架**: xxx
- **数据库**: xxx

## 核心功能

1. **功能A** — 功能描述
2. **功能B** — 功能描述

## 项目 Logo

<img src="../assets/你的小组名/logo.png" alt="项目 Logo" width="160" />

---

## 项目截图

### Web 端主界面

![仪表盘](../assets/你的小组名/screenshot-dashboard.png)

### 移动端界面（如有）

![移动端](../assets/你的小组名/screenshot-mobile.png)

### 硬件实物（硬件项目必需）

![硬件](../assets/你的小组名/photo-hardware.jpg)

---

## 系统架构图

![系统架构图](../assets/你的小组名/architecture.png)

## 代码仓库

- 项目源码: [GitHub链接]()

## 演示

在线演示地址: [演示链接]()

## 项目亮点

- 亮点1
- 亮点2

## 项目总结

总结实践过程中的收获和体会。
```

## 第五步：更新项目列表

编辑 `docs/projects/index.md`，在"各组项目"表格中添加你们组的条目：

```markdown
| 项目名称 | 小组名 | 方向 | 链接 |
|----------|--------|------|------|
| 你们的项目名 | 你们的小组名 | 项目方向 | [查看详情](/projects/你的小组名) |
```

## 第六步：提交 Pull Request

```bash
# 1. 添加所有新文件
git add sources/你的小组名/
git add docs/assets/你的小组名/
git add docs/projects/你的小组名.md
git add docs/projects/index.md

# 2. 提交
git commit -m "docs: 添加 xxx 小组项目展示

- 提交项目源代码
- 添加项目截图和展示资源
- 添加项目展示页面
- 更新项目列表"

# 3. 推送到你的 Fork 仓库
git push origin project/你的小组名
```

推送后，在 GitHub 上：
1. 进入你 Fork 的仓库页面
2. 点击 **Compare & pull request** 按钮
3. 填写 PR 标题和描述
4. 点击 **Create pull request**

## 审核与发布

1. 提交 PR 后，项目管理员会进行审核
2. 如有修改意见，请在 PR 中更新你的分支
3. 审核通过后，管理员会合并 PR
4. 合并后网站会自动更新，你的项目将出现在展示页面上

## 常见问题

### Q: 我不熟悉 Git，有更简单的提交方式吗？
**A**: 你也可以将项目资料打包发给管理员，由管理员代为提交。但我们鼓励大家学习和使用 Git，这是软件工程师的基本技能。

### Q: 项目代码可以放在其他仓库吗？
**A**: 可以。如果代码已在其他仓库，只需在项目展示页中提供链接即可，但 `sources/` 目录下至少需要一个 `README.md` 来说明情况。

### Q: 项目截图应该是什么格式？有什么要求？
**A**:
- **格式**：截图和图表用 PNG，实物照片用 JPG
- **尺寸**：宽度不超过 1200px（建议 1080px 左右）
- **大小**：单张截图 ≤ 500KB，照片 ≤ 2MB
- **内容**：展示核心功能页面，包含真实数据而非空白状态
- **命名**：英文小写 + 连字符，如 `screenshot-dashboard.png`
- 详见上方 [截图规范](#📸-截图规范) 章节

### Q: 提交后多久能看到效果？
**A**: PR 被合并后，网站会在几分钟内自动部署更新（通过 GitHub Actions）。

## 需要帮助？

如果在提交过程中遇到任何问题，请联系：
- 项目管理员：[GitHub Issues](https://github.com/binbatlab/26-class-weekly/issues)
- 或直接联系指导老师
