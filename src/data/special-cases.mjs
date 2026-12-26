export const caseProfiles = {
  '学术科研': { variant: 'research', heading: '研究设计与主要发现', roleLabel: '个人贡献', outputLabel: '研究进展与成果' },
  '行业与实习': { variant: 'intern', heading: '核心工作与方法沉淀', roleLabel: '实习岗位', outputLabel: '主要交付' },
  '实地调研': { variant: 'field', heading: '田野走访与比较发现', roleLabel: '团队角色', outputLabel: '调研成果' },
  '竞赛与建模': { variant: 'model', heading: '建模思路与方案演进', roleLabel: '参赛角色', outputLabel: '竞赛成绩' },
  '校园与志愿': { variant: 'campus', heading: '组织建设与服务实效', roleLabel: '担任职务', outputLabel: '代表成果' },
  '课程习作': { variant: 'coursework', heading: '课程报告与练习记录', roleLabel: '小组分工', outputLabel: '课程产出' },
};

export const researchMethods = {
  'fintech-sandbox': [
    ['研究样本', '2015–2024 年 A 股上市公司面板（34,382 条观测、4,900 家企业、288 城）'],
    ['识别策略', '多时点 DID + Sun & Abraham 交互加权 + 1,000 次安慰剂 + 6 算法 DML'],
    ['机制与优化', '长期信贷 / MD&A 117 词风险意愿 + 广义随机森林（GRF）与整数规划配置'],
  ],
  'ai-industrial-policy': [
    ['数据底座', '2015–2024 年 305 个地级市与 4,270 家上市公司双层面 AI 专利库'],
    ['测度体系', 'Python 构建专利引用网络，测算 CD 颠覆性、KI 攻坚与 PageRank 指数'],
    ['核心产出', '论文获《经济评论》录用，配套编制万字数据处理报告与测度手册'],
  ],
  'patent-network': [
    ['网络数据', '2005–2023 年 A 股专利转让有向图与 PageRank 网络中心度'],
    ['变量构造', '大语言模型专利摘要向量化区分探索性创新与利用性创新'],
    ['因果与发表', '双向固定效应 + CS-DID 检验；入选第 4 期香樟数智经济学 Seminar（苏州）'],
  ],
  'digital-stock-dependence': [
    ['研究样本', '2023–2025 年 727 交易日、482 只互不重叠 A 股成分组合'],
    ['滤波与模型', 'CSMAR 单因子市场滤波（Newey-West）+ AR(1)-GARCH(1,1)-t + 9 类二元 Copula'],
    ['稳健推断', '1,500 次循环区块 Bootstrap + 三检验族 Bonferroni 多重校正'],
  ],
  'stock-network-prediction': [
    ['数据输入', '个股量价面板 + 共同股东/同行业/共同分析师三类动态经济关联网络 + K 线'],
    ['核心架构', '跨日换手率十档离散度市场模块 + 同日分段岭回归零和排序微调'],
    ['验证体系', '5 组时间切分与滚动窗口稳健对照 + 逐组特征消融与极端误判复盘'],
  ],
  'memory-chip-industry': [
    ['行业口径', '国家统计局数字经济核心产业 010508（集成电路制造 · 存储芯片）'],
    ['分析维度', 'DRAM / 3D NAND / HBM / eSSD 需求演进、强周期定位与产业链利润池'],
    ['竞争格局', '海外三强与长鑫科技、长江存储产品路线及市场份额跟踪'],
  ],
  'intermediate-micro-pre': [
    ['理论框架', '嵌入需求侧与供给侧的异质性寡头垄断模型 + Calvo 价格黏性机制'],
    ['实证测度', '多项式逆回归（MNIR）文本测度 + 工信部智能制造试点多期 DID'],
    ['机制拆解', '资本效率（23.9%）与劳动效率（17.1%）因果中介及产业链议价异质性'],
  ],
};

function renderEvidenceLinks(items) {
  return `
    <section id="official-links" class="module">
      <h2>官方报道与公开来源</h2>
      <p class="module-intro">以下为南京大学及学院官方平台公开发布的相关报道或公示链接（外部链接将在新窗口打开）。</p>
      <ul class="evidence-list">
        ${items
          .map(
            ([date, outlet, title, url]) => `
          <li>
            <span class="mono evidence-date">${date}</span>
            <span class="badge">${outlet}</span>
            <a href="${url}" target="_blank" rel="noopener noreferrer">${title}</a>
          </li>`
          )
          .join('')}
      </ul>
    </section>
  `;
}

