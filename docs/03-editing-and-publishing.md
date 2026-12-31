# 编辑、检查与发布

本文件面向课程组与负责维护模板的学员。目标：在不引入构建工具的前提下，安全地改课程配置、21 项主题与海报、增加学员与制作记录、发布到 GitHub Pages。

## 1. 本地预览与检查

在仓库根目录运行：

```bash
# Python 3
python3 -m http.server 8000

# Windows 没有 python3 时
python -m http.server 8000

# 另开一个终端，检查站点
python scripts/check_site.py
```

打开 `http://localhost:8000`。不要直接双击 `index.html` 作为唯一验证方式：部分浏览器会限制本地文件脚本或存储；请以 HTTP 服务器下的表现和发布后的 Pages 为准。

检查脚本（零第三方依赖）验证：

- 关键入口页面是否存在；
- 本地 `href` / `src` 链接与静态资源是否存在；
- `#anchor` 是否在目标页面存在（动态生成的阶段、D1–D8 等锚点按数据推断）；
- `data.js` 中 `students`、`records` 条目对应的详情页是否存在；
- 详情页与模板的 `data-root` 是否与资源相对路径一致；
- 是否残留明显的 TODO / 占位损坏（仅作提示，不代替人工审查）。

如果脚本报错，按提示修复后重新运行；不要通过删除检查规则来“变绿”。如果新增了检查范围，请用真实断链做一次反向测试。

## 2. 内容分工：先改数据，再改页面

### 2.1 课程基本信息

打开 `assets/js/data.js` 的 `meta`：

```js
"meta": {
  "courseName": "FabMaker",
  "courseSubtitle": "数字制造与项目实践",
  "cohort": "WEBB LAB · 20 周项目工作室",
  "studio": "WEBB LAB · WspaceTech",
  "lab": "贵阳 WEBB LAB",
  "mentor": "Ziro",
  "price": "20 周课程试行价 ¥6,000 / 人",
  "repository": "https://github.com/FabMakerL/FabMakerL-FabMaker-Course-Templat",
  "reference": "https://fabacademy.org/2026/labs/chaihuo/",
  "defaultDeadline": "每周线上课后提交，具体以课程组通知为准",
  "updated": "2026-12-31",
  "disclaimer": "FAB Maker 为 WEBB LAB 独立课程，不属于 Fab Academy 官方文凭课程。"
}
```

需要同步检查的地方：

- `guide.html` / `README.md` 中的仓库链接与截止时间；
- 所有页面 `<title>` 与 `<meta name="description">`；
- 页脚的项目名（由 `data.js` 自动出现，但静态文案中的课程名需人工搜索替换）。

### 2.2 21 项主题、20 周节奏、阶段、D1–D8、量规

这些动态内容集中在 `data.js`：

- `phases`：项目页的六阶段卡片与首页阶段卡片；`id` 同时用于 `#phase-<id>` 锚点。
- `modules`：项目页 20 周课程节奏表。
- `topicGroups`：首页的三组主题预览、课程体系页的 21 项主题与 `#group-<id>` 锚点；每项包含名称、说明与出现周次。
- `program`：线上 / 线下学习方式、四步过程、适合人群、费用与登记、FAQ、7 张海报（`posters`）。
- `deliverables`：首页必做卡片、必做页清单与浏览器自检；`id` 同时用于 `requirements.html#D1` 等锚点。
- `rubric`：必做页评价量规表。
- `stats`：首页数字；需要与项目周期、D 数量等口径一致。

修改后请同步更新 Markdown 文档：

- [使用规范与学员必做说明](01-usage-guide.md)
- [主题项目内容大纲](02-theme-outline.md)
- [课程体系与 21 项主题说明](04-program-overview.md)

### 2.3 课程正文与 hero 文案

首页、课程体系页、主题项目页和规范页的主标题、分节介绍、安全说明主要是静态 HTML。改这些文字时：

- 每页只保留一个 `<h1>`；
- 不要写死会随着数据变化的统计数字（或同步改 `stats`）；
- 性能 / 成本数据写清“目标”或“实测”，不要混淆；
- 新增/删除章节时同步更新页面内的 `.quick-links` 或侧栏目录。

## 3. 新增一位学员

### 3.1 复制模板

```bash
cp templates/student-portfolio.html students/<github-handle>.html
```

Windows PowerShell 可用：

```powershell
Copy-Item templates\student-portfolio.html students\<github-handle>.html
```

### 3.2 编辑新页面

1. 把 `<title>`、`meta description` 与正文里所有 `[方括号]` 替换为真实内容。
2. 删除第一处 `template-banner` 提示。
3. 把 `#` 占位链接替换为真实文件 / 页面地址；暂时没有文件的卡片先删掉，不要留空链。
4. 在 `assets/media/students/<handle>/` 放媒体，用 `../assets/media/students/<handle>/...` 引用。
5. 不要改变 `data-root=".."` 与 CSS / JS 的相对路径；在 `students/` 目录下的页面与模板处于同一层级。
6. 如更换主题色，可把 banner / avatar 上的 `accent-orange` 改为 `accent-green`、`accent-blue` 或 `accent-pink`。

