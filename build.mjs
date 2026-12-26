import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { academicCategories, categorySummaries, projects } from './src/data/projects.mjs';
import { courseworkProjects } from './src/data/coursework.mjs';
import { timelineCategories, timelineEvents, directionPillars } from './src/data/timeline.mjs';
import { academicOverview, semesters, honors, certificates } from './src/data/academics.mjs';
import { caseProfiles, researchMethods, specialCaseModules } from './src/data/special-cases.mjs';
import {
  campusKpis,
  roleJourney,
  campusCategories as campusFilterTabs,
  campusActivities,
  campusGallery,
  pressCategories,
  pressMentions,
} from './src/data/campus.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = join(root, 'dist');
mkdirSync(join(outDir, 'cases'), { recursive: true });

const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[c]);

const routes = [
  ['home', 'index.html', '首页'],
  ['projects', 'projects.html', '科研与竞赛'],
  ['experience', 'experience.html', '实习与调研'],
  ['campus', 'campus.html', '学生工作'],
  ['education', 'education.html', '学业与荣誉'],
  ['timeline', 'timeline.html', '成长脉络'],
];

const svgIcons = {
  theme: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  cap: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 10l10-5 10 5-10 5-10-5z"/><path d="M6 12v5c0 1.6 2.7 3 6 3s6-1.4 6-3v-5"/></svg>`,
  back: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" width="16" height="16"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>`,
};

const academicProjects = projects.filter((p) => academicCategories.includes(p.category));
const internships = projects.filter((p) => p.category === '行业与实习');
const fieldwork = projects.filter((p) => p.category === '实地调研');
const campusProjects = projects.filter((p) => p.category === '校园与志愿');

function renderLayout({ title, description, active, body, prefix = '', scripts = [] }) {
  const navLinks = routes
    .map(([key, href, label]) => {
      const current = key === active ? ' aria-current="page"' : '';
      return `<a href="${prefix}${href}"${current}>${esc(label)}</a>`;
    })
    .join('');

  const scriptTags = scripts
    .map((s) => `<script src="${prefix}${s}" defer></script>`)
    .join('\n  ');

  return `<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#f7f8fa">
  <title>${esc(title)}</title>
  <link rel="stylesheet" href="${prefix}styles.css">
  <script src="${prefix}app.js"></script>
  ${scriptTags}
</head>
<body id="top">
  <a class="skip" href="#main">跳转到正文</a>
  <header class="site-header">
    <div class="shell header-inner">
      <a class="brand" href="${prefix}index.html">
        <strong>任夏君</strong>
        <span>Ricky Ren</span>
      </a>
      <div class="header-right">
        <nav class="primary-nav" aria-label="主导航">${navLinks}</nav>
        <button type="button" class="icon-btn" id="theme-switch" aria-label="切换深色外观">
          ${svgIcons.theme}
          <span class="theme-label">深色</span>
        </button>
        <button type="button" class="icon-btn menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-drawer" aria-label="展开导航菜单">
          ${svgIcons.menu}
        </button>
      </div>
    </div>
    <div class="mobile-drawer" id="mobile-drawer" hidden>
      <nav aria-label="移动端主导航">${navLinks}</nav>
    </div>
  </header>

  <main id="main">
    ${body}
  </main>

  <footer class="site-footer">
    <div class="shell footer-inner">
      <div class="footer-brand">
        <strong>任夏君 · Ricky Ren</strong>
        <p>南京大学数字经济与管理学院 · 2024 级本科生 · 计量实证、产业研究、一线调研与公共服务</p>
      </div>
      <div class="footer-links">
        <a href="${prefix}projects.html">科研与竞赛（${academicProjects.length}）</a>
        <a href="${prefix}experience.html">实习与调研（${internships.length + fieldwork.length}）</a>
        <a href="${prefix}campus.html">学生工作与报道</a>
        <a href="${prefix}education.html">成绩与荣誉</a>
        <a href="${prefix}timeline.html">成长脉络</a>
        <a href="${prefix}coursework.html">课程习作归档</a>
        <a href="https://github.com/WU-rxj" target="_blank" rel="noopener noreferrer">GitHub 代码库 ↗</a>
        <a href="#top">回到顶部</a>
      </div>
    </div>
  </footer>
</body>
</html>
`;
}

function writeHtml(relPath, options) {
  writeFileSync(join(outDir, relPath), renderLayout(options), 'utf8');
}

const renderExpRows = (list) =>
  list
    .map(
      (item) => `
    <article class="exp-row">
      <p class="exp-period">${esc(item.period)}</p>
      <div class="exp-main">
        <h3><a href="cases/${item.id}.html">${esc(item.title)}</a></h3>
        <p class="exp-role">${esc(item.role)} · ${esc(item.result)}</p>
        <p class="exp-desc">${esc(item.description)}</p>
        <div class="tag-row" style="margin-top: 0.7rem;">
          ${(item.tags || []).map((t) => `<span>${esc(t)}</span>`).join('')}
        </div>
      </div>
      <a class="text-link" href="cases/${item.id}.html" aria-label="查看${esc(item.title)}详细复盘">进入专题页</a>
    </article>`
    )
    .join('');

// ==========================================================================
// 1. HOME PAGE (index.html)
// ==========================================================================
const featuredList = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.featuredRank - b.featuredRank);
const leadProject = featuredList[0];
const subFeatured = featuredList.slice(1);
const personalPressCount = pressMentions.filter((m) => m.group === '个人实名报道与署名').length;

const homeMilestones = [
  {
    date: '2024.08 — 2025.06',
    title: '鼓楼起步：夯实数理底座',
    body: '微积分 I 99、线性代数 97、微观经济学 100；获“歆·恺杯”二等奖与国家奖学金，任无锡招协理事长统筹 6 校宣讲与 3,000+ 访问语雀经验库。',
  },
  {
    date: '2025.07 — 2025.12',
    title: '走向田野：科研、竞赛与帮扶并行',
    body: '带队走访江苏五城获 6 家媒体报道与校社会实践优秀个人；获全国数学竞赛一等奖、全国数模省一、调研大赛二/三等奖；发起“乘风破浪”学业帮扶并创立“心迹留声”。',
  },
  {
    date: '2026.01 — 2026.09',
    title: '跨界实务：政务、创投到卖方行研',
    body: '依次完成无锡市数据局、锡创投先进制造与中泰证券电子组实习；美赛获 H 奖，大创论文分获《经济评论》录用及香樟 Seminar 入选；带队获“十佳基层学生会”并当选执行主席。',
  },
  {
    date: '2026.10 — 2026.12',
    title: '独立深耕：论文复现、中金与八院统筹',
    body: '获评郑钢人文社科奖学金、带队斩获第二届调研大赛特等奖并获官微首篇专访；完成监管沙盒论文复现包并申报国家级大创，加入中金汽车组，统筹校级双立项与八院迎新晚会。',
  },
];

