# 项目代码仓库

本目录用于存放岭创之夏 2026 各组项目的源代码和研发资料。

## 目录结构

每个小组在各自命名的文件夹下组织项目文件：

```text
sources/
├── README.md              # 本说明文件
├── example/               # 样例项目代码
│   ├── README.md          # 项目说明
│   ├── src/               # 源代码
│   └── docs/              # 项目文档
├── group-a/               # A组项目
├── group-b/               # B组项目
└── ...
```

## 小组文件夹规范

每个小组的文件夹应包含：

| 文件/目录 | 说明 |
|-----------|------|
| `README.md` | 项目说明书（必需），包含项目简介、技术栈、使用方法 |
| `src/` | 源代码目录（必需） |
| `assets/` | 项目 Logo、截图、架构图、演示视频（必需） |
| `docs/` | 项目文档：需求分析、系统设计、API文档等（推荐） |
| `.gitignore` | Git 忽略文件配置（推荐） |

### 📸 截图规范

每个小组**必须**提交以下截图资源，存放在 `assets/` 目录下：

| 文件名 | 格式 | 必需 | 说明 |
|--------|------|------|------|
| `logo.png` | PNG | ✅ | 项目 Logo，正方形，≥ 128×128px |
| `screenshot-dashboard.png` | PNG | ✅ | Web 端主界面截图，展示核心功能 |
| `screenshot-mobile.png` | PNG | — | 移动端界面截图（如有移动端） |
| `photo-hardware.jpg` | JPG | — | 硬件实物照片（硬件项目必需） |
| `architecture.png` | PNG | ✅ | 系统架构图（推荐 draw.io 绘制） |
| `demo.mp4` | MP4 | — | 项目演示视频，≤ 20MB |

**格式要求**：
- 截图/图表使用 PNG 格式，照片使用 JPG 格式
- 单张截图 ≤ 500KB，照片 ≤ 2MB
- 宽度不超过 1200px
- 命名使用英文小写 + 连字符

> 📖 完整规范及样例参见 [sources/example/assets/README.md](example/assets/README.md)

## 注意事项

- ⚠️ 不要提交 `node_modules/`、`target/` 等依赖目录
- ⚠️ 不要提交包含密码、密钥等敏感信息的文件
- ⚠️ 单个文件大小不要超过 10MB
- ✅ 确保代码可以被其他人正常克隆和运行
- ✅ 在 README.md 中写清楚项目的运行步骤

## 提交方式

请参考 [小组长上传教程](../docs/guide/index.md) 了解详细的提交流程。
