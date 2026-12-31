# FabMaker 课程展示与记录模板

一个用于 **FabMaker 课程展示、学员作品集与每周过程记录** 的静态网站模板。信息结构参考 [Fab Academy 2026 · Chaihuo Makerspace](https://fabacademy.org/2026/labs/chaihuo/) 的“课程主页 → 课程文档 → 学员作品集”组织方式，但页面代码、文案与视觉均为本项目重新制作，不复制参考站点的学员内容或素材。

> 当前为 **v0.1 基础框架**：课程展示 + 使用规范 + 学员必做 + 主题项目大纲已经成形；学员、周志与测试数据均为 **示例占位**，请替换成真实课程记录后再公开。

## 这个模板解决什么

- **一套页面框架**：首页、主题项目、学员必做、学员作品墙、课程记录、使用规范，以及详情页与 404。
- **一套记录规范**：个人作品集每周更新，小组周志轮值记录，所有结论尽量对应到源文件、过程、测量与复盘。
- **一套最低交付**：每个学员必须完成 D1–D8，包含个人主页、需求与系统方案、结构工艺包、电子包、嵌入式 Demo、主题项目集成测试、最终交付包与复盘。
- **一个可运行的主题样例**：**火星探测车 ARES-1（教学版）**。包含 6 个阶段闸门、12 周建议节奏、5 状态安全状态机、参考供电架构与范围 / 安全红线。
- **一次可复制的落地**：纯 HTML / CSS / JavaScript，无框架、无数据库、无第三方 CDN；推送后由 GitHub Actions 发布到 GitHub Pages。

## 先看这些页面

| 页面 | 内容 |
|---|---|
| [首页](index.html) | 课程定位、六个阶段、八项必做、学员入口与最新周志 |
| [主题项目大纲](project.html) | ARES-1 的定位、目标基线、六阶段大纲、12 周节奏、状态机、供电架构、范围与安全 |
| [学员必做](requirements.html) | D1–D8 的交付与证据、个人 / 团队责任、每周节奏、证据规范、建议评价量规（含浏览器本地自检） |
| [学员作品墙](students.html) | 示例学员卡片、方向筛选与搜索、新增学员入口 |
| [课程记录](records.html) | 示例周志索引；示例 [W01](records/week-01.html)、[W04](records/week-04.html)、[W07](records/week-07.html) 展示完整写法 |
| [使用规范](guide.html) | 5 分钟启动、角色权限、Git 流程、文件命名、媒体 / 隐私、AI 声明、编辑与发布 |
| [学员主页模板](templates/student-portfolio.html) / [每周记录模板](templates/weekly-record.html) | 可以直接复制成真实详情页的 HTML 骨架 |

文档版（适合在 GitHub 内直接阅读或作为课程讲义）：

- [使用规范与学员必做说明](docs/01-usage-guide.md)
- [主题项目内容大纲](docs/02-theme-outline.md)
- [编辑、检查与发布](docs/03-editing-and-publishing.md)
- [贡献与 PR 约定](CONTRIBUTING.md)

## 课程最低规则（模板默认）

1. **每个学员都完成 D1–D8**，没有“只做硬件 / 只写代码”的豁免；小组可以共享一台样机，但每个人必须主责至少一个可独立演示的子系统，并提交个人贡献说明。
2. **每个交付都要有可访问的证据**：源文件、过程、测量或测试记录、失败与修正。没有证据，按未完成处理。
3. **每周提交，而不是结课前一次性补交**。建议分支为 `student/<handle>/wNN`，通过 Pull Request 合并到 `main`；建议截止为每周日 23:59（Asia/Shanghai），由课程组确认。
4. **允许失败，不允许伪造**。失败版本、未测项与已知限制必须保留；不能用示意图冒充实物照片，不能把 AI 生成的数字当成实测。
5. **安全优先**：设备培训与授权、限流通电、电池在车外充电、异常先断电、测试时人在场。避障与软件 STOP 不能替代物理断电。
6. **公开记录 ≠ 公开一切**：学员姓名、头像、影像与作品许可须确认；禁止提交令牌、密码、门禁信息与未经同意的个人隐私。
7. **AI 可用但须披露**：写清工具 / 模型、用途、你改了什么、如何验证；不能用 AI 绕过安全判断或伪造证据。

以上是模板建议口径，不构成任何学校的正式学分或安全政策。开课前请由课程组按课时、设备和考核要求调整，并同步修改 [requirements.html](requirements.html)、`assets/js/data.js` 与文档。

## 快速开始

### 1. 复制或克隆仓库

在 GitHub 上点击 **Use this template** 创建自己的课程仓库（或直接 fork）；也可以克隆后把远程地址改为自己的仓库。

```bash
git clone https://github.com/<your-org>/<your-course-repo>.git
cd <your-course-repo>
```

### 2. 本地预览

```bash
python3 -m http.server 8000
# Windows 没有 python3 命令时：
python -m http.server 8000
```

打开 `http://localhost:8000`。模板不需要 Node.js、npm 或构建步骤。

### 3. 先改这几处

| 想改什么 | 修改位置 |
|---|---|
| 课程名称、届次、仓库 / 参考链接、默认截止时间 | `assets/js/data.js` → `meta` |
| 首页四个数字 | `assets/js/data.js` → `stats`，并同步首页静态文案 |
| 阶段、12 周模块、D1–D8、评价量规 | `assets/js/data.js` 对应数组 |
| 主题项目的目标、范围、安全表述 | `project.html` 与 `docs/02-theme-outline.md`（保持同步） |
| 学员卡片 / 周志索引 | `assets/js/data.js` → `students` / `records` |
| 真实学员页 / 周志详情 | 复制 `templates/student-portfolio.html` 到 `students/<handle>.html`；复制 `templates/weekly-record.html` 到 `records/week-NN.html` |

下面三处示例提示要随真实内容一起删掉：各详情页顶部的 **示例页面 / 示例周志** 横幅、行内“示例 / 占位”字样、`data.js` 里的示例学员与示例记录。

### 4. 发布到 GitHub Pages

仓库已包含 [`.github/workflows/pages.yml`](.github/workflows/pages.yml)。首次推送后，在目标仓库：

**Settings → Pages → Build and deployment → Source → GitHub Actions**

保存后重新运行（或等待下一次 `main` 推送触发）`Deploy static site to Pages` 工作流。站点地址通常为：

```text
https://<owner>.github.io/<repo>/
```

如果仓库名是 `<owner>.github.io`，地址则为 `https://<owner>.github.io/`。

### 5. 发布前检查

```bash
python scripts/check_site.py
```

检查脚本会验证关键页面、站内链接与锚点、静态资源、学员 / 周志数据对应的详情页，以及模板的 `data-root` 与资源相对路径。完整发布清单见 [编辑、检查与发布](docs/03-editing-and-publishing.md)。

## 目录结构

```text
├─ index.html / project.html / requirements.html / guide.html
├─ students.html / records.html / 404.html
├─ students/                 示例学员详情页
├─ records/                  示例周志详情页
├─ templates/                学员主页 + 每周记录 HTML 模板
├─ assets/
│  ├─ css/                   site.css / components.css / pages.css
│  ├─ js/data.js             课程内容单一真相源
│  ├─ js/app.js              导航、页脚、卡片渲染与本地自检
│  ├─ img/                   favicon 与 rover SVG 插图
│  └─ media/                 真实学员 / 记录的媒体目录
├─ docs/                     Markdown 版规范、大纲与发布说明
├─ scripts/check_site.py     零依赖静态检查脚本
├─ .github/workflows/        GitHub Pages 发布
├─ CONTRIBUTING.md
└─ LICENSE                   MIT
```

## 主题项目：ARES-1 火星探测车（教学版）

一台面向室内硬质地面的四轮差速教学样机：浏览器遥控、前视两轴云台图传、前向测距 + 保险杠双通道停车、OLED 与网页状态反馈。目标基线包括约 350 × 260 × 240 mm 包络、≤3.5 kg、0.2–0.4 m/s、开阔室内 15 m 视距、640 × 480 @ ≥8 fps 图传、≥45 min 续航与 ¥400–700 的电子 BOM 目标。

这些数值来自 ARES-1 的前期需求基线，是**教学目标值，不是实测结果**，也不代表任何正式认证。完整定义、边界和安全规范见 [主题项目内容大纲](docs/02-theme-outline.md) 与 [主题项目页](project.html)。

## 参考、来源与许可

- 结构参考：[Fab Academy 2026 · Chaihuo Makerspace](https://fabacademy.org/2026/labs/chaihuo/)。
- 主题项目基础：本项目前期 `ai-digital-fabrication / ARES-1` 需求资料（尺寸、指标与安全口径按课程模板重新组织）。
- 本项目与 Fab Academy、Chaihuo Makerspace 不存在官方合作；未复制参考站点的代码、学员照片或作品。
- 代码以 [MIT License](LICENSE) 提供；课程正文、学员作品与第三方素材的许可以各自声明为准。

模板版本：**v0.1（2026-12-31）**。建议每学期更新一次示例数据、安全规范、设备包络与参考链接。