### 3.3 在 data.js 增加卡片

在 `students` 数组中追加（示例）：

```js
{
  "slug": "lin-wei",
  "name": "林伟",
  "initials": "LW",
  "track": "结构",
  "role": "结构设计 / 制作记录",
  "tagline": "把电池仓做成不用工具就能拆的结构。",
  "week": "W04",
  "progress": 25,
  "status": "进行中",
  "accent": "orange",
  "skills": ["参数化 CAD", "激光切割"],
  "featured": true
}
```

约束：

- `slug` 必须与 `students/<slug>.html` 文件名一致；只用小写英文、数字与连字符。
- `progress` 是为展示进度条提供的 **0–100 整数**；请按实际证据更新，不虚报。
- `accent` 目前支持 `orange`、`green`、`blue`、`pink`。
- 首页只显示 `featured: true` 的前 2 位（不足 2 位则全显示），作品墙显示全部；`featured` 可按课程需要调整。
- 学员本人同意后才使用真实姓名、头像、方向与媒体。

## 4. 新增一篇制作记录

### 4.1 复制模板

```bash
cp templates/weekly-record.html records/week-NN.html
```

`NN` 使用两位数字（如 `week-06.html`）。按 20 周课程节奏可跳号，但 `data.js` 中的 `slug`、页面文件名与卡片 `week` 必须一致。个人制作记录可以由学员本人维护；共同制作记录可由一位汇总人整理，但要写清每位贡献者。

### 4.2 编辑制作记录

1. 替换 `<title>`、`record-title`、日期、作者 / 个人或共同制作小组、模块与 D 关联。
2. 删除 `template-banner`。
3. 按“本周问题 → 过程 → 结果 / 数据 → 踩坑与修正 → 证据 → AI 声明 → 下一步”填写。
4. 删除示例性的“示例 / 占位”文字，填入真实内容与链接。
5. 在 `data.js` 的 `records` 数组增加对应条目（下面示例的 `slug` 必须与文件名一致）：

```js
{
  "week": "W06",
  "slug": "week-06",
  "title": "首件打印之后，我们发现卡扣根本按不下去",
  "author": "示例学员 Ada / 制作记录",
  "date": "2026-10-09",
  "tags": ["增材制造", "结构", "装配"],
  "excerpt": "第一版卡扣看起来很美，直到我们真的把它装到电池仓上。",
  "status": "已发布"
}
```

排序：当前页面按 `data.js` 数组顺序展示，请把最新记录放在最前。

### 4.3 媒体目录

```text
assets/media/records/week-06/
├─ w06-first-print-wide.jpg
├─ w06-first-print-detail.jpg
└─ w06-battery-latch-test.mp4
```

页面中引用：`../assets/media/records/week-06/w06-first-print-wide.jpg`。

### 4.4 编辑海报与费用

- 海报原图在 `assets/img/posters/`，当前为 7 张（`01-course-key-visual.jpg` … `07-fee-and-registration.jpg`），原始尺寸 1086 × 1448。
- 改海报：先替换对应原文件（保持文件名或同步 `data.js` 的 `program.posters[].file`），再更新 `title` / `caption` / `takeaway` / `alt`。不要用压缩图覆盖课程原图后忘记检查清晰度。
- 改主题：编辑 `data.js` 的 `topicGroups`；每组 7 项是海报口径，变更时同步 `docs/04-program-overview.md`、`program.html` 与 `README.md`。
- 改费用 / 登记：编辑 `data.js` 的 `program.fee`，并同步 `program.html` 的费用说明、`docs/04-program-overview.md` 与 `README.md` 中的价格口径。海报中的 ¥6,000 是试行价，正式发布前请由课程组确认。

## 5. 移除示例内容（正式开课前）

逐项检查：

- [ ] `data.js` 的 `students` 与 `records` 删除示例条目，或保留 1–2 个并明确标注“示例”。
- [ ] 删除或替换 `students/demo-*.html` 与 `records/week-01.html`、`week-06.html`、`week-10.html` 中的示例数据。
- [ ] 首页、课程体系页、项目页、必做页、规范页中所有“示例 / 占位”字样按实际状态更新。
- [ ] 首页、页脚、文档中的 `FabMakerL/...Templat` 模板仓库地址改为课程实际仓库地址。
- [ ] 示例姓名、进度、图片占位描述、测试数据全部替换或删除。
- [ ] 确认所有媒体许可与学员发布同意。
- [ ] 运行检查脚本，并在无痕窗口复查发布结果。

## 6. 替换主题项目

如果主题不是 ARES-1：

