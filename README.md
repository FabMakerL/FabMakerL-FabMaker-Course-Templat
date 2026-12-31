# FabMaker 数字制造与项目实践 · 课程展示与记录模板

一个用于 **FAB Maker（WEBB LAB 20 周项目工作室）课程展示、学员作品集与每周制作记录** 的静态网站模板。它把课程海报中的课程事实、21 项学习主题、四方项目路径、学费与常见问题整理成可维护的页面，同时为每位学员留出个人主页、每周记录与最终学习档案的位置。

> **重要声明：FAB Maker 为 WEBB LAB 独立课程，不属于 Fab Academy 官方文凭课程。**
>
> 网站的信息结构参考 [Fab Academy 2026 · Chaihuo Makerspace](https://fabacademy.org/2026/labs/chaihuo/) 的“课程主页 → 课程文档 → 学员作品集”组织方式；课程事实、7 张海报与视觉素材来自 WEBB LAB 的 FabMaker 资料，没有复制参考站点的代码、学员照片或作品内容，也不表示与 Fab Academy 或 Chaihuo 存在官方合作。

## 课程事实（来自 7 张海报）

- **课程名**：FAB Maker 数字制造与项目实践
- **主办 / 空间**：WEBB LAB · WspaceTech；制造空间 贵阳 · WEBB LAB
- **周期与形式**：20 周项目工作室；每周一次线上课，预约到贵阳 WEBB LAB 制作，定期现场交流，课后继续推进
- **学习主题**：21 项，分三组，每组 7 项；不按周切成孤立技能，围绕一个完整项目建立联系；具体深度随项目与设备条件安排
- **项目路径**：方案 → 原型 → 改进 → 展示
- **最终留下**：一个可演示的项目原型 + 一份持续更新的个人学习档案
- **适合人群**：对动手创造感兴趣的青少年、大学生、成人爱好者与跨领域实践者
- **你需要准备**：能基本操作电脑；自备笔记本电脑与鼠标；愿意在课后尝试、记录，并继续修改
- **课程指导**：Ziro（制造空间 贵阳 · WEBB LAB）
- **费用**：海报所示 20 周课程试行价 **¥6,000 / 人**，一次缴费；包含课程教学、学习平台与录屏回看、标准课程材料及约定项目范围内的制作；特殊材料、超范围加工等须提前沟通并确认费用；开课时间、现场预约及费用细则在正式报名前说明
- **登记流程**：登记 → 沟通 → 确认安排 → 缴费
- **报名前沟通**：先沟通基础、目标与可参加时间，再确认适合的学习安排

以上课程事实与海报均来自 WEBB LAB 的 FabMaker 资料（2026 归档）。海报为历史资料，扫码位置为占位图、费用为海报所示试行价；正式报名前请以课程组最新通知、二维码与费用细则为准。

## 先看这些页面

| 页面 | 内容 |
|---|---|
| [首页](index.html) | 20 周课程定位、21 项主题概览、六个阶段、八项必做、学员入口与最新制作记录 |
| [课程体系](program.html) | 20 周课程概览、21 项主题详解、线上 × 线下学习方式、四步过程与成果、适合人群、海报档案、费用与登记、FAQ |
| [学员工作台](workbench.html) | 20 周任务、本地制作记录草稿、自评进度、单周 Markdown 导出与 JSON 备份（非正式审核） |
| [学员必做](requirements.html) | D1–D8 的交付与证据、个人 / 同伴责任、每周节奏、证据规范、建议评价量规（含浏览器本地自检） |
| [主题项目样例](project.html) | ARES-1 火星探测车参考样例：目标基线、六阶段、20 周节奏、状态机、供电架构、范围与安全 |
| [学员作品墙](students.html) | 示例学员卡片、方向筛选与搜索、新增学员入口 |
| [制作记录](records.html) | 示例制作记录索引；[W01](records/week-01.html)、[W06](records/week-06.html)、[W10](records/week-10.html) 展示完整写法 |
| [使用规范](guide.html) | 5 分钟启动、角色权限、Git 流程、文件命名、媒体 / 隐私、AI 声明、编辑与发布 |
| [课程海报档案](program.html#posters) | 7 张课程海报的原图与图注，支持放大预览 |
| [学员主页模板](templates/student-portfolio.html) / [制作记录模板](templates/weekly-record.html) | 可以直接复制成真实详情页的 HTML 骨架 |

文档版（适合在 GitHub 内直接阅读或作为课程讲义）：

- [课程体系与 21 项主题说明](docs/04-program-overview.md)
- [使用规范与学员必做说明](docs/01-usage-guide.md)
- [主题项目内容大纲（ARES-1 参考样例）](docs/02-theme-outline.md)
- [编辑、检查与发布](docs/03-editing-and-publishing.md)
- [学员工作台操作与开课建议](docs/05-student-workbench.md)
- [贡献与 PR 约定](CONTRIBUTING.md)

## 课程最低规则（模板默认）

1. **每个学员都完成 D1–D8**。课程以个人项目为主线：在共同主题（如 ARES-1）或导师确认的方向中，界定自己的项目范围，完成从需求、设计、制造到测试与展示的证据链。可以协作，但不能把个人交付完全外包。
2. **每周：主题任务 + 制作记录**；全程逐步推进个人项目，而不是结课前一次性补交。
3. **21 项主题不按周切碎**。在项目需要时引入并反复使用；具体深度随项目与设备条件安排。
4. **每个交付都要有可访问的证据**：源文件、过程、测量或测试记录、失败与修正。没有证据，按未完成处理。
5. **最终留下两样东西**：一个可演示的项目原型，以及一份持续更新的个人学习档案（个人主页 + 每周制作记录 + 证据链）。
6. **安全优先**：设备培训与授权、限流通电、电池在车外充电、异常先断电、测试时人在场。避障与软件 STOP 不能替代物理断电。
7. **允许失败，不允许伪造**。不能把示意图冒充实物照片，不能把 AI 生成的数字当成实测。
8. **公开记录 ≠ 公开一切**：学员姓名、头像、影像与作品许可须确认；禁止提交令牌、密码、门禁信息与未经同意的个人隐私。
9. **AI 可用但须披露**：写清工具 / 模型、用途、你改了什么、如何验证；不能用 AI 绕过安全判断或伪造证据。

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
| 21 项主题的三组结构、每项说明与出现周次 | `assets/js/data.js` → `topicGroups`，以及 `docs/04-program-overview.md` |
| 线上 / 线下学习方式、四步过程、费用、登记流程、FAQ、海报图注 | `assets/js/data.js` → `program`，以及 `program.html`、`docs/04-program-overview.md` |
| 阶段、20 周模块、D1–D8、评价量规 | `assets/js/data.js` 对应数组，以及 `docs/01-usage-guide.md`、`docs/02-theme-outline.md` |
| 主题样例的目标、范围、安全表述 | `project.html` 与 `docs/02-theme-outline.md`（保持同步） |
| 学员卡片 / 制作记录索引 | `assets/js/data.js` → `students` / `records` |
| 真实学员页 / 制作记录详情 | 复制 `templates/student-portfolio.html` 到 `students/<handle>.html`；复制 `templates/weekly-record.html` 到 `records/week-NN.html` |
| 课程海报与图片 | `assets/img/posters/`（文件名与 `data.js` → `program.posters` 对应） |

下面三处示例提示要随真实内容一起删掉：各详情页顶部的 **示例页面 / 示例制作记录** 横幅、行内“示例 / 占位”字样、`data.js` 里的示例学员与示例记录。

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

检查脚本会验证关键页面、站内链接与锚点、静态资源、学员 / 制作记录数据对应的详情页、海报文件是否存在，以及模板的 `data-root` 与资源相对路径。完整发布清单见 [编辑、检查与发布](docs/03-editing-and-publishing.md)。

## 目录结构

```text
├─ index.html / program.html / project.html
├─ requirements.html / guide.html / students.html / records.html / 404.html
├─ students/                 示例学员详情页
├─ records/                  示例制作记录详情页（W01 / W06 / W10）
├─ templates/                学员主页 + 制作记录 HTML 模板
├─ assets/
│  ├─ css/                   site.css / components.css / pages.css
│  ├─ js/data.js             课程内容单一真相源（20 周、21 主题、海报、FAQ…）
│  ├─ js/app.js              导航、页脚、卡片、海报灯箱与本地自检
│  ├─ img/                   favicon、rover.svg 与 posters/ 7 张课程海报
│  └─ media/                 真实学员 / 制作的媒体目录
├─ docs/                     Markdown 版课程体系、规范、主题大纲与发布说明
├─ scripts/check_site.py     零依赖静态检查脚本
├─ .github/workflows/        GitHub Pages 发布
├─ CONTRIBUTING.md
└─ LICENSE                   MIT
```

## 主题项目：ARES-1 火星探测车（参考样例）

ARES-1 是 FabMaker 共同主题的参考样例：一台面向室内硬质地面的四轮差速教学样机，浏览器遥控、前视两轴云台图传、前向测距 + 保险杠双通道停车、OLED 与网页状态反馈。目标基线包括约 350 × 260 × 240 mm 包络、≤3.5 kg、0.2–0.4 m/s、开阔室内 15 m 视距、640 × 480 @ ≥8 fps 图传、≥45 min 续航与 ¥400–700 的电子 BOM 目标。

**它不是唯一答案，也不是每个学员必须完整复刻的作品。** 个人项目范围由学员与导师共同确认：可以做完整样机，也可以聚焦底盘、云台、控制页、测距安全等可演示方向。上述数值来自 ARES-1 的前期需求基线，是教学目标值，不是实测结果，也不代表任何正式认证。完整定义、边界和安全规范见 [主题项目内容大纲](docs/02-theme-outline.md) 与 [主题项目样例页](project.html)。

## 参考、来源与许可

- 课程事实与海报：WEBB LAB 的 FabMaker 资料（2026 归档）；**FAB Maker 为 WEBB LAB 独立课程，不属于 Fab Academy 官方文凭课程**。
- 信息结构参考：[Fab Academy 2026 · Chaihuo Makerspace](https://fabacademy.org/2026/labs/chaihuo/)。
- 主题样例基础：本项目前期 `ai-digital-fabrication / ARES-1` 需求资料（尺寸、指标与安全口径按课程模板重新组织）。
- 本项目与 Fab Academy、Chaihuo Makerspace 不存在官方合作；未复制参考站点的代码、学员照片或作品。
- 课程海报原图归 WEBB LAB / 原权利人所有；代码以 [MIT License](LICENSE) 提供，课程正文、学员作品与第三方素材的许可以各自声明为准。

模板文档版本：**v0.3（工作台增量）**，课程信息依据用户提供的 7 张 FabMaker 海报整理。建议每学期更新一次示例数据、安全规范、设备包络、费用与参考链接。
