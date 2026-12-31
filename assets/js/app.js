/* FabMaker Course Template · navigation, home rendering and small interactions */
(function () {
  "use strict";

  const DATA = window.FABMAKER_DATA || {};
  const ROOT = (document.documentElement.dataset.root || ".").replace(/\/$/, "");
  const page = document.body.dataset.page || "";
  const activeNav = document.body.dataset.nav || page;

  function url(path) {
    if (!path || /^(https?:|mailto:|tel:|#)/.test(path)) return path;
    return ROOT + "/" + path.replace(/^\/+/, "");
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function iconArrow() {
    return '<span class="arrow" aria-hidden="true">→</span>';
  }

  const NAV = [
    { id: "home", label: "首页", href: "index.html" },
    { id: "program", label: "课程体系", href: "program.html" },
    { id: "project", label: "主题项目", href: "project.html" },
    { id: "requirements", label: "学员必做", href: "requirements.html" },
    { id: "students", label: "学员作品", href: "students.html" },
    { id: "records", label: "制作记录", href: "records.html" },
    { id: "guide", label: "使用规范", href: "guide.html" }
  ];

  function mountChrome() {
    const headerMount = document.getElementById("siteHeader");
    if (headerMount) {
      const links = NAV.map(function (item) {
        const current = item.id === activeNav ? ' aria-current="page"' : "";
        return '<a class="nav-link" href="' + url(item.href) + '"' + current + ">" + esc(item.label) + "</a>";
      }).join("");
      const markup =
        '<a class="skip-link" href="#main">跳到正文</a>' +
        '<header class="site-header">' +
          '<div class="shell header-inner">' +
            '<a class="brand" href="' + url("index.html") + '" aria-label="FabMaker 课程首页">' +
              '<span class="brand-mark" aria-hidden="true">F</span>' +
              '<span class="brand-text"><strong>' + esc(DATA.meta.courseName) + '</strong><small>WEBB LAB · WspaceTech</small></span>' +
            "</a>" +
            '<nav class="main-nav" id="mainNav" aria-label="主导航">' + links + "</nav>" +
            '<a class="nav-cta" href="' + url("guide.html#start") + '">开始使用 <span aria-hidden="true">↗</span></a>' +
            '<button class="menu-toggle" type="button" aria-controls="mainNav" aria-expanded="false" aria-label="打开导航菜单"><span></span><span></span></button>' +
          "</div>" +
        "</header>";
      headerMount.replaceWith(document.createRange().createContextualFragment(markup));
    }

    const footerMount = document.getElementById("siteFooter");
    if (footerMount) {
      const year = new Date().getFullYear();
      const markup =
        '<footer class="site-footer">' +
          '<div class="shell">' +
            '<div class="footer-grid">' +
              "<div>" +
                '<a class="footer-brand" href="' + url("index.html") + '"><span class="brand-mark" aria-hidden="true">F</span>' + esc(DATA.meta.courseName) + "</a>" +
                '<p class="footer-statement">线上一起学，线下动手造。把每次主题任务、制作记录与项目迭代变成可查阅、可验证、可复用的公开档案。</p>' +
                '<p class="footer-disclaimer">' + esc(DATA.meta.disclaimer) + "</p>" +
              "</div>" +
              "<div>" +
                '<h2 class="footer-title">课程框架</h2>' +
                '<div class="footer-links">' +
                  '<a href="' + url("program.html") + '">课程体系与 21 项主题</a>' +
                  '<a href="' + url("project.html") + '">主题项目样例</a>' +
                  '<a href="' + url("requirements.html") + '">学员必做清单</a>' +
                  '<a href="' + url("students.html") + '">学员作品墙</a>' +
                  '<a href="' + url("records.html") + '">制作记录</a>' +
                "</div>" +
              "</div>" +
              "<div>" +
                '<h2 class="footer-title">开始使用</h2>' +
                '<div class="footer-links">' +
                  '<a href="' + url("guide.html#start") + '">5 分钟启动</a>' +
                  '<a href="' + url("guide.html#workflow") + '">Git 提交流程</a>' +
                  '<a href="' + url("templates/student-portfolio.html") + '">学员主页模板</a>' +
                  '<a href="' + url("templates/weekly-record.html") + '">制作记录模板</a>' +
                "</div>" +
              "</div>" +
              "<div>" +
                '<h2 class="footer-title">参考与开放</h2>' +
                '<div class="footer-links">' +
                  '<a href="' + esc(DATA.meta.repository) + '" target="_blank" rel="noopener noreferrer">GitHub 仓库 ↗</a>' +
                  '<a href="' + esc(DATA.meta.reference) + '" target="_blank" rel="noopener noreferrer">框架参考：Chaihuo 2026 ↗</a>' +
                  '<a href="' + url("README.md") + '">README / 使用说明</a>' +
                  '<a href="' + url("docs/01-usage-guide.md") + '">使用规范全文</a>' +
                "</div>" +
              "</div>" +
            "</div>" +
            '<div class="footer-bottom">' +
              "<p>© " + year + " " + esc(DATA.meta.courseName) + " · " + esc(DATA.meta.cohort) + "</p>" +
              "<p>静态模板 · 无第三方追踪 · 可离线打开</p>" +
            "</div>" +
          "</div>" +
        "</footer>";
      footerMount.replaceWith(document.createRange().createContextualFragment(markup));
    }
  }

  function initMenu() {
    const toggle = document.querySelector(".menu-toggle");
    if (!toggle) return;
    const nav = document.getElementById("mainNav");

    function setOpen(open) {
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
      if (open && nav) {
        const first = nav.querySelector("a");
        if (first) first.focus();
      }
    }

    toggle.addEventListener("click", function () {
      setOpen(!document.body.classList.contains("menu-open"));
    });
    if (nav) {
      nav.addEventListener("click", function (event) {
        if (event.target.closest("a")) setOpen(false);
      });
    }
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 980 && document.body.classList.contains("menu-open")) setOpen(false);
    });
  }

  function initReveal() {
    const nodes = document.querySelectorAll(".reveal:not([data-reveal-bound])");
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.remove("is-pending", "is-visible"); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const target = entry.target;
          target.classList.add("is-visible");
          observer.unobserve(target);
          window.setTimeout(function () {
            target.classList.remove("is-pending", "is-visible");
          }, 700);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });
    nodes.forEach(function (node) {
      node.setAttribute("data-reveal-bound", "true");
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        node.classList.remove("is-pending", "is-visible");
      } else {
        node.classList.add("is-pending");
        observer.observe(node);
      }
    });
  }

  function showToast(message) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  function studentCard(student) {
    return (
      '<a class="student-card accent-' + esc(student.accent) + ' reveal" href="' + url("students/" + student.slug + ".html") + '">' +
        '<div class="student-card-top">' +
          '<div class="student-card-id">' +
            '<span class="avatar" aria-hidden="true">' + esc(student.initials) + "</span>" +
            '<div><h3 class="student-name">' + esc(student.name) + '</h3><p class="student-role">' + esc(student.role) + "</p></div>" +
          "</div>" +
          '<span class="student-week">' + esc(student.week) + "</span>" +
        "</div>" +
        '<p class="student-tagline">“' + esc(student.tagline) + '”</p>' +
        '<div class="student-meta"><span>' + esc(student.track) + "方向</span><span>" + Number(student.progress) + "%</span></div>" +
        '<div class="progress-track" role="progressbar" aria-label="' + esc(student.name) + '课程进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + Number(student.progress) + '"><span class="progress-fill" style="width:' + Number(student.progress) + '%"></span></div>' +
        '<div class="student-card-foot"><span>' + esc(student.status) + ' · ' + esc((student.skills || []).slice(0, 2).join(" / ")) + '</span><span class="arrow" aria-hidden="true">↗</span></div>' +
      "</a>"
    );
  }

  function addStudentCard() {
    return (
      '<a class="add-student-card reveal" href="' + url("templates/student-portfolio.html") + '">' +
        '<span class="plus" aria-hidden="true">+</span>' +
        "<h3>下一位，会是你吗？</h3>" +
        "<p>复制学员主页模板，换成你的方向、作品与第一周记录，然后提交一个 Pull Request。</p>" +
        '<span class="text-link">打开学员主页模板 ' + iconArrow() + "</span>" +
      "</a>"
    );
  }

  function phaseCard(phase) {
    return (
      '<a class="phase-card reveal" href="' + url("project.html#phase-" + phase.id) + '">' +
        '<div class="phase-top"><span class="phase-no">PHASE ' + esc(phase.no) + '</span><span class="phase-kicker">' + esc(phase.kicker) + '</span></div>' +
        '<span class="phase-weeks">' + esc(phase.weeks) + "</span>" +
        '<h3 class="phase-title">' + esc(phase.title) + "</h3>" +
        '<p class="phase-summary">' + esc(phase.summary) + "</p>" +
        '<div class="phase-output">' + (phase.outputs || []).slice(0, 2).map(function (item) { return "<span>" + esc(item) + "</span>"; }).join("") + "</div>" +
      "</a>"
    );
  }

  function recordCard(record) {
    return (
      '<a class="record-card reveal" href="' + url("records/" + record.slug + ".html") + '">' +
        '<span class="record-week">' + esc(record.week) + " / LOG</span>" +
        '<div class="record-body">' +
          "<h3>" + esc(record.title) + "</h3>" +
          "<p>" + esc(record.excerpt) + "</p>" +
          '<div class="record-meta"><span>' + esc(record.date) + "</span><span>" + esc(record.author) + "</span>" +
            '<span class="tag-row">' + (record.tags || []).map(function (tag) { return '<span class="tag">' + esc(tag) + "</span>"; }).join("") + "</span>" +
          "</div>" +
        "</div>" +
        '<span class="record-arrow" aria-hidden="true">→</span>' +
      "</a>"
    );
  }

  function topicGroupMarkup(group, compact) {
    if (compact) {
      return (
        '<a class="topic-group compact group-' + esc(group.id) + ' reveal" href="' + url("program.html#group-" + group.id) + '">' +
          '<div class="topic-group-head">' +
            '<span class="topic-group-no">' + esc(group.no) + "</span>" +
            '<div><p class="topic-group-kicker">' + esc(group.kicker) + '</p><h3 class="topic-group-title">' + esc(group.title) + "</h3></div>" +
            '<span class="topic-count">' + (group.topics || []).length + " 项</span>" +
          "</div>" +
          '<p class="topic-group-desc">' + esc(group.desc) + "</p>" +
          '<div class="topic-tags">' + (group.topics || []).map(function (topic) { return "<span>" + esc(topic.name) + "</span>"; }).join("") + "</div>" +
        "</a>"
      );
    }
    return (
      '<article class="topic-group group-' + esc(group.id) + ' reveal" id="group-' + esc(group.id) + '">' +
        '<div class="topic-group-head">' +
          '<span class="topic-group-no">' + esc(group.no) + "</span>" +
          '<div><p class="topic-group-kicker">' + esc(group.kicker) + '</p><h3 class="topic-group-title">' + esc(group.title) + "</h3></div>" +
          '<span class="topic-count">' + (group.topics || []).length + " 项主题</span>" +
        "</div>" +
        '<p class="topic-group-desc">' + esc(group.desc) + "</p>" +
        '<div class="topic-list">' +
          (group.topics || []).map(function (topic, index) {
            return (
              '<div class="topic-row">' +
                '<span class="topic-num">' + String(index + 1).padStart(2, "0") + "</span>" +
                '<div class="topic-copy"><h4>' + esc(topic.name) + "</h4><p>" + esc(topic.desc) + "</p></div>" +
                '<span class="topic-weeks">' + esc(topic.weeks) + "</span>" +
              "</div>"
            );
          }).join("") +
        "</div>" +
      "</article>"
    );
  }

  function posterCard(poster) {
    const src = url("assets/img/posters/" + poster.file);
    return (
      '<a class="poster-card reveal" href="' + src + '" target="_blank" rel="noopener" data-lightbox data-full="' + src + '" data-title="' + esc(poster.title) + '" data-caption="' + esc(poster.caption + " " + poster.takeaway) + '" data-alt="' + esc(poster.alt) + '">' +
        '<span class="poster-frame"><img src="' + src + '" width="1086" height="1448" loading="lazy" alt="' + esc(poster.alt) + '"></span>' +
        '<span class="poster-caption"><span class="poster-no">' + esc(poster.no) + "</span><span>" + esc(poster.title) + '</span><span class="poster-open" aria-hidden="true">↗</span></span>' +
      "</a>"
    );
  }

  function renderHome() {
    const statsEl = document.getElementById("home-stats");
    if (statsEl) {
      statsEl.innerHTML = (DATA.stats || []).map(function (stat) {
        return (
          '<div class="stat"><div><div class="stat-copy"><span class="stat-number">' + esc(stat.value) + '</span><span class="stat-unit">' + esc(stat.unit) + "</span></div>" +
          '<span class="stat-label">' + esc(stat.label) + "</span></div></div>"
        );
      }).join("");
    }
    const phasesEl = document.getElementById("home-phases");
    if (phasesEl) phasesEl.innerHTML = (DATA.phases || []).map(phaseCard).join("");

    const topicsEl = document.getElementById("home-topic-groups");
    if (topicsEl) topicsEl.innerHTML = (DATA.topicGroups || []).map(function (group) { return topicGroupMarkup(group, true); }).join("");

    const mustdoEl = document.getElementById("home-mustdo");
    if (mustdoEl) {
      mustdoEl.innerHTML = (DATA.deliverables || []).map(function (item) {
        return (
          '<a class="mustdo-item reveal" href="' + url("requirements.html#" + item.id) + '">' +
            '<div class="mustdo-item-top"><span class="mustdo-item-id">' + esc(item.id) + '</span><span class="mustdo-item-due">' + esc(item.due) + "</span></div>" +
            "<h3>" + esc(item.title) + "</h3>" +
            "<p>" + esc(item.summary) + "</p>" +
          "</a>"
        );
      }).join("");
    }

    const studentsEl = document.getElementById("home-students");
    if (studentsEl) {
      const featured = (DATA.students || []).filter(function (item) { return item.featured; }).slice(0, 2);
      studentsEl.innerHTML = featured.map(studentCard).join("") + addStudentCard();
    }

    const recordsEl = document.getElementById("home-records");
    if (recordsEl) recordsEl.innerHTML = (DATA.records || []).slice(0, 3).map(recordCard).join("");
  }

  function renderStudentsPage() {
    const grid = document.getElementById("students-grid");
    if (!grid) return;
    const chips = document.getElementById("student-filters");
    const search = document.getElementById("studentSearch");
    const count = document.getElementById("student-count");
    const empty = document.getElementById("students-empty");
    const students = DATA.students || [];
    const tracks = ["全部"].concat(Array.from(new Set(students.map(function (student) { return student.track; }))));
    let activeTrack = "全部";

    if (chips) {
      chips.innerHTML = tracks.map(function (track, index) {
        return '<button class="filter-chip' + (index === 0 ? " is-active" : "") + '" type="button" data-track="' + esc(track) + '" aria-pressed="' + (index === 0 ? "true" : "false") + '">' + esc(track) + "</button>";
      }).join("");
    }

    function update() {
      const query = search ? search.value.trim().toLowerCase() : "";
      const filtered = students.filter(function (student) {
        const matchesTrack = activeTrack === "全部" || student.track === activeTrack;
        const haystack = [student.name, student.role, student.track, student.tagline, student.status].concat(student.skills || []).join(" ").toLowerCase();
        return matchesTrack && (!query || haystack.indexOf(query) !== -1);
      });
      grid.innerHTML = filtered.map(studentCard).join("") + addStudentCard();
      if (count) count.textContent = "显示 " + filtered.length + " / " + students.length + " 位学员";
      if (empty) empty.hidden = filtered.length !== 0;
      initReveal();
    }

    if (chips) {
      chips.addEventListener("click", function (event) {
        const button = event.target.closest("[data-track]");
        if (!button) return;
        activeTrack = button.dataset.track;
        chips.querySelectorAll(".filter-chip").forEach(function (chip) {
          const pressed = chip === button;
          chip.classList.toggle("is-active", pressed);
          chip.setAttribute("aria-pressed", String(pressed));
        });
        update();
      });
    }
    if (search) search.addEventListener("input", update);
    update();
  }

  function renderRecordsPage() {
    const container = document.getElementById("records-list");
    if (!container) return;
    container.innerHTML = (DATA.records || []).map(recordCard).join("");
  }

  function renderProjectPage() {
    const phasesEl = document.getElementById("project-phases");
    if (phasesEl) {
      phasesEl.innerHTML = (DATA.phases || []).map(function (phase) {
        return (
          '<article class="phase-detail reveal" id="phase-' + esc(phase.id) + '">' +
            '<div class="phase-detail-head">' +
              '<div class="phase-detail-no" aria-hidden="true">' + esc(phase.no) + "</div>" +
              "<div>" +
                '<p class="phase-detail-kicker">' + esc(phase.kicker) + "</p>" +
                '<h3 class="phase-detail-title">' + esc(phase.title) + "</h3>" +
              "</div>" +
              '<span class="phase-detail-weeks">' + esc(phase.weeks) + "</span>" +
            "</div>" +
            '<p class="phase-detail-summary">' + esc(phase.summary) + "</p>" +
            '<div class="phase-detail-body">' +
              '<div class="phase-detail-col"><h4>这一阶段学什么</h4><ul>' + (phase.learn || []).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul></div>" +
              '<div class="phase-detail-col"><h4>必须留下的东西</h4><ul>' + (phase.outputs || []).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul></div>" +
              '<div class="phase-detail-col phase-criteria"><span class="gate-label"><span>' + esc(phase.gate) + "</span>" + esc(phase.gateName) + "</span>" +
                "<ul>" + (phase.gateCriteria || []).map(function (item) { return "<li>" + esc(item) + "</li>"; }).join("") + "</ul></div>" +
            "</div>" +
          "</article>"
        );
      }).join("");
    }
    const modulesEl = document.getElementById("project-modules");
    if (modulesEl) {
      modulesEl.innerHTML = (DATA.modules || []).map(function (module) {
        return (
          "<tr>" +
            '<td class="cell-week">' + esc(module.week) + "</td>" +
            '<td><strong>' + esc(module.code) + " · " + esc(module.title) + "</strong></td>" +
            "<td>" + esc(module.focus) + "</td>" +
            "<td>" + esc(module.output) + "</td>" +
            '<td class="cell-muted">' + esc(module.deliverable) + "</td>" +
          "</tr>"
        );
      }).join("");
    }
  }

  function renderProgramPage() {
    const program = DATA.program;
    if (!program) return;

    const groupsEl = document.getElementById("program-topic-groups");
    if (groupsEl) groupsEl.innerHTML = (DATA.topicGroups || []).map(function (group) { return topicGroupMarkup(group, false); }).join("");

    const formatEl = document.getElementById("program-format");
    if (formatEl) {
      formatEl.innerHTML = (program.format || []).map(function (item) {
        return '<article class="step-card reveal"><span class="step-number">' + esc(item.no) + "</span><h3>" + esc(item.title) + "</h3><p>" + esc(item.desc) + "</p></article>";
      }).join("");
    }

    const processEl = document.getElementById("program-process");
    if (processEl) {
      processEl.innerHTML = (program.process || []).map(function (item) {
        return '<article class="rhythm-step reveal"><span class="step-label">' + esc(item.no) + ' / STEP</span><h3>' + esc(item.title) + "</h3><p>" + esc(item.desc) + "</p></article>";
      }).join("");
    }

    const faqEl = document.getElementById("program-faq");
    if (faqEl) {
      faqEl.innerHTML = (program.faq || []).map(function (item) {
        return '<details class="faq-item reveal"><summary><span>' + esc(item.q) + '</span><span class="faq-plus" aria-hidden="true">+</span></summary><div class="faq-answer"><p>' + esc(item.a) + "</p></div></details>";
      }).join("");
    }

    const postersEl = document.getElementById("program-posters");
    if (postersEl) postersEl.innerHTML = (program.posters || []).map(posterCard).join("");

    const includesEl = document.getElementById("program-fee-includes");
    if (includesEl) {
      includesEl.innerHTML = ((program.fee && program.fee.includes) || []).map(function (line) { return "<li>" + esc(line) + "</li>"; }).join("");
    }
    const stepsEl = document.getElementById("program-fee-steps");
    if (stepsEl) {
      stepsEl.innerHTML = ((program.fee && program.fee.steps) || []).map(function (step, index) {
        return '<span class="fee-step"><small>0' + (index + 1) + "</small>" + esc(step) + "</span>";
      }).join('<span class="arrow" aria-hidden="true">→</span>');
    }

    document.querySelectorAll("[data-program-fee]").forEach(function (node) {
      node.textContent = (program.fee && program.fee.price) || "";
    });
    document.querySelectorAll("[data-program-fee-label]").forEach(function (node) {
      node.textContent = (program.fee && program.fee.label) || "";
    });
    document.querySelectorAll("[data-program-fee-note]").forEach(function (node) {
      node.textContent = (program.fee && program.fee.note) || "";
    });
  }

  function initPosterDialog() {
    const dialog = document.getElementById("posterDialog");
    if (!dialog) return;
    const image = document.getElementById("posterDialogImage");
    const title = document.getElementById("posterDialogTitle");
    const caption = document.getElementById("posterDialogCaption");
    const full = document.getElementById("posterDialogFull");
    const closeButtons = dialog.querySelectorAll("[data-dialog-close]");

    document.addEventListener("click", function (event) {
      const trigger = event.target.closest("[data-lightbox]");
      if (!trigger) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (typeof dialog.showModal !== "function") return;
      event.preventDefault();
      const src = trigger.dataset.full || trigger.getAttribute("href");
      image.src = src;
      image.alt = trigger.dataset.alt || "";
      title.textContent = trigger.dataset.title || "";
      caption.textContent = trigger.dataset.caption || "";
      full.href = src;
      dialog.showModal();
      document.body.classList.add("dialog-open");
    });

    closeButtons.forEach(function (button) {
      button.addEventListener("click", function () { dialog.close(); });
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      document.body.classList.remove("dialog-open");
    });
  }

  function initChecklist() {
    const list = document.getElementById("deliverables-list");
    if (!list) return;
    const STORAGE_KEY = "fabmaker-checklist-v1";
    let saved = {};
    try {
      saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}") || {};
    } catch (error) {
      saved = {};
    }

    list.innerHTML = (DATA.deliverables || []).map(function (item) {
      return (
        '<article class="deliverable reveal" id="' + esc(item.id) + '">' +
          '<div class="deliverable-head">' +
            '<div class="deliverable-id" aria-hidden="true">' + esc(item.id) + "</div>" +
            '<div><h3 class="deliverable-title">' + esc(item.title) + '</h3><span class="deliverable-due">截止节点：' + esc(item.due) + "</span></div>" +
            '<label class="deliverable-check"><input type="checkbox" data-check="' + esc(item.id) + '"' + (saved[item.id] ? " checked" : "") + "> 完成自检</label>" +
          "</div>" +
          '<div class="deliverable-body">' +
            '<div><p class="deliverable-summary">' + esc(item.summary) + '</p><ul class="deliverable-must">' + (item.must || []).map(function (line) { return "<li>" + esc(line) + "</li>"; }).join("") + "</ul></div>" +
            '<div class="deliverable-evidence"><span>提交证据</span><p>' + esc(item.evidence) + "</p></div>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    const rubricEl = document.getElementById("rubric-body");
    if (rubricEl) {
      rubricEl.innerHTML = (DATA.rubric || []).map(function (row) {
        return "<tr><td><strong>" + esc(row.dimension) + "</strong></td><td>" + esc(row.weight) + "</td><td>" + esc(row.pass) + "</td><td>" + esc(row.excellent) + "</td></tr>";
      }).join("");
    }

    function updateProgress() {
      const boxes = Array.from(list.querySelectorAll("[data-check]"));
      const done = boxes.filter(function (box) { return box.checked; }).length;
      boxes.forEach(function (box) {
        const card = box.closest(".deliverable");
        if (card) card.classList.toggle("is-checked", box.checked);
      });
      const labels = document.querySelectorAll("[data-check-progress]");
      labels.forEach(function (label) { label.textContent = done + " / " + boxes.length; });
      try {
        const value = {};
        boxes.forEach(function (box) { value[box.dataset.check] = box.checked; });
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
      } catch (error) { /* private mode / file protocol can block storage */ }
      if (done === boxes.length && boxes.length > 0) {
        showToast("全部 " + boxes.length + " 项自检已勾选。下一步：把证据链接真正放到页面里。");
      }
    }

    list.addEventListener("change", function (event) {
      if (event.target.matches("[data-check]")) updateProgress();
    });

    const reset = document.getElementById("reset-checks");
    if (reset) {
      reset.addEventListener("click", function () {
        if (!window.confirm("仅重置当前浏览器中的自检勾选，不会删除任何提交内容。继续吗？")) return;
        list.querySelectorAll("[data-check]").forEach(function (box) { box.checked = false; });
        updateProgress();
        showToast("自检勾选已重置。");
      });
    }
    updateProgress();
  }

  function init() {
    mountChrome();
    initMenu();
    renderHome();
    renderProgramPage();
    renderProjectPage();
    renderStudentsPage();
    renderRecordsPage();
    initChecklist();
    initPosterDialog();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