1. 先读 [主题项目内容大纲](02-theme-outline.md) 第 11 节“替换时保留什么”。
2. 改 `data.js` 的 `phases`、`modules`、`deliverables`（以及必要时 `stats`）。
3. 改 `project.html` 的标题、定位、目标表、状态机 / 架构 / 范围 / 安全章节。
4. 改首页 hero 的 mission card、主标题相关叙事与 `assets/img/rover.svg`（可换成新的 SVG 概念示意图）。
5. 同步改文档与所有 D1–D8 说明；检查有没有残留 ARES-1 专属链接或术语。
6. 进行一轮“只读检查”：让未参与改动的同伴只看页面，说出“这门课要做什么、我第一周要交什么、怎样算完成”。

## 7. GitHub Pages 发布

### 7.1 首次启用

1. 把仓库推送到 GitHub 的 `main` 分支。
2. 打开目标仓库 **Settings → Pages**。
3. 在 **Build and deployment → Source** 选择 **GitHub Actions**。
4. 打开 **Actions** 页，等待或手动运行 `Deploy static site to Pages`。
5. 访问生成地址，通常为 `https://<owner>.github.io/<repo>/`；若仓库名为 `<owner>.github.io`，则为 `https://<owner>.github.io/`。

仓库已包含 `.github/workflows/pages.yml`；如果你的组织要求审批环境部署，需由仓库管理员在 Environments 中允许。

### 7.2 发布后检查清单

- [ ] 首页、project、requirements、guide、students、records 均能打开。
- [ ] 导航在当前页高亮；移动端菜单可打开、可关闭，`Esc` 有效。
- [ ] 课程体系页、海报灯箱、至少一个学员页、一个制作记录页、两个模板页与 404 页面可打开。
- [ ] 首页动态卡片、筛选 / 搜索、必做自检与重置正常。
- [ ] 没有 404 的图片 / 视频；没有控制台未捕获错误。
- [ ] 在约 375 px 宽度下无横向溢出；长表格可横向滚动。
- [ ] 匿名 / 未登录窗口看到的内容与登录状态一致，不出现仅本地可见的路径或私密数据。
- [ ] 页面 `<title>` 与事实一致，不把模板页或示例数据以正式课程名义发布。

### 7.3 常见问题

| 现象 | 排查 |
|---|---|
| 页面样式 / 导航丢失 | 确认详情页 `data-root=".."`，CSS / JS 用 `../assets/...`；根页面 `data-root="."`，用 `assets/...` |
| 链接跳到域名根目录 | 把以 `/` 开头的站内绝对路径改为相对路径，项目型 Pages 会部署在 `/<repo>/` 下 |
| Pages 长时间 404 | 看 Actions 是否成功；确认 Settings → Pages 的 Source 为 GitHub Actions；若是新建组织仓库，确认管理员已允许 Pages |
| 学员卡片不出现 | `data.js` 数组语法错误或文件名 / slug 不一致；看浏览器控制台与检查脚本输出 |
| 页面显示旧内容 | 清除缓存或用无痕窗口；确认合并到了 Pages 发布分支并通过工作流部署 |
| 自检进度不保存 | 浏览器隐私模式 / 禁用 localStorage 时会退化；不影响勾选与显示，但不会跨刷新保存 |
| 404 页面在子路径下链接异常 | 404 页面已用脚本按 `github.io` 项目路径计算返回地址；自定义域名或特殊部署需手工验证 |

## 8. 样式与可访问性修改

- 颜色、间距、圆角、阴影变量在 `assets/css/site.css` 的 `:root`。
- 通用卡片 / 表格 / 提示条在 `components.css`；页面段落与响应式在 `pages.css`。
- 改色时检查文本对比度、`:focus-visible` 可见性、表格头与深色区块可读性。
- 不要用颜色作为唯一的成功 / 失败 / 必做提示；同时保留文字、图标或边框。
- 新组件应支持键盘操作、有可访问名称，并尊重 `prefers-reduced-motion`。

## 9. 发布回滚

- 站点是 `main` 的静态快照；需要回滚时，在 GitHub 上 Revert 对应合并提交并重新触发部署。
- 不要用强制推送改写共享历史；如果历史已经被重写，由仓库管理员协调恢复。
- 已公开的隐私或密钥一旦泄露：先撤销 / 更换密钥，再清理历史与通知相关人员；仅删除当前文件不足以解决问题。

## 10. 检查脚本之外的最小人工验证

1. 用 `http://localhost:8000` 打开，不使用 `file://` 作为唯一验证。
2. 在无痕窗口访问部署地址。
3. 逐步缩小窗口到 375 px，打开菜单，切到必做页滚动表格。
4. 在 DevTools 控制台检查无未捕获错误。
5. 打印任意详情页，确认不是空白或严重错位。
6. 用一个真实的新学员流程，走一遍“复制模板 → 改数据 → PR → 合并 → 部署”。

做到这六步，再对外发布课程链接。