const homeBody = `
  <section class="hero-section" aria-labelledby="hero-name">
    <div class="shell">
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="hero-affil">${svgIcons.cap}<span>南京大学数字经济与管理学院 · 数字经济本科（2024 级）</span></p>
          <h1 id="hero-name" class="hero-title">任夏君<span>Ricky Ren</span></h1>
          <p class="hero-statement">关注金融监管、人工智能突破式创新与制造业数字化转型，在计量模型、财务底稿与制造车间之间验证问题。</p>
          <p class="hero-lead">连续四学期学位学分绩与综合测评稳居专业第一（4.69 / 5.00），获本科生国家奖学金与郑钢人文社科奖学金；先后在无锡市数据局、锡创投、中泰证券电子组与中金公司汽车组实习，并担任学院学生会执行主席、校常代会常任代表与健雄书院朋辈导师。这里按专题整理了我的核心科研、行研实践、田野调研、校园服务与公开报道记录。</p>
          <div class="actions">
            <a class="btn" href="#featured-works">浏览代表作品</a>
            <a class="btn btn-outline" href="campus.html">学生工作与媒体报道</a>
            <a class="text-link" href="education.html">查阅成绩单与获奖证书</a>
          </div>
        </div>
        <figure class="hero-portrait">
          <div class="portrait-frame">
            <img src="media/portrait.webp" width="800" height="1120" alt="任夏君个人正式肖像" fetchpriority="high">
          </div>
          <figcaption>
            <strong>任夏君 · 中共预备党员</strong>
            <span>南京大学苏州校区</span>
          </figcaption>
        </figure>
      </div>

      <div class="anchor-strip" role="region" aria-label="核心学业与实践数据">
        <div class="anchor-item">
          <strong>4.69 <small>/ 5.00</small></strong>
          <span>学位学分绩连续四学期排名 1 / 72，获国家奖学金与郑钢奖学金</span>
        </div>
        <div class="anchor-item">
          <strong>3 项科研</strong>
          <span>含《经济评论》录用、香樟 Seminar 入选及监管沙盒独立工作论文</span>
        </div>
        <div class="anchor-item">
          <strong>4 段实习</strong>
          <span>中金汽车、中泰电子、锡创投先进制造与无锡市数据局跨界实务</span>
        </div>
        <div class="anchor-item">
          <strong>十佳学生会</strong>
          <span>执行主席 · 3 项校级实事立项 · 306+ 志愿小时 · ${personalPressCount} 篇实名官媒报道</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="featured-works" aria-labelledby="featured-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="featured-title">代表性研究与项目</h2>
          <p>精选四项最具代表性的成果：独立监管沙盒实证论文、带队获特等奖的苏南制造业田野比较、2026 美赛动态赛制建模，以及获《经济评论》录用的 AI 产业政策大创研究。</p>
        </div>
        <a class="text-link" href="projects.html">浏览科研与竞赛专页（${academicProjects.length} 项）</a>
      </div>

      <a class="featured-lead" href="cases/${leadProject.id}.html">
        <div class="featured-lead-media">
          <img src="media/${esc(leadProject.image[0])}" width="${leadProject.image[2]}" height="${leadProject.image[3]}" alt="${esc(leadProject.image[1])}" decoding="async">
        </div>
        <div class="featured-lead-copy">
          <div class="meta-line">
            <span class="badge">${esc(leadProject.category)}</span>
            <span class="mono">${esc(leadProject.period)}</span>
          </div>
          <h3>${esc(leadProject.title)}</h3>
          <p>${esc(leadProject.description)}</p>
          <div class="tag-row">
            ${leadProject.tags.map((t) => `<span>${esc(t)}</span>`).join('')}
          </div>
          <span class="card-cta">阅读完整研究设计、实证结果与复现框架</span>
        </div>
      </a>

      <div class="featured-grid">
        ${subFeatured
          .map((p) => {
            const isChart = p.imageMode === 'chart';
            const badgeClass =
              p.category === '实地调研'
                ? 'badge badge-warm'
                : p.category === '竞赛与建模'
                  ? 'badge badge-signal'
                  : 'badge';
            const mediaHtml = p.image
              ? `<div class="work-card-media${isChart ? ' is-chart' : ''}">
                  <img src="media/${esc(p.image[0])}" width="${p.image[2]}" height="${p.image[3]}" alt="${esc(p.image[1])}" decoding="async">
                </div>`
              : `<div class="work-card-media">
                  <div class="work-card-stat">
                    <span>${esc(p.statVisual.eyebrow)}</span>
                    <strong>${esc(p.statVisual.figure)}</strong>
                    <p>${esc(p.statVisual.detail)}</p>
                  </div>
                </div>`;
            return `
            <a class="work-card" href="cases/${p.id}.html">
              ${mediaHtml}
              <div class="work-card-body">
                <div class="meta-line">
                  <span class="${badgeClass}">${esc(p.category)}</span>
                  <span>${esc(p.result)}</span>
                </div>
                <h3>${esc(p.title)}</h3>
                <p>${esc(p.description)}</p>
                <span class="card-cta">查看案例详情</span>
              </div>
            </a>`;
          })
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section-band" aria-labelledby="pillars-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="pillars-title">四个核心实践维度</h2>
          <p>围绕“实证科研—行业研究—田野调研—校园服务”四条主线持续推进，让理论训练、产业判断与公共服务彼此校验。</p>
        </div>
      </div>
      <div class="pillar-grid">
        <article class="pillar-cell">
          <div class="pillar-head">
            <h3>实证科研与学科竞赛</h3>
            <span class="pillar-stat">3 项科研 · 5 项竞赛</span>
          </div>
          <p>围绕金融科技监管沙盒、AI 产业政策与专利交易网络开展计量实证研究（《经济评论》录用、香樟 Seminar 入选），并在全国大学生数学竞赛一等奖、高教社杯省一与美赛 H 奖中锤炼定量功底。</p>
          <a class="text-link" href="projects.html">进入科研与竞赛专页</a>
        </article>
        <article class="pillar-cell">
          <div class="pillar-head">
            <h3>跨市场行研与政务实务</h3>
            <span class="pillar-stat">4 段机构实习</span>
          </div>
          <p>从无锡市数据局的年度要点起草，到锡创投的算力行研与 6 项硬科技尽调，再到中泰电子存储组与中金汽车组的高频数据维护和中美智驾投融资研究，逐步打通政策、一级买方与二级卖方视角。</p>
          <a class="text-link" href="experience.html#internships">了解四段实习具体分工</a>
        </article>
        <article class="pillar-cell">
          <div class="pillar-head">
            <h3>制造业田野调研</h3>
            <span class="pillar-stat">5 城走访 · 特/二/三等奖</span>
          </div>
          <p>两年间带队及参与走访苏州、无锡、常州、淮安、盐城数十家制造与半导体企业，从集成电路四维 20 项评测表到苏南四类转型模式比较，坚持区分实测数据与规划口径，获官微特等奖专访与 6 家校外媒体报道。</p>
          <a class="text-link" href="experience.html#fieldwork">查阅四项实地调研案例</a>
        </article>
        <article class="pillar-cell">
          <div class="pillar-head">
            <h3>学生工作、公共服务与公开亮相</h3>
            <span class="pillar-stat">25 项台账 · 22 篇报道</span>
          </div>
          <p>任学院学生会执行主席、校常代会常任代表、健雄书院朋辈导师与无锡招协理事长，主导“乘风破浪”校级重点帮扶、学代会公共设施提案、团学研活动日历与八院联合迎新晚会，累计服务 306+ 志愿小时。</p>
          <a class="text-link" href="campus.html">进入学生工作与媒体报道专页</a>
        </article>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="home-intern-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="home-intern-title">实习经历一览</h2>
          <p>2026 年全年横跨公共部门、一级市场创投与头部券商研究部，围绕汽车、半导体存储、算力基础设施与数据要素持续深耕。</p>
        </div>
        <a class="text-link" href="experience.html">进入实习与调研专页</a>
      </div>
      <div class="exp-list">
        ${internships
          .map(
            (item) => `
          <article class="exp-row">
            <p class="exp-period">${esc(item.period)}</p>
            <div class="exp-main">
              <h3><a href="cases/${item.id}.html">${esc(item.title)}</a></h3>
              <p class="exp-role">${esc(item.role)}</p>
              <p class="exp-desc">${esc(item.description)}</p>
            </div>
            <a class="text-link" href="cases/${item.id}.html" aria-label="查看${esc(item.title)}工作详情">查看详情</a>
          </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section-band" aria-labelledby="moments-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="moments-title">讲台、赛场与志愿一线</h2>
          <p>数据与文本之外，这些真实照片记录了我站上讲台讲解微积分、在调研决赛场展示数据、主持无锡新生见面会以及走进敬老院开展重阳助老的现场片段（点击可查看大图）。</p>
        </div>
        <a class="text-link" href="campus.html#press">查看完整活动图集与 ${pressMentions.length} 篇媒体报道</a>
      </div>
      <div class="moments-grid-4">
        <figure class="media-figure">
          <button type="button" class="lightbox-trigger" data-src="media/lecture.webp" data-caption="在南京大学“乘风破浪”朋辈帮扶公开课上为同学讲解多元微积分推导">
            <img src="media/lecture.webp" width="1500" height="1125" alt="任夏君在南京大学讲台黑板前开展朋辈学业帮扶公开课" decoding="async">
          </button>
          <figcaption>
            <strong>「乘风破浪」朋辈帮扶公开课</strong>
            面向基础数理课程痛点主讲专题复习，项目获校级“我为同学做实事”唯一重点立项。
          </figcaption>
        </figure>
        <figure class="media-figure">
          <button type="button" class="lightbox-trigger" data-src="media/presentation.webp" data-caption="在南京大学数智经济实践调研大赛决赛现场进行数据汇报">
            <img src="media/presentation.webp" width="1500" height="1125" alt="任夏君在数智经济实践调研大赛现场讲解调研报告图表" decoding="async">
          </button>
          <figcaption>
            <strong>数智经济实践调研大赛答辩现场</strong>
            汇报苏南制造业智能化转型一线访谈与定量分析，先后获首届二等奖与第二届特等奖。
          </figcaption>
        </figure>
        <figure class="media-figure">
          <button type="button" class="lightbox-trigger" data-src="media/campus-wuxi-host.webp" data-caption="作为无锡地区招生宣传理事长在鼓楼校区主持南京大学无锡籍新生见面会">
            <img src="media/campus-wuxi-host.webp" width="1440" height="961" alt="任夏君主持南京大学无锡地区新生见面会" decoding="async">
          </button>
          <figcaption>
            <strong>主持南京大学无锡新生见面会</strong>
            统筹 6 校寒假宣讲、7 校高考驻点与 3,000+ 访问语雀经验库，获评校招协优秀理事长。
          </figcaption>
        </figure>
        <figure class="media-figure">
          <button type="button" class="lightbox-trigger" data-src="media/campus-chongyang.webp" data-caption="连续两年重阳节带队赴苏州高新区阳山敬老院开展智慧助老 AI 反诈宣讲与手作陪伴">
            <img src="media/campus-chongyang.webp" width="1440" height="1080" alt="任夏君与团队在阳山敬老院开展重阳志愿服务" decoding="async">
          </button>
          <figcaption>
            <strong>阳山敬老院重阳“智慧助老·AI 反诈”志愿</strong>
            连续两年带队走进敬老院开展防诈骗小课堂与香囊手作，累计认证志愿时长超 306 小时。
          </figcaption>
        </figure>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="home-timeline-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="home-timeline-title">成长时间轴速览</h2>
          <p>从 2024 年鼓楼校区起步到 2026 年在苏州校区与实务一线同步推进的四个阶段。</p>
        </div>
        <a class="text-link" href="timeline.html">查看完整 ${timelineEvents.length} 个阶段节点</a>
      </div>
      <div class="timeline-preview">
        ${homeMilestones
          .map(
            (m) => `
          <article class="milestone-card">
            <span class="milestone-date">${esc(m.date)}</span>
            <h3>${esc(m.title)}</h3>
            <p>${esc(m.body)}</p>
          </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section-band" aria-labelledby="motto-title">
    <div class="shell motto-band">
      <div>
        <h2 id="motto-title" class="sr-only">个人信念与发展方向</h2>
        <p class="motto-quote">“做难事，必有所得。”</p>
        <p class="motto-sub">这句话出自我的五四申报材料，也是过去两年多最真实的体会。不管是搭建全套跨语言论文复现包、在车间里核对每条数据的统计口径，还是把学院学生会带进“十佳”并在日常内训里坚持“AI 交稿、人签字”，真正让人长出底气的，从来不是轻松拿到的标签，而是把一件具体而有难度的事做扎实。</p>
        <div class="actions" style="margin-top: 1.3rem;">
          <a class="btn" href="timeline.html#direction">查看个人发展方向与方法论</a>
          <a class="btn btn-outline" href="education.html#certificates">查阅成绩单与脱敏证书</a>
        </div>
      </div>
      <aside class="motto-aside">
        <h3>开源代码与资料合规说明</h3>
        <p>数模国赛/美赛全套源码、AI 专利测度工具箱、量化与网络建模脚本及苏南交互式数据看板均已公开托管于 <a class="text-link" style="min-height: auto;" href="https://github.com/WU-rxj" target="_blank" rel="noopener noreferrer">GitHub（@WU-rxj）↗</a>。出于隐私与合规保护，公开页面与代码库均不展示个人手机号、学号、证书编号及商业数据库原始导出文件。</p>
      </aside>
    </div>
  </section>
`;

writeHtml('index.html', {
  title: '任夏君（Ricky Ren）｜南京大学数字经济个人主页',
  description: '南京大学数字经济与管理学院任夏君个人主页：计量实证科研、半导体与汽车行业研究实习、苏南制造业田野调研、学生工作、荣誉证书与官媒报道档案。',
  active: 'home',
  body: homeBody,
});

// ==========================================================================
// 2. RESEARCH & COMPETITIONS PAGE (projects.html) — Academic Core 8 Only
// ==========================================================================
const academicCounts = new Map(
  academicCategories.map((cat) => [cat, academicProjects.filter((p) => p.category === cat).length])
);

const projectsBody = `
  <section class="page-hero" aria-labelledby="projects-heading">
    <div class="shell">
      <h1 id="projects-heading">学术科研与学科竞赛档案</h1>
      <p class="lead">聚焦大学以来完成的 ${academicProjects.length} 项核心学术与竞赛成果：包含独立监管沙盒工作论文、获《经济评论》录用与入选香樟数智经济学 Seminar 的两项省级大创，以及全国数学竞赛、美赛、全国数模、挑战杯与国创赛记录。</p>
      <div class="category-strip is-two" role="region" aria-label="按类别快捷跳转">
        ${academicCategories
          .map(
            (cat) => `
          <a class="category-tile" href="projects.html?category=${encodeURIComponent(cat)}#archive">
            <strong>${esc(cat)}</strong>
            <p>${esc(categorySummaries[cat])}</p>
            <span>${academicCounts.get(cat)} 项核心记录</span>
          </a>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section" id="archive" aria-labelledby="archive-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="archive-title">科研与竞赛索引</h2>
          <p>点击任意条目进入专题页，查看研究设计、实证表格、模型演进、官方证书与复现说明。</p>
        </div>
      </div>

      <form id="project-filters" class="filter-bar" role="search" aria-label="筛选与检索科研与竞赛项目">
        <label class="search-field">
          按关键词检索（支持计量方法、论文主题、赛事名称或奖项）
          <input id="project-query" type="search" placeholder="例如：监管沙盒、经济评论、香樟、美赛、全国数学竞赛、挑战杯">
        </label>
        <div class="pill-group" role="group" aria-label="按主题分类筛选">
          <button type="button" class="pill-btn" data-filter="" aria-pressed="true">全部 <span>${academicProjects.length}</span></button>
          ${academicCategories
            .map(
              (cat) =>
                `<button type="button" class="pill-btn" data-filter="${esc(cat)}" aria-pressed="false">${esc(cat)} <span>${academicCounts.get(cat)}</span></button>`
            )
            .join('')}
        </div>
      </form>

      <p id="project-count" class="result-status" role="status">当前共显示 ${academicProjects.length} 项科研与竞赛经历</p>
      <p id="project-empty" class="empty-state" hidden>未找到匹配的项目记录，可尝试更换关键词或点击“全部”重置筛选。</p>

      <ul class="archive-list" id="project-list">
        ${academicProjects
          .map((p) => {
            const searchBlob = [
              p.title,
              p.subtitle,
              p.description,
              p.role,
              p.result,
              ...(p.tags || []),
              ...p.sections.flat(),
            ]
              .filter(Boolean)
              .join(' ');
            return `
            <li data-project data-category="${esc(p.category)}" data-search="${esc(searchBlob)}">
              <a class="archive-row" href="cases/${p.id}.html">
                <span class="archive-meta">
                  <span class="archive-cat">${esc(p.category)}</span>
                  <span class="archive-period">${esc(p.period)}</span>
                </span>
                <span>
                  <strong class="archive-title">${esc(p.title)}</strong>
                  <span class="archive-desc">${esc(p.description)}</span>
                </span>
                <span class="archive-result">${esc(p.result)}</span>
              </a>
            </li>`;
          })
          .join('')}
      </ul>

      <div class="quiet-note-bar">
        <p>分类导航提示：4 段机构实习与 4 项制造业田野调研已独立编排至「实习与调研」专页；学生工作与 22 篇公开报道位于「学生工作」专页；本科专业课作业与课堂汇报单独归档如下。</p>
        <div class="actions" style="gap: 1rem;">
          <a class="text-link" href="experience.html">实习与调研（${internships.length + fieldwork.length}）</a>
          <a class="text-link" href="campus.html">学生工作与报道</a>
          <a class="text-link" href="coursework.html">课程习作归档（${courseworkProjects.length}）</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-band" id="opensource" aria-labelledby="os-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="os-title">GitHub 开源代码仓库与交互成果</h2>
          <p>所有公开仓库均已清洗本地路径并剔除敏感数据与商业原始库，支持直接查阅源码、图表与论文成品。</p>
        </div>
        <a class="text-link" href="https://github.com/WU-rxj" target="_blank" rel="noopener noreferrer">访问 GitHub 主页（@WU-rxj）↗</a>
      </div>
      <div class="repo-grid">
        <a class="repo-card" href="https://github.com/WU-rxj/mathematical-modeling-portfolio" target="_blank" rel="noopener noreferrer">
          <div class="repo-card-head">
            <span class="badge badge-signal">数模全集</span>
            <span class="mono" style="font-size: 0.78rem; color: var(--muted);">Python · 32 脚本</span>
          </div>
          <h3>mathematical-modeling-portfolio</h3>
          <p>2025 全国数模国赛省一（18 脚本 + 18 图 + 数据）、2026 美赛 C 题 HM（完整 26 页论文与 MCMC/PL 代码）及 2025 美赛 C 题代码。</p>
          <span class="card-cta">打开仓库 ↗</span>
        </a>
        <a class="repo-card" href="https://github.com/WU-rxj/patent-innovation-metrics" target="_blank" rel="noopener noreferrer">
          <div class="repo-card-head">
            <span class="badge">科研测度</span>
            <span class="mono" style="font-size: 0.78rem; color: var(--muted);">Python · 25 脚本</span>
          </div>
          <h3>patent-innovation-metrics</h3>
          <p>《经济评论》录用与香樟 Seminar 论文配套沉淀的 AI/数字专利 CD 颠覆性指数、KI 攻坚指数与 PageRank 影响力测度纯代码工具箱。</p>
          <span class="card-cta">打开仓库 ↗</span>
        </a>
        <a class="repo-card" href="https://github.com/WU-rxj/quant-and-network-finance" target="_blank" rel="noopener noreferrer">
          <div class="repo-card-head">
            <span class="badge">量化计量</span>
            <span class="mono" style="font-size: 0.78rem; color: var(--muted);">Python · 17 脚本</span>
          </div>
          <h3>quant-and-network-finance</h3>
          <p>收录 GARCH–Copula 数字与传统板块相依性全流程管线（含 4 图 16 表），以及基于三类经济关联网络的股票双层排序预测源码。</p>
          <span class="card-cta">打开仓库 ↗</span>
        </a>
        <a class="repo-card" href="https://github.com/WU-rxj/sunan-manufacturing-digital-survey" target="_blank" rel="noopener noreferrer">
          <div class="repo-card-head">
            <span class="badge badge-warm">特等奖调研</span>
            <span class="mono" style="font-size: 0.78rem; color: var(--muted);">HTML · PDF</span>
          </div>
          <h3>sunan-manufacturing-digital-survey</h3>
          <p>第二届调研大赛特等奖成果库：含苏南制造业交互式数据看板（支持<strong style="color: var(--accent);">主站直接在线体验</strong>）、300 DPI 可视化长图、政策与企业建议书。</p>
          <span class="card-cta">打开仓库 ↗</span>
        </a>
        <a class="repo-card" href="https://github.com/WU-rxj/cs-and-econ-foundations" target="_blank" rel="noopener noreferrer">
          <div class="repo-card-head">
            <span class="badge">工程基础</span>
            <span class="mono" style="font-size: 0.78rem; color: var(--muted);">Python · Vue 3</span>
          </div>
          <h3>cs-and-econ-foundations</h3>
          <p>本科计算机与金融基础代码精选：涵盖 UC Berkeley CS61A、DCF 现金流估值 Notebook、Vue 3 + Pinia Todo 应用、Kaggle 与数据分析练习。</p>
          <span class="card-cta">打开仓库 ↗</span>
        </a>
        <a class="repo-card" href="sunan-dashboard.html" target="_blank" rel="noopener noreferrer">
          <div class="repo-card-head">
            <span class="badge badge-warm">在线交互</span>
            <span class="mono" style="font-size: 0.78rem; color: var(--muted);">Live Demo</span>
          </div>
          <h3>苏南制造业交互式数据看板</h3>
          <p>无需安装，直接在浏览器体验 17 企 + 3 机构案例筛选、实测/规划/重构三口径核查，以及四类数字化转型模式自诊断器。</p>
          <span class="card-cta">立即在线体验 ↗</span>
        </a>
      </div>
      <p class="repo-note-bar">说明：独立工作论文《金融科技监管沙盒与企业 AI 突破式创新》的 Stata / Python / R 跨语言审稿复现包现托管于 GitHub 私有仓库，待 2027 国家级大创结项与期刊外审稳定后统一开放访问。</p>
    </div>
  </section>
`;

writeHtml('projects.html', {
  title: '科研与竞赛档案｜任夏君',
  description: '任夏君 8 项核心学术科研论文与学科竞赛档案，含《经济评论》录用、香樟 Seminar 入选、金融科技监管沙盒工作论文、全国数学竞赛一等奖与美赛 H 奖。',
  active: 'projects',
  body: projectsBody,
  scripts: ['library.js'],
});

// ==========================================================================
// 3. INTERNSHIPS & FIELDWORK PAGE (experience.html)
// ==========================================================================
const experienceBody = `
  <section class="page-hero" aria-labelledby="exp-heading">
    <div class="shell">
      <h1 id="exp-heading">行业实习与一线田野调研</h1>
      <p class="lead">从地方政府数据部门、一级市场硬科技创投，到头部券商半导体存储与汽车行业研究，再到两年间深入苏南与苏北五城的制造车间调研。所有记录均按真实职责、方法沉淀与合规公开口径呈现。</p>
      <div class="actions">
        <a class="btn btn-outline" href="#internships">机构实习经历（${internships.length} 段）</a>
        <a class="btn btn-outline" href="#fieldwork">制造业田野调研（${fieldwork.length} 项）</a>
        <a class="text-link" href="campus.html">查看学生工作与媒体报道专页</a>
      </div>
    </div>
  </section>

  <section class="section" id="internships" aria-labelledby="intern-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="intern-title">行业研究、一级投资与政务实习</h2>
          <p>覆盖二级卖方行研、一级买方尽调与公共部门数据治理，严格遵守机构保密规范，仅展示公开口径下的研究内容与方法论。</p>
        </div>
      </div>
      <div class="exp-list">${renderExpRows(internships)}</div>
    </div>
  </section>

  <section class="section section-band" id="fieldwork" aria-labelledby="field-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="field-title">一线制造业走访与社会实践调研</h2>
          <p>聚焦制造业数字化转型、工业人工智能与集成电路封测，累计走访苏州、无锡、常州、淮安、盐城数十家制造企业与产业平台，先后获调研大赛特等奖、二等奖与三等奖。</p>
        </div>
      </div>
      <div class="exp-list">${renderExpRows(fieldwork)}</div>
    </div>
  </section>
`;

writeHtml('experience.html', {
  title: '实习与调研｜任夏君',
  description: '任夏君在中金公司、中泰证券、锡创投及无锡市数据局的实习经历，以及苏南五城制造业数字化与半导体田野调研成果。',
  active: 'experience',
  body: experienceBody,
});

// ==========================================================================
// 4. STUDENT LEADERSHIP, CAMPUS SERVICE & MEDIA PRESS PAGE (campus.html)
// ==========================================================================
const leadRoleTypes = new Set([
  '本人牵头',
  '本人独立提案',
  '策划兼主讲',
  '核心负责人',
  '牵头兼主讲',
  '本人受聘主讲',
  '本人受邀主讲',
  '本人代表发言',
  '本人主讲',
  '本人总牵头',
  '第一负责人',
  '两届总统筹',
  '策划统筹',
  '品牌创始人',
  '地区理事长',
]);

const campusCatCounts = new Map(
  campusFilterTabs.map((cat) => [
    cat,
    cat === '全部' ? campusActivities.length : campusActivities.filter((a) => a.category === cat).length,
  ])
);

const pressCatCounts = new Map(
  pressCategories.map((cat) => [
    cat,
    cat === '全部' ? pressMentions.length : pressMentions.filter((m) => m.group === cat).length,
  ])
);

const campusBody = `
  <section class="page-hero" aria-labelledby="campus-heading">
    <div class="shell">
      <h1 id="campus-heading">学生工作、公共服务与媒体报道</h1>
      <p class="lead">从鼓楼校区健雄书院干事与无锡招生理事长起步，到参与创建学院首届学生会获评校“十佳基层学生会”，再履新第二届执行主席、校常代会常任代表与书院朋辈导师。这里系统梳理了我的任职演进、${campusProjects.length} 项核心专题、${campusActivities.length} 项具体工作台账、现场影像，以及大学期间的 ${pressMentions.length} 篇官方与媒体公开报道。</p>
      <div class="edu-kpi-grid campus-kpi-grid" role="region" aria-label="学生工作与公共服务指标">
        ${campusKpis
          .map(
            (k) => `
          <dl class="kpi-card">
            <dt>${esc(k.label)}</dt>
            <dd>${esc(k.value)}</dd>
          </dl>`
          )
          .join('')}
      </div>
      <div class="actions">
        <a class="btn btn-outline" href="#roles">任职进阶</a>
        <a class="btn btn-outline" href="#flagship-campus">核心专题（${campusProjects.length}）</a>
        <a class="btn btn-outline" href="#activities">活动台账（${campusActivities.length}）</a>
        <a class="btn btn-outline" href="#gallery">现场影像（${campusGallery.length}）</a>
        <a class="btn" href="#press">媒体报道与公开亮相（${pressMentions.length}）</a>
      </div>
    </div>
  </section>

  <section class="section" id="roles" aria-labelledby="roles-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="roles-title">四阶段任职与责任进阶</h2>
          <p>按学年清晰区分不同阶段的岗位职责边界，呈现从一线干事到院系组织统筹与校级学生代表的角色演进。</p>
        </div>
      </div>
      <div class="role-grid">
        ${roleJourney
          .map(
            (r) => `
          <article class="role-card">
            <div class="role-head">
              <span class="role-period">${esc(r.period)}</span>
              <span class="role-scope">${esc(r.scope)}</span>
            </div>
            <h3>${esc(r.role)}</h3>
            <p>${esc(r.summary)}</p>
          </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section-band" id="flagship-campus" aria-labelledby="flagship-campus-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="flagship-campus-title">六项核心校园与志愿专题</h2>
          <p>点击进入各独立专题页，查看背景痛点、推进流程、量化实效、实景影像与官方报道出处。</p>
        </div>
      </div>
      <div class="exp-list">${renderExpRows(campusProjects)}</div>
    </div>
  </section>

  <section class="section" id="activities" aria-labelledby="activities-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="activities-title">完整活动与组织工作台账（${campusActivities.length} 项）</h2>
          <p>涵盖治理提案、助学朋辈、文体节俗、生涯办赛与招生志愿五大板块，严格标注“本人牵头/主讲”与“统筹协同”职责边界，避免将学院集体工作笼统归为个人包办。</p>
        </div>
      </div>

      <div class="pill-group" role="group" aria-label="按工作板块筛选活动台账" style="margin-bottom: 0.9rem;">
        ${campusFilterTabs
          .map(
            (cat) =>
              `<button type="button" class="pill-btn" data-campus-filter="${esc(cat)}" aria-pressed="${cat === '全部'}">${esc(cat)} <span>${campusCatCounts.get(cat)}</span></button>`
          )
          .join('')}
      </div>
      <p id="campus-count" class="result-status" role="status">当前共展示 ${campusActivities.length} 项活动与组织工作记录</p>

      <ul class="activity-matrix">
        ${campusActivities
          .map((item) => {
            const isLead = leadRoleTypes.has(item.roleType);
            const actionHtml = item.link
              ? `<a class="text-link activity-action" href="${esc(item.link)}" target="_blank" rel="noopener noreferrer">${esc(item.linkLabel || '查看报道')} ↗</a>`
              : item.caseLink
                ? `<a class="text-link activity-action" href="${esc(item.caseLink)}">${esc(item.linkLabel || '查看专题')}</a>`
                : '';
            return `
            <li class="activity-row" data-campus-item data-category="${esc(item.category)}">
              <div class="activity-meta">
                <span class="activity-period">${esc(item.period)}</span>
                <span class="role-pill ${isLead ? 'is-lead' : 'is-coord'}">${esc(item.roleType)}</span>
              </div>
              <div class="activity-main">
                <div class="activity-title-line">
                  <h3>${esc(item.title)}</h3>
                  <span class="activity-cat">${esc(item.category)}</span>
                </div>
                <p>${esc(item.detail)}</p>
              </div>
              <div>${actionHtml}</div>
            </li>`;
          })
          .join('')}
      </ul>
    </div>
  </section>

  <section class="section section-band" id="gallery" aria-labelledby="gallery-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="gallery-title">校园工作与志愿服务实拍影像</h2>
          <p>均提取自本地真实存档与官方活动记录，涵盖公开课讲台、迎新晚会、校运会、阳山助老、冬至包饺子、招生见面会、毕业歌会与行业研究大赛现场（点击可查看大图）。</p>
        </div>
      </div>
      <div class="campus-gallery">
        ${campusGallery
          .map(
            (img) => `
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="media/${esc(img.src)}" data-caption="${esc(img.caption)}">
              <img src="media/${esc(img.src)}" width="${img.w}" height="${img.h}" alt="${esc(img.title)}" loading="lazy" decoding="async">
            </button>
            <figcaption>
              <strong>${esc(img.title)}</strong>
              ${esc(img.caption)}
            </figcaption>
          </figure>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section" id="press" aria-labelledby="press-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="press-title">媒体报道与公开亮相（Media &amp; Press）</h2>
          <p>按时间倒序整理 2024 年入学以来在南京大学及学院官网、「南大数经人」「南京大学健雄书院」「南京大学学生会」「南大就业」公众号与校外媒体中的公开报道，清晰区分“个人实名报道与署名”与“牵头项目及校外媒体”。</p>
        </div>
      </div>

      <div class="pill-group" role="group" aria-label="按报道类型筛选" style="margin-bottom: 0.9rem;">
        ${pressCategories
          .map(
            (cat) =>
              `<button type="button" class="pill-btn" data-press-filter="${esc(cat)}" aria-pressed="${cat === '全部'}">${esc(cat)} <span>${pressCatCounts.get(cat)}</span></button>`
          )
          .join('')}
      </div>
      <p id="press-count" class="result-status" role="status">当前共收录 ${pressMentions.length} 篇官方平台与媒体报道</p>

      <ul class="press-list">
        ${pressMentions
          .map((m) => {
            const isPersonal = m.group === '个人实名报道与署名';
            const titleHtml = m.url
              ? `<a href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">${esc(m.title)}</a>`
              : esc(m.title);
            const actionHtml = m.url
              ? `<a class="text-link press-action" href="${esc(m.url)}" target="_blank" rel="noopener noreferrer">阅读原文 ↗</a>`
              : `<span class="press-note-muted">公众号归档</span>`;
            return `
            <li class="press-row" data-press-item data-category="${esc(m.group)}">
              <div class="press-meta">
                <span class="press-date">${esc(m.date)}</span>
                <span class="badge ${isPersonal ? '' : 'badge-signal'}">${esc(m.outlet)}</span>
              </div>
              <div class="press-main">
                <h3>${titleHtml}</h3>
                <p>${esc(m.summary)}</p>
              </div>
              <div>${actionHtml}</div>
            </li>`;
          })
          .join('')}
      </ul>
    </div>
  </section>
`;

writeHtml('campus.html', {
  title: '学生工作、公共服务与媒体报道｜任夏君',
  description: '任夏君在南京大学数字经济与管理学院学生会、健雄书院、本科招协及公益志愿中的完整任职脉络、25 项活动台账、实拍影像与 22 篇官媒公开报道。',
  active: 'campus',
  body: campusBody,
  scripts: ['campus.js'],
});

// ==========================================================================
// 5. EDUCATION, DATA VISUALIZATION, HONORS & CERTIFICATES (education.html)
// ==========================================================================
const allCourses = semesters.flatMap((s) => s.courses);
const numericGrades = allCourses.map((c) => c[3]).filter((g) => typeof g === 'number');
const scoreBuckets = [
  { label: '95 — 100 分（顶尖表现）', count: numericGrades.filter((g) => g >= 95).length, signal: true },
  { label: '90 — 94 分（优秀区间）', count: numericGrades.filter((g) => g >= 90 && g < 95).length, signal: false },
  { label: '85 — 89 分（良好区间）', count: numericGrades.filter((g) => g >= 85 && g < 90).length, signal: false },
  { label: '85 分以下', count: numericGrades.filter((g) => g < 85).length, signal: false },
];
const maxBucket = Math.max(...scoreBuckets.map((b) => b.count), 1);
const leadCert = certificates[0];
const gridCerts = certificates.slice(1);

const educationBody = `
  <section class="page-hero" aria-labelledby="edu-heading">
    <div class="shell">
      <h1 id="edu-heading">教育背景、学业数据与荣誉奖项</h1>
      <p class="lead">${esc(academicOverview.institution)} · ${esc(academicOverview.major)}。在数理基础、现代经济学与数据工具三个板块同步保持高分输出，连续四个学期学位学分绩与综合测评稳居专业第一。</p>
      <div class="edu-kpi-grid" role="region" aria-label="核心学业指标">
        <dl class="kpi-card">
          <dt>累计学位课程学分绩</dt>
          <dd>${academicOverview.degreeGpa} <small>/ ${academicOverview.gpaScale}</small></dd>
        </dl>
        <dl class="kpi-card">
          <dt>连续四学期专业排名</dt>
          <dd>${academicOverview.rank}</dd>
        </dl>
        <dl class="kpi-card">
          <dt>成绩单累计修读学分</dt>
          <dd>${academicOverview.credits} <small>学分</small></dd>
        </dl>
        <dl class="kpi-card">
          <dt>外语水平（CET-6 / CET-4）</dt>
          <dd>610 <small>/ 674</small></dd>
        </dl>
      </div>
      <div class="actions">
        <a class="btn btn-outline" href="#transcript">展开完整成绩单（${allCourses.length} 门）</a>
        <a class="btn btn-outline" href="#honors">荣誉奖项清单</a>
        <a class="btn btn-outline" href="#certificates">获奖证书展示（${certificates.length} 张）</a>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="viz-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="viz-title">学业表现可视化分析</h2>
          <p>以下数据均据南京大学本科生官方成绩单（打印日期 ${academicOverview.transcriptDate}，共 ${allCourses.length} 条记录、${numericGrades.length} 门百分制课程）统计生成。</p>
        </div>
      </div>

      <div class="viz-grid">
        <div class="viz-panel">
          <h3>学年与分学期学分绩跃升轨迹（5.00 分制）</h3>
          <p class="viz-sub">进入大二专业核心课阶段后，学位课程平均学分绩由 4.64 进一步提升至 4.75（大二上单学期达 4.78）。</p>
          <div class="bar-chart">
            ${academicOverview.annualGpa
              .map((row, idx) => {
                const pct = ((row.degree / 5.0) * 100).toFixed(1);
                return `
                <div class="bar-row">
                  <div class="bar-label">
                    <span>${esc(row.label)}</span>
                    <strong>学位 ${row.degree.toFixed(2)} · 全部 ${row.overall.toFixed(2)}</strong>
                  </div>
                  <div class="bar-track" role="img" aria-label="${esc(row.label)}学位学分绩 ${row.degree.toFixed(2)} / 5.00">
                    <div class="bar-fill${idx === 1 ? ' is-signal' : ''}" style="width: ${pct}%"></div>
                  </div>
                </div>`;
              })
              .join('')}
          </div>
          <div class="semester-strip" aria-label="四个学期单学期与累计学分绩">
            ${academicOverview.semesterGpa
              .map(
                (s) => `
              <div class="semester-pill">
                <span>${esc(s.term)}</span>
                <strong>${s.single.toFixed(2)}</strong>
                <small>累计 ${s.cumulative.toFixed(2)}</small>
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="viz-panel">
          <h3>百分制课程分数段分布（共 ${numericGrades.length} 门）</h3>
          <p class="viz-sub">其中 90 分及以上课程占比达 ${(((scoreBuckets[0].count + scoreBuckets[1].count) / numericGrades.length) * 100).toFixed(1)}%，95 分及以上达 ${scoreBuckets[0].count} 门。</p>
          <div class="bar-chart">
            ${scoreBuckets
              .map((b) => {
                const widthPct = ((b.count / maxBucket) * 100).toFixed(1);
                const share = ((b.count / numericGrades.length) * 100).toFixed(1);
                return `
                <div class="bar-row">
                  <div class="bar-label">
                    <span>${esc(b.label)}</span>
                    <strong>${b.count} 门（${share}%）</strong>
                  </div>
                  <div class="bar-track" role="img" aria-label="${esc(b.label)} ${b.count} 门">
                    <div class="bar-fill${b.signal ? ' is-signal' : ''}" style="width: ${widthPct}%"></div>
                  </div>
                </div>`;
              })
              .join('')}
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-band" aria-labelledby="courses-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="courses-title">核心课程与完整成绩查询</h2>
          <p>覆盖数理分析、经济理论、计量方法与数据工程四个模块，可展开下方交互表格检索全部四学期课程。</p>
        </div>
      </div>

      <div class="course-highlights">
        ${academicOverview.coreCourses
          .map(
            (c) => `
          <div class="course-chip">
            <div>
              <span class="course-chip-name">${esc(c.name)}</span>
              <span class="course-chip-group">${esc(c.group)}</span>
            </div>
            <span class="course-chip-score">${c.score}</span>
          </div>`
          )
          .join('')}
      </div>

      <details class="transcript-box" id="transcript">
        <summary>
          <span>展开四学期完整成绩单（共 ${allCourses.length} 条记录，支持关键词、学期与类别筛选）</span>
          <span class="mono" style="font-size: 0.85rem; color: var(--accent);">点击展开 / 收起</span>
        </summary>
        <div class="transcript-body">
          <form id="course-filters" class="course-controls" role="search" aria-label="筛选课程成绩">
            <label class="search-field">
              搜索课程名称
              <input id="course-query" type="search" placeholder="例如：计量、微积分、数据库、博弈论">
            </label>
            <label class="search-field">
              按学期筛选
              <select id="course-term">
                <option value="">全部四学期</option>
                ${semesters.map((s) => `<option value="${esc(s.term)}">${esc(s.term)}</option>`).join('')}
              </select>
            </label>
            <label class="search-field">
              按课程类别筛选
              <select id="course-category">
                <option value="">全部类别</option>
                <option value="核心">核心</option>
                <option value="平台">平台</option>
                <option value="通修">通修</option>
                <option value="选修">选修</option>
                <option value="通识">通识</option>
              </select>
            </label>
          </form>
          <p id="course-count" class="result-status" role="status"></p>
          <div class="table-wrap">
            <table class="data-table" id="course-table">
              <caption class="sr-only">南京大学四学期完整课程成绩表</caption>
              <thead>
                <tr>
                  <th scope="col">课程名称</th>
                  <th scope="col">修读学期</th>
                  <th scope="col">课程类别</th>
                  <th scope="col">学分</th>
                  <th scope="col">成绩</th>
                </tr>
              </thead>
              <tbody id="course-rows"></tbody>
            </table>
          </div>
        </div>
      </details>

      <div class="skills-grid" role="region" aria-label="定量与专业技能栈">
        ${academicOverview.skillGroups
          .map(
            (g) => `
          <div class="skill-box">
            <h3>${esc(g.name)}</h3>
            <ul>
              ${g.items.map((item) => `<li>${esc(item)}</li>`).join('')}
            </ul>
          </div>`
          )
          .join('')}
      </div>

      <div class="quiet-note-bar">
        <p>课程学习补充记录：部分本科专业课（金融计量、社会经济网络、数字产业经济学、中级微观经济学）中的实证报告与课堂汇报另设独立子页归档。</p>
        <a class="text-link" href="coursework.html">浏览课程习作与课堂汇报（${courseworkProjects.length} 项）</a>
      </div>
    </div>
  </section>

  <section class="section" aria-labelledby="growth-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="growth-title">政治素养与骨干历练</h2>
          <p>在日常学习与学生工作一线持续锤炼政治素养与公共服务意识。</p>
        </div>
      </div>
      <div class="growth-grid">
        ${academicOverview.growthTrack
          .map(
            (g) => `
          <article class="growth-card">
            <span class="growth-date">${esc(g.date)}</span>
            <h3>${esc(g.label)}</h3>
            <p>${esc(g.detail)}</p>
          </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section-band" id="honors" aria-labelledby="honors-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="honors-title">荣誉奖项清单</h2>
          <p>按奖学金与学业、学科竞赛与科研、组织服务与文体三个维度归类整理（均依据官方获奖证书及学校、学院公示记录核验）。</p>
        </div>
      </div>
      <div class="honors-grid">
        ${honors
          .map(
            (col) => `
          <div class="honor-col">
            <h3>${esc(col.group)}</h3>
            <ul class="honor-items">
              ${col.items
                .map(
                  (item) => `
                <li>
                  <div class="honor-top">
                    <span class="honor-title">${esc(item.title)}</span>
                    <span class="honor-year">${esc(item.year)}</span>
                  </div>
                  <span class="honor-level">${esc(item.level)}</span>
                </li>`
                )
                .join('')}
            </ul>
          </div>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section" id="certificates" aria-labelledby="certs-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="certs-title">代表性官方荣誉证书（已脱敏）</h2>
          <p>收录 ${certificates.length} 份具代表性的国家级、省部级与校级官方获奖证书（原件拍摄并已对个人证件号、学号及证书编号做合规脱敏，点击任意证书可放大查看）。</p>
        </div>
      </div>

      <article class="cert-lead">
        <button type="button" class="lightbox-trigger" data-src="media/${esc(leadCert.file)}" data-caption="${esc(leadCert.title)}（${esc(leadCert.issuer)} · ${esc(leadCert.year)}）">
          <img src="media/${esc(leadCert.file)}" width="${leadCert.width}" height="${leadCert.height}" alt="${esc(leadCert.title)}" loading="lazy" decoding="async">
        </button>
        <div class="cert-lead-copy">
          <div class="meta-line">
            <span class="badge">国家级最高荣誉</span>
            <span class="mono">${esc(leadCert.year)}</span>
          </div>
          <h3>${esc(leadCert.title)}</h3>
          <p>由${esc(leadCert.issuer)}颁发。凭借 2024–2025 学年学位学分绩与综合测评稳居专业第一（1 / 72），以及学科竞赛与招生服务的综合表现获评，并在「南大数经人」“心迹留声”国奖专访第一辑接受专访（点击左侧证书可放大查验）。</p>
          <a class="text-link" href="campus.html#press" style="margin-top: 0.2rem;">查看国奖专访与官媒报道</a>
        </div>
      </article>

      <div class="cert-grid">
        ${gridCerts
          .map(
            (c) => `
          <figure class="cert-card">
            <button type="button" class="lightbox-trigger" data-src="media/${esc(c.file)}" data-caption="${esc(c.title)}（${esc(c.issuer)} · ${esc(c.year)}）">
              <img src="media/${esc(c.file)}" width="${c.width}" height="${c.height}" alt="${esc(c.title)}" loading="lazy" decoding="async">
            </button>
            <figcaption>
              <strong>${esc(c.title)}</strong>
              <div class="cert-meta-row">
                <span>${esc(c.issuer)}</span>
                <span class="mono">${esc(c.year)}</span>
              </div>
            </figcaption>
          </figure>`
          )
          .join('')}
      </div>
    </div>
  </section>
  <script type="application/json" id="transcript-data">${JSON.stringify(semesters)}</script>
`;

writeHtml('education.html', {
  title: '学业成绩与荣誉奖项｜任夏君',
  description: '南京大学数字经济本科官方成绩可视化、四学期单学期学分绩跃升轨迹、55 条完整课程成绩检索、荣誉清单与 7 份脱敏获奖证书。',
  active: 'education',
  body: educationBody,
  scripts: ['courses.js'],
});

// ==========================================================================
// 6. TIMELINE & DIRECTION PAGE (timeline.html)
// ==========================================================================
const timelineBody = `
  <section class="page-hero" aria-labelledby="tl-heading">
    <div class="shell">
      <h1 id="tl-heading">个人成长脉络与发展方向</h1>
      <p class="lead">按时间倒序回溯 2024 年 8 月入学至今的 ${timelineEvents.length} 个关键节点，呈现学业积累、科研突破、跨界实习与校园公共服务之间如何彼此衔接、互相印证。</p>
      <div class="actions">
        <a class="btn btn-outline" href="#milestones">完整成长时间轴（${timelineEvents.length}）</a>
        <a class="btn btn-outline" href="#direction">个人研究与职业方向</a>
        <a class="text-link" href="campus.html#press">浏览 ${pressMentions.length} 篇媒体公开报道</a>
      </div>
    </div>
  </section>

  <section class="section" id="milestones" aria-labelledby="milestones-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="milestones-title">成长时间轴（2024.08 — 2026.12）</h2>
          <p>可按模块筛选查看单条成长线索，或保留“全部”观察多线并行的节奏。</p>
        </div>
      </div>

      <div class="pill-group" role="group" aria-label="按成长维度筛选时间轴" style="margin-bottom: 1rem;">
        ${timelineCategories
          .map(
            (cat) =>
              `<button type="button" class="pill-btn" data-timeline-filter="${esc(cat)}" aria-pressed="${cat === '全部'}">${esc(cat)}</button>`
          )
          .join('')}
      </div>
      <p id="timeline-count" class="result-status" role="status"></p>

      <div class="timeline-spine">
        ${timelineEvents
          .map(
            (ev) => `
          <article class="timeline-entry" data-timeline-entry data-category="${esc(ev.category)}">
            <div class="timeline-entry-head">
              <span class="timeline-entry-date">${esc(ev.date)}</span>
              <span class="badge">${esc(ev.category)}</span>
              <span class="timeline-entry-term">${esc(ev.term)}</span>
            </div>
            <h3>${esc(ev.title)}</h3>
            <p>${esc(ev.summary)}</p>
            ${ev.link ? `<a class="text-link" href="${esc(ev.link)}" style="margin-top: 0.35rem;">查看对应专题或记录</a>` : ''}
          </article>`
          )
          .join('')}
      </div>
    </div>
  </section>

  <section class="section section-band" id="direction" aria-labelledby="dir-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="dir-title">个人发展方向与工作原则</h2>
          <p>基于已完成的实证研究与跨行业实习训练，明确下一阶段持续投入的核心坐标。</p>
        </div>
      </div>
      <div class="direction-grid">
        ${directionPillars
          .map(
            (d) => `
          <article class="direction-card">
            <h3>${esc(d.title)}</h3>
            <p>${esc(d.body)}</p>
            <div class="tag-row" style="margin-top: auto;">
              ${d.focus.map((f) => `<span>${esc(f)}</span>`).join('')}
            </div>
          </article>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

writeHtml('timeline.html', {
  title: '成长时间轴与发展方向｜任夏君',
  description: '任夏君 2024–2026 年在南京大学鼓楼与苏州校区的 22 个完整成长节点、学术与产业研究方向规划。',
  active: 'timeline',
  body: timelineBody,
  scripts: ['timeline.js'],
});

// ==========================================================================
// 7. DEDICATED LOW-KEY SUBPAGE: COURSEWORK ARCHIVE (coursework.html)
// ==========================================================================
const courseworkBody = `
  <section class="page-hero" aria-labelledby="cw-heading">
    <div class="shell">
      <a class="text-link" href="education.html">${svgIcons.back}<span>返回学业与荣誉页</span></a>
      <h1 id="cw-heading" style="margin-top: 0.5rem;">课程习作与课堂汇报归档</h1>
      <p class="lead">本页仅作为本科专业课程学习的补充存档，收录部分金融计量、社会经济网络、数字产业经济学与中级微观经济学课程中的实证练习与小组汇报。其性质为日常课堂训练，与主站展示的正式科研论文、机构实习、学科竞赛及社会实践分开陈列。</p>
    </div>
  </section>

  <section class="section" aria-labelledby="cw-list-title">
    <div class="shell">
      <div class="section-head">
        <div>
          <h2 id="cw-list-title">收录清单（${courseworkProjects.length} 项）</h2>
          <p>按修读时间记录方法练习与课堂展示内容，供了解日常专业课训练方式时参考。</p>
        </div>
        <a class="text-link" href="projects.html">查看科研与竞赛核心档案（${academicProjects.length} 项）</a>
      </div>

      <div class="exp-list">
        ${courseworkProjects
          .map(
            (item) => `
          <article class="exp-row">
            <p class="exp-period">${esc(item.period)}</p>
            <div class="exp-main">
              <h3><a href="cases/${item.id}.html">${esc(item.title)}</a></h3>
              <p class="exp-role">${esc(item.course)} · ${esc(item.role)}</p>
              <p class="exp-desc">${esc(item.description)}</p>
              <div class="tag-row" style="margin-top: 0.65rem;">
                ${(item.tags || []).map((t) => `<span>${esc(t)}</span>`).join('')}
              </div>
            </div>
            <a class="text-link" href="cases/${item.id}.html" aria-label="查看课程习作${esc(item.title)}记录">查看记录</a>
          </article>`
          )
          .join('')}
      </div>
    </div>
  </section>
`;

writeHtml('coursework.html', {
  title: '课程习作与课堂汇报归档｜任夏君',
  description: '南京大学数字经济专业本科课程中的 4 项实证练习与课堂小组汇报补充归档。',
  active: 'education',
  body: courseworkBody,
});

// ==========================================================================
// 8. CASE DETAIL PAGES (22 Core + 4 Coursework Archive = 26 Pages)
// ==========================================================================
const allCaseItems = [
  ...projects.map((p) => ({ ...p, isCoursework: false })),
  ...courseworkProjects.map((p) => ({ ...p, isCoursework: true })),
];

for (const project of allCaseItems) {
  const profile = caseProfiles[project.category];
  const special = specialCaseModules[project.id];
  const methods = researchMethods[project.id];
  const hasMedia = Boolean(project.image);
  const isChart = project.imageMode === 'chart';

  let backUrl;
  let backLabel;
  let activeNav;

  if (project.isCoursework) {
    backUrl = '../coursework.html';
    backLabel = '返回课程习作归档';
    activeNav = 'education';
  } else if (project.category === '行业与实习') {
    backUrl = '../experience.html#internships';
    backLabel = '返回实习经历';
    activeNav = 'experience';
  } else if (project.category === '实地调研') {
    backUrl = '../experience.html#fieldwork';
    backLabel = '返回实地调研';
    activeNav = 'experience';
  } else if (project.category === '校园与志愿') {
    backUrl = '../campus.html#flagship-campus';
    backLabel = '返回学生工作专页';
    activeNav = 'campus';
  } else {
    backUrl = `../projects.html?category=${encodeURIComponent(project.category)}#archive`;
    backLabel = `返回${project.category}目录`;
    activeNav = 'projects';
  }

  const navItems = [['case-overview', profile.heading]];
  if (special?.nav?.length) {
    navItems.push(...special.nav);
  }
  navItems.push(['related-cases', project.isCoursework ? '其他课程习作' : '更多同类案例']);

  const pool = project.isCoursework ? courseworkProjects : projects.filter((p) => p.category === project.category);
  const related = pool.filter((p) => p.id !== project.id).slice(0, 2);

  const coverHtml = hasMedia
    ? `
      <figure class="media-figure${isChart ? ' chart-figure' : ''}">
        <button type="button" class="lightbox-trigger" data-src="../media/${esc(project.image[0])}" data-caption="${esc(project.image[1])}">
          <img src="../media/${esc(project.image[0])}" width="${project.image[2]}" height="${project.image[3]}" alt="${esc(project.image[1])}" fetchpriority="high">
        </button>
        <figcaption>${esc(project.image[1])}（点击可放大查看）</figcaption>
      </figure>`
    : '';

  const methodHtml = methods
    ? `
      <dl class="method-strip" aria-label="研究框架与方法概览">
        ${methods.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
      </dl>`
    : '';

  const factsHtml = project.facts?.length
    ? `
      <dl class="facts-strip" aria-label="关键量化指标">
        ${project.facts.map(([val, label]) => `<div class="fact-box"><dd>${esc(val)}</dd><dt>${esc(label)}</dt></div>`).join('')}
      </dl>`
    : '';

  const courseworkNotice = project.isCoursework
    ? `<p class="coursework-banner">归档性质说明：本页记录的是本科专业课程大作业与课堂汇报练习，作为学业过程的补充参考，不属于主站正式科研论文或机构实习成果。</p>`
    : '';

  const repoLinksHtml = project.links?.length
    ? `<div class="actions" style="margin-top: 1.25rem;">${project.links
        .map(
          (lk) =>
            `<a class="${lk.primary ? 'btn' : 'btn btn-outline'}" href="${esc(lk.url)}" target="_blank" rel="noopener noreferrer">${esc(lk.label)} ↗</a>`
        )
        .join('')}</div>`
    : '';

  const repoNoteHtml = project.repoNote
    ? `<p class="repo-note-bar">${esc(project.repoNote)}</p>`
    : '';

  const caseBody = `
    <article>
      <header class="case-hero">
        <div class="shell">
          <div class="case-hero-grid${hasMedia ? ' has-media' : ''}">
            <div>
              <a class="text-link" href="${backUrl}">${svgIcons.back}<span>${esc(backLabel)}</span></a>
              <p class="case-subtitle">${esc(project.subtitle)}</p>
              <h1>${esc(project.title)}</h1>
              <p class="lead">${esc(project.description)}</p>
              ${project.tags?.length ? `<div class="tag-row" style="margin-top: 1.1rem;">${project.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>` : ''}
              ${repoLinksHtml}
              ${repoNoteHtml}
              ${courseworkNotice}
            </div>
            ${coverHtml}
          </div>

          <dl class="case-meta-strip">
            <div><dt>时间区间</dt><dd class="mono">${esc(project.period)}</dd></div>
            <div><dt>${esc(profile.roleLabel)}</dt><dd>${esc(project.role)}</dd></div>
            <div><dt>${esc(profile.outputLabel)}</dt><dd>${esc(project.result)}</dd></div>
          </dl>
          ${methodHtml}
          ${factsHtml}
        </div>
      </header>

      <div class="shell case-layout">
        <nav class="case-toc" aria-label="本页目录">
          <span class="case-toc-label">本页内容</span>
          ${navItems.map(([id, label]) => `<a href="#${id}">${esc(label)}</a>`).join('')}
        </nav>

        <div class="case-reading">
          <section id="case-overview" class="module">
            <h2>${esc(profile.heading)}</h2>
            <div class="story-stack">
              ${project.sections
                .map(
                  ([secTitle, secBody]) => `
                <div class="story-item">
                  <h3>${esc(secTitle)}</h3>
                  <p>${esc(secBody)}</p>
                </div>`
                )
                .join('')}
            </div>
          </section>

          ${special ? special.html : ''}

          <section id="related-cases" class="related-box">
            <div class="section-head" style="margin-bottom: 0.75rem;">
              <h2>${project.isCoursework ? '其他课程习作归档' : `更多${esc(project.category)}案例`}</h2>
              <a class="text-link" href="${backUrl}">${project.isCoursework ? '返回课程习作清单' : `浏览全部${esc(project.category)}`}</a>
            </div>
            <div class="related-grid">
              ${related
                .map(
                  (r) => `
                <a class="related-card" href="${r.id}.html">
                  <span>${esc(r.period)} · ${esc(r.result)}</span>
                  <strong>${esc(r.title)}</strong>
                  <span>${esc(r.subtitle)}</span>
                </a>`
                )
                .join('')}
            </div>
          </section>
        </div>
      </div>
    </article>
  `;

  writeHtml(`cases/${project.id}.html`, {
    title: `${project.title}｜任夏君`,
    description: project.description,
    active: activeNav,
    prefix: '../',
    body: caseBody,
    scripts: project.id === 'mcm-2026' ? ['mcm.js'] : [],
  });
}

console.log(`Built portfolio successfully: 6 main pages + 1 coursework subpage + ${allCaseItems.length} detail pages -> ${outDir}`);
