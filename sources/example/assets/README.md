# 项目截图规范

本目录用于存放项目的截图、Logo、架构图等静态资源。以下是规范要求和样例说明。

## 截图清单

| 文件名 | 类型 | 说明 |
|--------|------|------|
| `logo.png` | Logo | 项目 Logo 或图标，建议正方形，≥ 128×128px |
| `screenshot-dashboard.png` | 界面截图 | Web 端主要功能界面截图 |
| `screenshot-mobile.png` | 界面截图 | 移动端界面截图（如有） |
| `photo-hardware.jpg` | 实物照片 | 硬件实物照片（如有硬件） |
| `architecture.png` | 架构图 | 系统架构图 / 技术架构图 |
| `demo.mp4` | 演示视频 | 项目演示视频（可选，建议 ≤ 20MB） |

## 截图规范

### 格式与尺寸

| 规范项 | 要求 |
|--------|------|
| 文件格式 | PNG（截图/图表）或 JPG（照片） |
| 最大宽度 | 1200px（超过会自动缩放） |
| 文件大小 | 单张 ≤ 500KB（截图），≤ 2MB（照片） |
| 命名规则 | 英文小写 + 连字符，如 `screenshot-dashboard.png` |

### 截图内容要求

每张截图应清晰展示项目核心功能：

1. **Logo** — 项目标识，正方形构图，简洁有辨识度
2. **界面截图** — 展示核心功能页面，包含真实数据（非空白状态）
3. **实物照片**（硬件项目） — 清晰展现硬件连接和外观，光线充足
4. **架构图** — 使用 draw.io、ProcessOn、Excalidraw 等工具绘制，导出为 PNG

### 截图工具推荐

- **界面截图**：系统自带截图工具（macOS: `Cmd+Shift+4`，Windows: `Win+Shift+S`）
- **架构图**：[draw.io](https://app.diagrams.net/) / [Excalidraw](https://excalidraw.com/)
- **图片压缩**：[TinyPNG](https://tinypng.com/) / [Squoosh](https://squoosh.app/)
- **GIF 录制**：[LICEcap](https://www.cockos.com/licecap/)（macOS）/ [ScreenToGif](https://www.screentogif.com/)（Windows）

## 样例文件

> 以下为占位样例，展示应包含的截图类型。请替换为你们项目的实际截图。

- `logo.svg` — 项目 Logo 样例（占位）
- `screenshot-dashboard.svg` — 仪表盘截图样例（占位）
- `architecture.svg` — 系统架构图样例（占位）

::: warning 注意
SVG 占位文件仅作示范。实际提交时请使用 **PNG 或 JPG** 格式的真实截图。
:::