export const specialCaseModules = {
  'fintech-sandbox': {
    nav: [
      ['empirical-summary', '核心实证结论'],
      ['visual-gallery', '论文框架与实证图谱'],
    ],
    html: `
      <section id="empirical-summary" class="module">
        <h2>核心实证结果概览</h2>
        <p class="module-intro">下表汇总了论文主回归、稳健性、机制检验与空间配置优化中的关键估计数值（均来自审稿复现包运行输出）。</p>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>检验模块</th><th>核心指标 / 模型设定</th><th>估计结果</th><th>经济含义</th></tr>
            </thead>
            <tbody>
              <tr><td>基准回归</td><td>多时点 DID（企业 + 年份固定效应，城市聚类）</td><td><strong>0.0639***</strong></td><td>较试点前均值相对提升约 27.63%</td></tr>
              <tr><td>事前趋势</td><td>事件研究法事前联合 F 检验</td><td><strong>p = 0.3213</strong></td><td>满足平行趋势假定，事后 0–2 期显著释放</td></tr>
              <tr><td>同期政策</td><td>同步控制 AI 试验区、大数据试验区及地方政策</td><td><strong>0.0404***</strong></td><td>剥离同期产业政策干扰后效应依然显著</td></tr>
              <tr><td>长期融资机制</td><td>企业长期借款 vs 短期借款</td><td><strong>+5.71 亿元</strong></td><td>显著拉长信贷期限，短期借款无显著变化</td></tr>
              <tr><td>风险承担机制</td><td>年报 MD&A 117 个风险探索特征词</td><td><strong>5% 水平显著</strong></td><td>规则预期趋稳后管理层前沿试错意愿增强</td></tr>
              <tr><td>空间配置优化</td><td>广义随机森林（GRF）+ 整数规划（成本约束）</td><td><strong>176 城 / 94.2%</strong></td><td>保留 94.2% 总收益，城均效率提升 11.4%，建议补录 11 城</td></tr>
            </tbody>
          </table>
        </div>
      </section>
      <section id="visual-gallery" class="module">
        <h2>论文框架与实证图谱</h2>
        <p class="module-intro">点击任意图表可放大查看高分辨率原图。</p>
        <div class="gallery-grid gallery-two">
          <figure class="media-figure chart-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/sandbox-framework.webp" data-caption="图 1：金融科技监管沙盒促进企业 AI 突破式创新的理论分析逻辑框架">
              <img src="../media/sandbox-framework.webp" alt="金融科技监管沙盒促进企业 AI 突破式创新的理论分析逻辑框架图" width="1600" height="915" decoding="async">
            </button>
            <figcaption>图 1 · 不完全契约视角下的理论传导机制框架</figcaption>
          </figure>
          <figure class="media-figure chart-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/sandbox-policy.webp" data-caption="图 4：不同情景下的四维绩效指数比较与 98 座可调整城市空间错配识别">
              <img src="../media/sandbox-policy.webp" alt="广义随机森林与整数规划下的监管沙盒试点空间配置优化结果图" width="1600" height="638" decoding="async">
            </button>
            <figcaption>图 4 · 政策空间优化：四维绩效比较与高收益未试点城市补录识别</figcaption>
          </figure>
        </div>
      </section>
    `,
  },

  'patent-network': {
    nav: [['official-links', '官方公示与报道']],
    html: renderEvidenceLinks([
      ['2026-04-23', '南京大学数经院官网', '第 4 期香樟数智经济学 Seminar（苏州）入选论文公示（张科、贡煜洋、周正彬、任夏君）', 'https://sdem.nju.edu.cn/ad/a6/c56973a830886/page.htm'],
      ['2026-04-26', '南京大学数经院官网', '第 4 期香樟经济数智学 Seminar（苏州）在南京大学苏州校区成功举办', 'https://sdem.nju.edu.cn/ae/97/c56973a831127/page.htm'],
    ]),
  },

  'national-modeling': {
    nav: [['model-charts', '核心统计模型图表与证书']],
    html: `
      <section id="model-charts" class="module">
        <h2>建模可视化图表与获奖证书</h2>
        <p class="module-intro">以下图表节选自 2025 全国大学生数学建模竞赛支撑程序输出及官方获奖证书（点击查看大图）。</p>
        <div class="gallery-grid gallery-two">
          <figure class="media-figure chart-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/mcm25-corr.webp" data-caption="无创产前检测关键指标相关性矩阵热力图">
              <img src="../media/mcm25-corr.webp" alt="无创产前检测关键指标相关性矩阵热力图" width="1500" height="1312" decoding="async">
            </button>
            <figcaption>指标相关性矩阵诊断与特征筛选依据</figcaption>
          </figure>
          <figure class="media-figure chart-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/cert-cumcm.webp" data-caption="2025 高教社杯全国大学生数学建模竞赛本科组江苏赛区一等奖荣誉证书">
              <img src="../media/cert-cumcm.webp" alt="2025 高教社杯全国大学生数学建模竞赛江苏赛区一等奖荣誉证书" width="1200" height="856" decoding="async">
            </button>
            <figcaption>2025 高教社杯全国大学生数学建模竞赛江苏赛区一等奖证书</figcaption>
          </figure>
        </div>
      </section>
    `,
  },

  'math-competitions': {
    nav: [['math-certs', '官方荣誉证书']],
    html: `
      <section id="math-certs" class="module">
        <h2>竞赛荣誉证书</h2>
        <p class="module-intro">两项数学竞赛官方获奖证书原件拍摄图（已对证书编号做合规脱敏，点击可放大）。</p>
        <div class="gallery-grid gallery-two">
          <figure class="media-figure chart-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/cert-math-cmc.webp" data-caption="第十七届全国大学生数学竞赛（非数学 B 类）一等奖荣誉证书">
              <img src="../media/cert-math-cmc.webp" alt="第十七届全国大学生数学竞赛（非数学 B 类）一等奖证书" width="1200" height="950" decoding="async">
            </button>
            <figcaption>第十七届全国大学生数学竞赛（非数学 B 类）一等奖（2025.12）</figcaption>
          </figure>
          <figure class="media-figure chart-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/cert-xinkai.webp" data-caption="第一届南京大学“歆·恺杯”数学竞赛非数学专业 A 类二等奖证书">
              <img src="../media/cert-xinkai.webp" alt="第一届南京大学歆·恺杯数学竞赛非数学专业 A 类二等奖证书" width="1200" height="901" decoding="async">
            </button>
            <figcaption>第一届南京大学“歆·恺杯”数学竞赛非数学专业 A 类二等奖（2025.06）</figcaption>
          </figure>
        </div>
      </section>
    `,
  },

  'digital-stock-dependence': {
    nav: [
      ['correlation-shift', '相关性逆转与尾部检验'],
      ['visual-gallery', '实证图表展示'],
    ],
    html: `
      <section id="correlation-shift" class="module">
        <h2>市场因子剥离前后的相依结构对比</h2>
        <p class="module-intro">在滞后一日流通市值加权主口径下，剥离 CSMAR 综合市场共同波动后，数字经济与传统实体板块的相关性由表观正相关逆转为显著负相关。</p>
        <div class="shift-cards">
          <div class="shift-item">
            <span class="shift-label">原始日收益率 Pearson 相关</span>
            <strong class="shift-value positive">+0.4273</strong>
            <p>受宏观流动性与大盘系统性波动驱动，呈现表观同向共振。</p>
          </div>
          <div class="shift-item">
            <span class="shift-label">剥离市场共同波动后残差相关</span>
            <strong class="shift-value negative">-0.4549</strong>
            <p>95% 置信区间 [-0.5377, -0.3677]，调整变化量 Δ = -0.8821。</p>
          </div>
          <div class="shift-item">
            <span class="shift-label">跨子板块尾部异质性（10% 阈值）</span>
            <strong class="shift-value">6 / 15 对显著</strong>
            <p>煤炭下尾条件概率（12.50%）显著低于造纸（48.61%）与纺织（40.28%）。</p>
          </div>
        </div>
      </section>
      <section id="visual-gallery" class="module">
        <h2>子板块相关性热力矩阵</h2>
        <p class="module-intro">展示数字经济概念股与六大非金融传统实体行业及四大金融对照板块在市场调整前后的相关系数对照（点击放大）。</p>
        <figure class="media-figure chart-figure">
          <button type="button" class="lightbox-trigger" data-src="../media/dependence-heatmap.webp" data-caption="数字经济概念股与传统实体及金融子板块的原始相关、残差相关与调整差值热力图">
            <img src="../media/dependence-heatmap.webp" alt="数字经济概念股与各对标板块原始相关、残差相关与调整差值热力图" width="1400" height="933" decoding="async">
          </button>
          <figcaption>图 · 市场因素剥离前后的跨行业相关性热力矩阵（含传统实体 206 只与金融对照 114 只）</figcaption>
        </figure>
      </section>
    `,
  },

  'stock-network-prediction': {
    nav: [['model-evolution', '三轮架构迭代对比']],
    html: `
      <section id="model-evolution" class="module">
        <h2>三轮模型迭代复盘</h2>
        <p class="module-intro">通过拆解全样本 ROC-AUC 的跨日配对占比，将建模重心从堆叠复杂树模型转向“跨日市场状态 + 同日精细排序”双层结构。</p>
        <div class="step-grid">
          <div class="step-card">
            <span class="step-tag">第 1 版</span>
            <h3>常规树模型集成</h3>
            <p>拼接量价、财务、三类关联网络与 K 线形态并做行业中性化；因抹去了跨日大盘强弱与板块联动信号，公开榜单 AUC 刚过 0.60。</p>
          </div>
          <div class="step-card">
            <span class="step-tag">第 2 版</span>
            <h3>拆分跨日与同日两层结构</h3>
            <p>以换手率十档离散度估计全市场基准上涨概率（赋予低换手组更高权重捕捉情绪拐点），单独一层即可把验证集整体 AUC 推上 0.70+。</p>
          </div>
          <div class="step-card">
            <span class="step-tag">第 3 版（终版）</span>
            <h3>分段岭回归与零和排序微调</h3>
            <p>引入当日 K 线形态、量价尾部拐点与三类经济关联网络邻域信号，在基准概率上施加零和对称微调，在 5 组本地对照及公开榜单全面领先。</p>
          </div>
        </div>
      </section>
    `,
  },

  'sunan-manufacturing': {
    nav: [
      ['four-modes', '四类转型模式比较'],
      ['field-gallery', '苏锡常一线实景与定位图谱'],
      ['official-links', '官方专访与报道'],
    ],
    html: `
      <section id="four-modes" class="module">
        <h2>苏南制造业四类数字化转型模式</h2>
        <p class="module-intro">基于 17 家制造及工业数字服务企业与 3 家公共机构的跨案例编码，界定四类路径的核心抓手与前置边界。</p>
        <div class="mode-grid">
          <div class="mode-card">
            <span class="mode-index">模式 I</span>
            <h3>局部自动化改造</h3>
            <p>聚焦单点工序的良率、节拍与用工瓶颈（如永鼎光电子自动化产线将合格率拉升至 95%、单位成本下降约 16.9%）。适用边界高度取决于产品标准化程度与批量。</p>
          </div>
          <div class="mode-card">
            <span class="mode-index">模式 II</span>
            <h3>跨部门业务系统集成</h3>
            <p>打通 ERP、MES、WMS 与 QMS 数据流，压缩跨部门信息延迟。成败取决于主数据编码统一、管理权责重构，以及像卓郎智能那样在系统水土不服时果断重构的止损能力。</p>
          </div>
          <div class="mode-card">
            <span class="mode-index">模式 III</span>
            <h3>产业链协同与平台服务</h3>
            <p>依托链主企业输出质量追溯与订单接口标准，或借助园区工业互联网平台提供轻量化共性软件与算力租赁，分摊中小企业的试错成本。</p>
          </div>
          <div class="mode-card">
            <span class="mode-index">模式 IV</span>
            <h3>场景化人工智能应用</h3>
            <p>在缺陷视觉检测、振动频谱预测维护与热工烧结参数寻优等具体工况落地算法，必须以前期基础数据治理与真实车间工况校准为前提。</p>
          </div>
        </div>
      </section>
      <section id="field-gallery" class="module">
        <h2>苏锡常调研实景与定位图谱</h2>
        <p class="module-intro">来自苏州、常州、无锡走访现场的一手影像与研究报告核心定位图（点击放大查看）。</p>
        <div class="gallery-grid gallery-two">
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/sunan-site.webp" data-caption="苏南创新实践队走访华晓精密工业车间一线">
              <img src="../media/sunan-site.webp" alt="苏南创新实践队走访华晓精密工业" width="834" height="626" decoding="async">
            </button>
            <figcaption>华晓精密工业实地走访与移动机器人产线调研</figcaption>
          </figure>
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/sunan-inovance.webp" data-caption="团队在汇川技术数字工厂展厅调研合影">
              <img src="../media/sunan-inovance.webp" alt="调研团队在汇川技术展厅实地走访合影" width="1400" height="787" decoding="async">
            </button>
            <figcaption>汇川技术工业自动化与数字工厂实地参访</figcaption>
          </figure>
        </div>
        <figure class="media-figure chart-figure" style="margin-top: 1.25rem;">
          <button type="button" class="lightbox-trigger" data-src="../media/sunan-modes.webp" data-caption="苏南制造业四类数字化转型模式二维定位图谱">
            <img src="../media/sunan-modes.webp" alt="苏南制造业四类数字化转型模式二维定位图谱" width="1600" height="895" decoding="async">
          </button>
          <figcaption>报告核心图谱 · 四类数字化转型模式的工艺复杂度与组织投入二维定位</figcaption>
        </figure>
      </section>
      ${renderEvidenceLinks([
        ['2026-12-23', '「南大数经人」公众号', '数智调研大赛获奖团队风采展示（一）｜特等奖：走进车间，读懂制造业数字化转型的“适用边界”', 'https://mp.weixin.qq.com/s/DXwEgxbGLPojtFarGjtUlw'],
        ['2026-12-11', '南京大学数经院官网', '数智长三角·创见未来｜第二届数智经济实践调研大赛决赛启幕', 'https://sdem.nju.edu.cn/ff/f4/c56991a851956/page.htm'],
      ])}
    `,
  },

  'suzhou-ai': {
    nav: [
      ['award-cert', '获奖证书'],
      ['official-links', '官网示范报道'],
    ],
    html: `
      <section id="award-cert" class="module">
        <h2>获奖证书与示范报道</h2>
        <figure class="media-figure chart-figure">
          <button type="button" class="lightbox-trigger" data-src="../media/cert-survey-2nd.webp" data-caption="首届数智经济实践调研大赛二等奖获奖证书（苏州智造创新实践队）">
            <img src="../media/cert-survey-2nd.webp" alt="首届数智经济实践调研大赛二等奖获奖证书" width="1200" height="847" decoding="async">
          </button>
          <figcaption>南京大学首届数智经济实践调研大赛二等奖获奖证书（2025.11）</figcaption>
        </figure>
      </section>
      ${renderEvidenceLinks([
        ['2025-09-28', '南京大学数经院官网', '首届数字经济实践调研大赛作品征集启动（示范展示“3、苏州智造创新实践队”）', 'https://sdem.nju.edu.cn/14/0e/c56973a791566/page.htm'],
      ])}
    `,
  },

  'regional-fieldwork': {
    nav: [['field-photos', '苏南与苏北走访实录']],
    html: `
      <section id="field-photos" class="module">
        <h2>五城跨区域走访现场实录</h2>
        <p class="module-intro">苏南高端制造与苏北智慧农业、整车焊装车间的跨区域现场实拍（点击放大）。</p>
        <div class="gallery-grid gallery-two">
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/sunan-trina.webp" data-caption="苏域数航团在常州天合光能实地调研合影">
              <img src="../media/sunan-trina.webp" alt="调研团队在常州天合光能合影" width="1400" height="787" decoding="async">
            </button>
            <figcaption>苏南样本 · 常州天合光能产业链协同调研</figcaption>
          </figure>
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/suyu-agri.webp" data-caption="苏北淮安丁集镇智慧温室大棚种植基地实地考察">
              <img src="../media/suyu-agri.webp" alt="苏北淮安丁集镇智慧农业温室大棚调研实景" width="1440" height="1080" decoding="async">
            </button>
            <figcaption>苏北样本 · 淮安丁集镇智慧农业温室种植基地</figcaption>
          </figure>
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/workshop.webp" data-caption="盐城悦达起亚汽车智能焊装车间生产线实地考察">
              <img src="../media/workshop.webp" alt="盐城悦达起亚汽车智能焊装车间生产线" width="1440" height="1080" decoding="async">
            </button>
            <figcaption>苏北样本 · 盐城悦达起亚智能焊装自动化生产线</figcaption>
          </figure>
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/field.webp" data-caption="苏州汇川技术数字工厂驾驶舱现场考察">
              <img src="../media/field.webp" alt="苏州汇川技术数字工厂驾驶舱现场考察" width="1500" height="844" decoding="async">
            </button>
            <figcaption>苏南样本 · 苏州数字工厂驾驶舱与产线看板</figcaption>
          </figure>
        </div>
      </section>
    `,
  },

  'suzhou-chips': {
    nav: [['chips-gallery', '半导体一线调研现场']],
    html: `
      <section id="chips-gallery" class="module">
        <h2>高新区集成电路企业调研现场</h2>
        <p class="module-intro">深入苏州高新区封测与芯片设计企业开展半结构化访谈与产线考察（点击放大）。</p>
        <div class="gallery-grid gallery-two">
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/chips-interview.webp" data-caption="团队成员与集成电路企业一线负责人开展现场访谈并核验评测表指标">
              <img src="../media/chips-interview.webp" alt="调研团队在半导体企业现场开展一线访谈" width="1440" height="959" decoding="async">
            </button>
            <figcaption>与半导体企业技术及管理负责人核验四维数字化评测指标</figcaption>
          </figure>
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/chips-huade.webp" data-caption="团队在苏州华锝半导体自动化先进封测中心合影">
              <img src="../media/chips-huade.webp" alt="调研团队在华锝半导体自动化先进封测中心合影" width="1440" height="831" decoding="async">
            </button>
            <figcaption>苏州华锝半导体 MEMS 先进封测中心实地调研</figcaption>
          </figure>
        </div>
      </section>
    `,
  },

  'mcm-2026': {
    nav: [
      ['weight-demo', '动态计分权重模拟器'],
      ['mcm-cert', '官方获奖证书'],
    ],
    html: `
      <section id="weight-demo" class="module interactive-panel" aria-labelledby="weights-title">
        <div class="panel-head">
          <h2 id="weights-title">动态计分权重交互模拟器</h2>
          <p>拖动下方滑块查看赛季推进过程中评委与观众权重的实时演变：首周评委占 40% 以兼顾大众热度，随后每周上调 4.5 个百分点，上限锁定在 80% 以保障决赛阶段的专业公正。</p>
        </div>
        <div class="voting-display">
          <div class="weight-readings" aria-live="polite">
            <div class="weight-pill judge">
              <span>评委专业权重</span>
              <strong id="judge-weight">40.0%</strong>
            </div>
            <div class="weight-pill phase">
              <span>当前赛程阶段</span>
              <strong id="stage-label">前期热度积累</strong>
            </div>
            <div class="weight-pill fan">
              <span>观众投票权重</span>
              <strong id="fan-weight">60.0%</strong>
            </div>
          </div>
          <div class="weight-track" aria-hidden="true">
            <div id="judge-share" class="judge-share"></div>
          </div>
          <div id="week-controls" class="week-controls">
            <label for="mcm-week">选择比赛周次 <output id="week-number" for="mcm-week">第 1 周</output></label>
            <input id="mcm-week" type="range" min="1" max="12" step="1" value="1">
            <div class="week-ticks" aria-hidden="true"><span>W1</span><span>W3</span><span>W5</span><span>W7</span><span>W9</span><span>W12</span></div>
          </div>
        </div>
        <p class="panel-note">注：此处动态演示论文第 3 节设计的权重演进公式 w(t) = min(0.40 + 0.045×(t−1), 0.80)；完整历史淘汰回放基于 34 季数据由 Python 模拟生成。</p>
      </section>
      <section id="mcm-cert" class="module">
        <h2>COMAP 官方获奖证书</h2>
        <figure class="media-figure chart-figure">
          <button type="button" class="lightbox-trigger" data-src="../media/cert-mcm-2026.webp" data-caption="2026 Mathematical Contest in Modeling Honorable Mention 证书">
            <img src="../media/cert-mcm-2026.webp" alt="2026 美国大学生数学建模竞赛 Honorable Mention 证书" width="1200" height="861" decoding="async">
          </button>
          <figcaption>2026 美国大学生数学建模竞赛（MCM）Honorable Mention 官方证书</figcaption>
        </figure>
      </section>
    `,
  },

  'student-union': {
    nav: [
      ['union-gallery', '学生会现场影像'],
      ['official-links', '官方报道与推文'],
    ],
    html: `
      <section id="union-gallery" class="module">
        <h2>组织建设与办赛现场</h2>
        <div class="gallery-grid gallery-two">
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/campus-levelup-group.webp" data-caption="2026–2027 团委学生会联合破冰暨 Level Up! 内训大合影">
              <img src="../media/campus-levelup-group.webp" alt="数字经济与管理学院团委学生会联合破冰暨内训大合影" width="1440" height="1079" decoding="async">
            </button>
            <figcaption>团委学生会联合破冰暨 Level Up! 骨干内训</figcaption>
          </figure>
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/campus-industry-comp.webp" data-caption="联合商学院承办南京大学第二届行业研究大赛决赛现场合影">
              <img src="../media/campus-industry-comp.webp" alt="南京大学第二届行业研究大赛决赛现场合影" width="1440" height="853" decoding="async">
            </button>
            <figcaption>承办南京大学第二届行业研究大赛决赛（覆盖 40+ 团队）</figcaption>
          </figure>
        </div>
      </section>
      ${renderEvidenceLinks([
        ['2026-10-30', '「南大数经人」公众号', '团学研活动日历上线！活动一屏掌握', 'https://mp.weixin.qq.com/s/qe1OBfCm5lrS3slP6Ovtdw'],
        ['2026-10-20', '「南大数经人」公众号', 'Level Up! 第二期｜推文、公文与策划案写作内训顺利开展（任夏君主讲 AI 审核四步法）', 'https://mp.weixin.qq.com/s/wnVq06L9OKGfdvI_dboYxw'],
        ['2026-07-19', '「南京大学学生会」公众号', '十佳基层学生会风采丨数字经济与管理学院：数智赋能开新局，五育并举筑青春', 'https://mp.weixin.qq.com/s/iCc2w_sKEus_GBsDd00YZw'],
        ['2025-12-03', '南京大学数经院官网', '“Level Up!”｜学院学生会开展内部培训活动（第八期）（任夏君联合主讲）', 'https://sdem.nju.edu.cn/37/1a/c56991a800538/page.htm'],
        ['2025-11-29', '「南大数经人」公众号', '心迹留声｜国奖专访第一辑（任夏君受访兼统稿）', 'https://mp.weixin.qq.com/s/7rXQouuTnfhZNm9mX46Eqw'],
      ])}
    `,
  },

  'peer-learning': {
    nav: [
      ['cfpl-gallery', '公开课实景'],
      ['official-links', '官网与官微报道'],
    ],
    html: `
      <section id="cfpl-gallery" class="module">
        <h2>朋辈帮扶公开课实景</h2>
        <div class="gallery-grid gallery-two">
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/lecture.webp" data-caption="任夏君在“乘风破浪”公开课黑板前推导多元微积分例题">
              <img src="../media/lecture.webp" alt="任夏君在黑板前讲解多元微积分" width="1500" height="1125" decoding="async">
            </button>
            <figcaption>微积分专题公开课板书推导现场</figcaption>
          </figure>
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/campus-cfpl-class.webp" data-caption="“乘风破浪 4.0”学业帮扶知识点梳理与考前串讲现场">
              <img src="../media/campus-cfpl-class.webp" alt="乘风破浪 4.0 线下公开课知识框架梳理现场" width="1440" height="1079" decoding="async">
            </button>
            <figcaption>结合往年题型梳理知识框架与复习思路</figcaption>
          </figure>
        </div>
      </section>
      ${renderEvidenceLinks([
        ['2026-04-27', '「南大数经人」公众号', '乘风破浪 3.0｜硬核提分！帮扶成绩单出炉', 'https://mp.weixin.qq.com/s/OHVB6DymM63tcWW2lnG8AA'],
        ['2025-12-15', '南京大学数经院官网', '“追光而行，奋进未来”励志成长坐标主题班会成功举办（引述“帮扶的不只是分数，更是信心与方法”）', 'https://sdem.nju.edu.cn/3a/dc/c56991a801500/page.htm'],
        ['2025-11-29', '南京大学数经院官网', '乘风破浪 3.0｜期中辅导效果直击，听听同学们的真实反馈', 'https://sdem.nju.edu.cn/35/c2/c56991a800194/page.htm'],
        ['2025-11-05', '南京大学数经院官网', '乘风破浪 3.0｜以知识为舟，以奉献为桨——志愿者在行动', 'https://sdem.nju.edu.cn/2b/82/c56991a797570/page.htm'],
      ])}
    `,
  },

  'peer-mentoring': {
    nav: [['official-links', '书院与学院官方报道']],
    html: renderEvidenceLinks([
      ['2026-08-27', '「南京大学健雄书院」公众号', '朋辈同行，引航新途｜健雄书院 2026 级朋辈导师风采展示第二期', 'https://mp.weixin.qq.com/s/6d_CzKioDPdrEtKH3tMyNw'],
      ['2026-04-17', '「南京大学健雄书院」公众号', '拥抱智能时代，共赴数字未来——数字经济与管理学院学科宣讲会顺利举办', 'https://mp.weixin.qq.com/s/tjYOqoQJPkQV5XDkbNs5ZA'],
      ['2025-10-09', '南京大学数经院官网', '数智引航·逐梦未来｜数字经济与管理学院新生入学教育活动圆满举行（本科生代表任夏君发言）', 'https://sdem.nju.edu.cn/19/ae/c56973a793006/page.htm'],
    ]),
  },

  'campus-governance': {
    nav: [
      ['gov-gallery', '文体与节俗活动实景'],
      ['official-links', '相关官方报道'],
    ],
    html: `
      <section id="gov-gallery" class="module">
        <h2>跨院文体、校运会与节俗活动实景</h2>
        <div class="gallery-grid gallery-two">
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/campus-sport-team.webp" data-caption="南京大学第 66 届田径运动会数字经济与管理学院代表队合影">
              <img src="../media/campus-sport-team.webp" alt="南京大学第 66 届校运会数经院代表队合影" width="1440" height="1080" decoding="async">
            </button>
            <figcaption>第 66 届校运会入场式方阵与参赛运动员合影</figcaption>
          </figure>
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/campus-concert.webp" data-caption="“芯数同行·乘风去”两院联合毕业歌会礼堂现场">
              <img src="../media/campus-concert.webp" alt="芯数同行两院联合毕业歌会现场" width="1440" height="722" decoding="async">
            </button>
            <figcaption>“芯数同行·乘风去”两院联合毕业歌会现场</figcaption>
          </figure>
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/campus-dongzhi.webp" data-caption="“饺香迎冬至·指尖包暖意”冬至包饺子活动现场">
              <img src="../media/campus-dongzhi.webp" alt="任夏君在冬至包饺子活动现场" width="1118" height="728" decoding="async">
            </button>
            <figcaption>冬至包饺子与师生互动现场</figcaption>
          </figure>
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/campus-gala-5colleges.webp" data-caption="“五彩星河夜”五院联合迎新晚会全景合影">
              <img src="../media/campus-gala-5colleges.webp" alt="五彩星河夜五院联合迎新晚会合影" width="1440" height="960" decoding="async">
            </button>
            <figcaption>“五彩星河夜”首届五院联合迎新晚会大合影</figcaption>
          </figure>
        </div>
      </section>
      ${renderEvidenceLinks([
        ['2025-12-26', '「南大数经人」公众号', '秋日竞逐，赛场挥毫｜数字经济与管理学院校运会风采回顾', 'https://mp.weixin.qq.com/s/EBFy5txHAEQUfO2NmZsA3w'],
        ['2025-12-24', '「南大数经人」公众号', '五彩星河夜｜聚光灯外，他们用十天时间编织成星河之上的梦', 'https://mp.weixin.qq.com/s/HrTXqSZjTEK_zmwNkFCgWw'],
        ['2025-12-22', '「南大数经人」公众号', '饺香冬至日，温情暖人心——冬至包饺子活动圆满落幕', 'https://mp.weixin.qq.com/s/i2I2yviHgTa9-L6V02jVig'],
      ])}
    `,
  },

  'wuxi-admissions': {
    nav: [['wuxi-gallery', '无锡新生见面会现场']],
    html: `
      <section id="wuxi-gallery" class="module">
        <h2>无锡新生见面会实景</h2>
        <div class="gallery-grid gallery-two">
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/campus-wuxi-host.webp" data-caption="任夏君作为无锡地区理事长主持 2025 级无锡新生见面会">
              <img src="../media/campus-wuxi-host.webp" alt="任夏君主持无锡新生见面会" width="1440" height="961" decoding="async">
            </button>
            <figcaption>在鼓楼校区南教学楼主持见面会并分享大学规划</figcaption>
          </figure>
          <figure class="media-figure">
            <button type="button" class="lightbox-trigger" data-src="../media/wuxi-meetup.webp" data-caption="南京大学 2025 级无锡籍本科新生见面会师生合影">
              <img src="../media/wuxi-meetup.webp" alt="南京大学无锡新生见面会合影" width="1500" height="1125" decoding="async">
            </button>
            <figcaption>无锡籍新生、招生组老师与招协志愿者合影</figcaption>
          </figure>
        </div>
      </section>
    `,
  },

  'community-service': {
    nav: [['official-links', '官网报道']],
    html: renderEvidenceLinks([
      ['2025-10-27', '南京大学数经院官网', '茱萸寄情，暖阳相伴｜重阳敬老志愿服务活动顺利开展（26 张现场实拍）', 'https://sdem.nju.edu.cn/27/6e/c56991a796526/page.htm'],
    ]),
  },
};
