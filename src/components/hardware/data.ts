export interface TimelineEntry {
  year: string;
  title: string;
  person: string;
  significance: string;
  citation: string;
  starred: boolean;
}

export const timelineData: TimelineEntry[] = [
  { year: "1931", title: "首台电子显微镜", person: "Knoll & Ruska（柏林工大）", significance: "开启电子显微学纪元", citation: "L1", starred: true },
  { year: "1933", title: "首台 TEM 突破光学衍射极限", person: "E. Ruska", significance: "证明电子波长短可突破光学极限", citation: "L1", starred: false },
  { year: "1939", title: "首台商用 TEM", person: "Siemens & Halske", significance: "电子显微学从实验室走向工业", citation: "—", starred: false },
  { year: "1947", title: "Scherzer 定理", person: "O. Scherzer", significance: "为后续 50 年像差校正奠定理论边界", citation: "L2", starred: true },
  { year: "1960s", title: "LaB6 电子源替代 W 灯丝", person: "A. N. Broers 等", significance: "电子源进入第二代，亮度提升 5–10×", citation: "L3", starred: true },
  { year: "1970s", title: "首台 STEM 与冷场发射枪", person: "A. V. Crewe", significance: "STEM 成像与冷场发射诞生", citation: "L4", starred: true },
  { year: "1980s", title: "首台 Schottky FEG TEM", person: "—", significance: "电子源进入第三代，成为后来主流配置", citation: "L5", starred: false },
  { year: "1995", title: "首台物镜 Cs 校正器", person: "Haider, Rose, Urban", significance: "像差校正从理论进入实验", citation: "L2", starred: true },
  { year: "1997", title: "首台商业化 Cs 校正 STEM", person: "Krivanek, Dellby", significance: "STEM 像差校正商业化", citation: "L6", starred: true },
  { year: "1998", title: "首台 Cs 校正 TEM", person: "Haider 等", significance: "TEM 像差校正商业化", citation: "L2", starred: true },
  { year: "2001", title: "STEM 首次突破 1 Å 分辨率", person: "Krivanek 等", significance: "亚埃时代前奏", citation: "L7", starred: true },
  { year: "2002", title: "首台商用 Cs 校正 TEM", person: "Kabius, Haider 等", significance: "材料科学进入 Cs 校正实用阶段", citation: "L8", starred: true },
  { year: "2005", title: "FEI Titan TEM 平台发布", person: "FEI", significance: "高端分析 TEM 的模块化平台时代", citation: "—", starred: false },
  { year: "2008", title: "亚埃分辨率时代开启", person: "O'Keefe 等", significance: "原子分辨成像成为常规能力", citation: "L9", starred: true },
  { year: "2009", title: "JEOL ARM200F 发布", person: "JEOL", significance: "日本厂商进入球差校正高端市场", citation: "—", starred: false },
  { year: "2012", title: "首台单色器 STEM 实现 30 meV", person: "Krivanek 等", significance: "EELS 进入 meV 时代", citation: "L10", starred: true },
  { year: "2013", title: "DED 商用化", person: "Gatan, FEI", significance: "直接电子探测器开启冷冻电镜分辨率革命", citation: "L11", starred: true },
  { year: "2014", title: "JEOL ARM300F / GRAND ARM", person: "JEOL", significance: "300 kV 球差校正 TEM 商用成熟", citation: "—", starred: false },
  { year: "2016", title: "Cc+Cs 双校正器 TEM", person: "Linck, Haider, Rose 等", significance: "低电压原子分辨用于束敏感材料", citation: "L12", starred: true },
  { year: "2019", title: "Nion HERMES 4.2 meV EELS", person: "Krivanek 等", significance: "振动/声子谱学成为可能", citation: "L13", starred: true },
  { year: "2022", title: "4D-STEM + 像素探测器成为标配", person: "—", significance: "四维数据采集进入主流", citation: "L14", starred: true },
  { year: "2024–2026", title: "AI 自主实验成为产业热点", person: "Botifoll, Kalinin 等", significance: "TEM 从手动仪器走向自主代理", citation: "L15 / G7", starred: true },
];

export interface ModuleData {
  id: string;
  number: string;
  titleCn: string;
  titleEn: string;
  icon: string;
  statusConclusion: string;
  sections: ModuleSection[];
}

export interface ModuleSection {
  type: "paragraph" | "table" | "figures" | "products" | "trend" | "heading";
  content?: string;
  table?: { headers: string[]; rows: string[][] };
  figures?: { name: string; institution: string; contribution: string }[];
  products?: string[];
}

export const modulesData: ModuleData[] = [
  {
    id: "electron-source",
    number: "01",
    titleCn: "电子源",
    titleEn: "Electron Source",
    icon: "/icon-electron-source.svg",
    statusConclusion: "电子源是 TEM 分辨率的首要瓶颈之一。当前主流配置为 Schottky FEG（热场发射枪），高端研究平台逐步采用 Cold FEG（冷场发射枪）以获得更高亮度与相干性。四代的演进使亮度跨越 3 个数量级，能量发散从 2.5 eV 降至 0.2 eV。",
    sections: [
      { type: "heading", content: "演进过程与关键指标" },
      {
        type: "table",
        table: {
          headers: ["代际", "类型", "亮度（A·cm⁻²·sr⁻¹）", "能量发散 ΔE", "寿命", "交叉斑直径", "引用"],
          rows: [
            ["第一代", "W 灯丝", "~10¹⁰", "≈ 2.5 eV", "~100 h", ">105 nm", "L3, L5"],
            ["第二代", "LaB6", "~5×10¹¹", "≈ 1.5 eV", "~1000 h", "—", "L3, L5"],
            ["第三代", "Schottky FEG", "~5×10¹²", "0.5–0.7 eV", ">5000 h", "—", "L5, L17"],
            ["第四代", "Cold FEG", "~10¹³", "0.2–0.3 eV", "—", "—", "L5, L17, L18"],
          ],
        },
      },
      { type: "paragraph", content: "W 灯丝：1930s 起使用，结构简单、成本低，但亮度与相干性最差 [L3][L5]。LaB6：1960s 引入，单晶六硼化镧阴极工作温度 1500°C，亮度提升 5–10×，寿命延长 10× [L3][L5]。Schottky FEG：1980s 商用化，ZrO/W 涂层尖端实现热辅助场发射，是目前最广泛配置的标准源 [L5][L17]。Cold FEG：纯 W 尖室温场发射，亮度与相干性最优，但稳定性较差且需 10⁻¹¹ Torr 超高真空 [L5][L17][L18]。" },
      { type: "heading", content: "代表产品" },
      {
        type: "products",
        products: [
          "Schottky FEG：Thermo Fisher Titan/Spectra 系列、多数 JEOL TEM 标准配置",
          "Cold FEG：JEOL ARM200F/300F/NeoARM200CF、Hitachi HF-3300/5000",
          "LaB6 纳米针尖：研究阶段 [L16]",
        ],
      },
      {
        type: "trend",
        content: "向更高亮度、更低能量发散、更高相干性的方向发展。LaB6 纳米线/纳米针尖作为低成本高亮度源正在复兴；CFEG 与激光驱动超快电子源结合催生了超快 TEM（UTEM）新分支 [L18]。",
      },
    ],
  },
  {
    id: "lens-corrector",
    number: "02",
    titleCn: "磁透镜系统与球差校正器",
    titleEn: "Magnetic Lens & Cs-Corrector",
    icon: "/icon-lens.svg",
    statusConclusion: "球差校正器已成为高端 TEM/STEM 的标准配置，使点分辨率从 ~0.2 nm 推进至 <0.05 nm（亚埃）。Cc+Cs 双校正器进一步突破低电压（<80 kV）原子分辨极限。",
    sections: [
      { type: "heading", content: "演进过程" },
      { type: "paragraph", content: "1947：Scherzer 证明旋转对称电子透镜的球差不可通过简单透镜设计消除——为后续 50 年探索设定了理论边界 [L2]。1995：Haider 与 Rose 基于六极校正器方案，首次在 FEI CM200 上实现 Cs 校正 [L2]。1997–1999：Krivanek 与 Dellby 实现四极-八极校正器，首次商业 Cs 校正 STEM [L6]。1998：Haider 等发表首台 Cs 校正 TEM（Nature）[L2][L8]。2001：Krivanek 等首次实现 <1 Å STEM 分辨率 [L7]。2008：O'Keefe 在 TEAM 项目中实现 0.5 Å 分辨率 [L9]。2016：Linck 等实现 Cc+Cs 双校正器 TEM（20–80 kV）[L12]。" },
      { type: "heading", content: "关键人物" },
      {
        type: "figures",
        figures: [
          { name: "Harald Rose", institution: "Ulm / Darmstadt", contribution: "提出六极与四极-八极校正器理论框架" },
          { name: "Maximilian Haider", institution: "CEOS", contribution: "1998 年首台 Cs 校正 TEM 实现者" },
          { name: "Ondrej Krivanek", institution: "Nion", contribution: "1997 年首台 Cs 校正 STEM 实现者" },
          { name: "Knut Urban", institution: "Jülich", contribution: "与 Haider 合作完成 TEAM 项目" },
        ],
      },
      { type: "heading", content: "关键指标" },
      {
        type: "table",
        table: {
          headers: ["参数", "无校正", "Cs 校正 TEM", "Cc+Cs 双校正"],
          rows: [
            ["点分辨率", "~0.2–0.3 nm", "<0.05 nm（亚埃）", "<0.05 nm @ 20–80 kV"],
            ["信息极限", "受 Cs 限制", "受信息传递限制", "受 Cc 与 Cs 同时限制"],
            ["适用电压", "200–300 kV", "200–300 kV", "20–80 kV（束敏感材料）"],
            ["代表文献", "—", "L2, L8, L9", "L12"],
          ],
        },
      },
      { type: "heading", content: "代表产品" },
      {
        type: "products",
        products: [
          "CEOS：为 FEI/JEOL/Hitachi 提供 Cs/Cc 校正器模块",
          "Nion：专用于低电压 STEM 与单色器，2023 年实现 0.1 nm @ 60 kV",
          "JEOL：自研 12 极校正器（ARM300F GRAND ARM 系列）",
        ],
      },
      {
        type: "trend",
        content: "从单纯 Cs 校正走向 Cc+Cs 双校正；低电压（<80 kV）原子分辨用于束敏感材料（2D 材料、有机分子筛等）；像差校正器已成为高端 TEM 标准配置。",
      },
    ],
  },
  {
    id: "monochromator",
    number: "03",
    titleCn: "单色器",
    titleEn: "Monochromator",
    icon: "/icon-monochromator.svg",
    statusConclusion: "单色器通过速度选择器或 Ω 型滤波器压缩入射束能量展宽，使 EELS 能量分辨率从 eV 量级进入 meV 量级，实现原子尺度的红外光谱学。2019 年 Nion HERMES 达到 4.2 meV，为当前世界纪录。",
    sections: [
      { type: "heading", content: "演进过程" },
      {
        type: "table",
        table: {
          headers: ["年份", "里程碑", "能量分辨", "引用"],
          rows: [
            ["2003", "反卷积替代单色器方案", "~300 meV", "L21"],
            ["2005", "单色器 TEM 商用化初期", "~100 meV", "L22"],
            ["2009", "高能量分辨单色器用于 Cs 校正 STEM", "~10 meV", "L23"],
            ["2013", "单色器 STEM 实现 30 meV 原子尺寸探针", "30 meV", "L10"],
            ["2018", "FEI Titan 单色器优化", "40 meV", "L25"],
            ["2019", "Nion HERMES 单色器 STEM", "4.2 meV（世界纪录）", "L13"],
            ["2021", "同位素分辨 EELS", "~6 meV", "L26"],
          ],
        },
      },
      { type: "heading", content: "关键指标" },
      {
        type: "table",
        table: {
          headers: ["配置", "典型能量分辨 ΔE", "主要应用"],
          rows: [
            ["无单色器 + Schottky FEG", "0.5–0.7 eV", "常规 EELS、元素分析"],
            ["无单色器 + Cold FEG", "0.2–0.3 eV", "高分辨 EELS、精细结构"],
            ["单色器 + Schottky FEG", "10–100 meV", "价带电子结构、低损区分析"],
            ["单色器 + Cold FEG", "<10 meV（最佳 4.2 meV）", "振动谱学、声子谱学、同位素分辨"],
          ],
        },
      },
      { type: "heading", content: "代表产品" },
      {
        type: "products",
        products: [
          "Nion HERMES：专用于超低能量分辨 STEM-EELS，当前世界纪录保持者",
          "FEI/Thermo Fisher Titan 单色器：Ω 型单色器集成",
          "JEOL 高端 ARM 系列：可选配单色器",
        ],
      },
      {
        type: "trend",
        content: "能量分辨已从 eV 量级进入 meV 量级。单色器与冷场发射枪的组合成为获得 <10 meV 分辨率的关键。向原子尺度的振动光谱学演进。",
      },
    ],
  },
  {
    id: "detector",
    number: "04",
    titleCn: "探测器",
    titleEn: "Detector",
    icon: "/icon-detector.svg",
    statusConclusion: "探测器技术经历了胶片 → CCD → 直接电子探测器（DED）→ 像素探测器四代跃迁。DED 已全面替代 CCD 成为高端 TEM 标配；4D-STEM 探测器向更大面积、更高帧率、更高动态范围发展。",
    sections: [
      { type: "heading", content: "演进过程" },
      {
        type: "table",
        table: {
          headers: ["代际", "技术", "核心特征", "局限性", "引用"],
          rows: [
            ["胶片时代", "感光胶片", "1930s–1990s，记录衍射花样", "DQE 低，无法实时数字化", "—"],
            ["CCD 时代", "闪烁体 + 光纤耦合", "1990s–2010s，数字化成像", "点扩散函数退化，间接转换", "—"],
            ["DED 时代", "直接电子探测", "2010s–，电子计数模式", "需高真空、高帧率存储", "L11"],
            ["像素探测器", "像素化直接探测", "2020s–，4D-STEM 核心", "数据量巨大", "L14"],
          ],
        },
      },
      { type: "heading", content: "直接电子探测器代表产品" },
      {
        type: "table",
        table: {
          headers: ["产品", "厂商", "特点", "引用"],
          rows: [
            ["K2 Summit / K3", "Gatan", "电子计数模式，DQE 接近理想值，K3 帧率 400 fps", "L11, L27"],
            ["Falcon II/III/4", "FEI/Thermo Fisher", "集成于 TEM 柱内，滚动快门 + 计数模式", "L11, L28"],
            ["EMPAD", "康奈尔大学", "128×128 像素、1000 fps 像素化 DED，开创 4D-STEM", "L14"],
            ["Medipix3 / Merlin / TIMEPIX", "CERN", "用于 4D-STEM 与电子衍射，高帧率像素计数", "L14, L29"],
            ["KITE", "—", "高帧率高计数率像素化 ASIC（4D-STEM 专用）", "L29"],
          ],
        },
      },
      { type: "paragraph", content: "4D-STEM：像素化探测器记录会聚束电子衍射（CBED）全图，生成四维数据集（probe position × diffraction pattern），用于电子叠层成像（Ptychography）、应变测量（Strain Mapping）、差分相位衬度（DPC / iDPC）、虚拟探测器成像（Virtual Detector）。" },
      {
        type: "trend",
        content: "DED 已全面替代 CCD 成为高端 TEM 标配；4D-STEM 探测器向更大面积（>512×512）、更高帧率（>10 kHz）、更高动态范围发展；AI 实时处理 4D-STEM 数据流成为新方向。",
      },
    ],
  },
  {
    id: "holder",
    number: "05",
    titleCn: "样品杆与原位硬件",
    titleEn: "Specimen Holders & In-situ Hardware",
    icon: "/icon-holder.svg",
    statusConclusion: "原位（In-situ）TEM 允许在真实工作条件（热、电、力、流体、气氛）下观测材料动态过程。MEMS 芯片集成多场耦合（热-电-力-流体）已成为主流技术路线。",
    sections: [
      { type: "heading", content: "各类原位样品杆" },
      {
        type: "table",
        table: {
          headers: ["类型", "原理", "温度 / 条件范围", "典型应用", "引用"],
          rows: [
            ["加热杆", "W 丝或 MEMS 芯片加热器", ">1000°C", "相变、烧结、催化", "L30"],
            ["电学杆", "集成微电极", "室温–高温", "原位电化学、电池充放电", "L31"],
            ["力学杆", "纳米压痕 / 拉伸机构", "室温–高温", "变形机制、断裂", "L31"],
            ["液体杆", "MEMS 芯片封闭液体池", "室温", "液相结晶、电化学反应", "L32"],
            ["气体杆", "差分泵气体池", "可控气压", "气相催化、腐蚀", "L32"],
            ["冷冻杆", "液氮 / 液氦冷却", "–180°C ~ 室温", "冷冻电镜、束敏感样品", "—"],
            ["倾转断层杆", "双倾 / 多轴倾转", "室温–低温", "电子断层三维重构", "—"],
          ],
        },
      },
      { type: "paragraph", content: "加热杆：基于 MEMS 芯片的加热器升温速率可达 10⁶ °C/s（超快加热），温控精度 <1°C [L30]。电学杆：电极间隙可小至数十纳米，适合单个纳米线/纳米颗粒的实时电学测量 [L31]。液体杆：液体池厚度 50–500 nm，通过电子束透明窗（SiNₓ 膜）封闭 [L32]。" },
      {
        type: "trend",
        content: "MEMS 芯片集成多场耦合（热-电-力-流体）成为主流；液体池 TEM 向可控流速与电化学反应拓展；ETEM 向更高气压（接近大气压）与更快时间分辨发展。",
      },
    ],
  },
  {
    id: "vacuum",
    number: "06",
    titleCn: "真空、物镜环境与 ETEM",
    titleEn: "Vacuum, Objective Lens Environment & ETEM",
    icon: "/icon-vacuum.svg",
    statusConclusion: "TEM 柱体需维持 10⁻⁵–10⁻⁸ Torr 高真空。物镜极靴的设计决定了样品区的空间与磁场环境。环境 TEM（ETEM）通过差分泵系统在样品区维持可控气压（mbar 级），实现气-固反应的原位观测。",
    sections: [
      { type: "heading", content: "物镜环境与 Lorentz 模式" },
      { type: "paragraph", content: "标准物镜极靴：强磁场（~2 T）约束在极靴间隙，样品处于强磁场中——适合常规成像但不适合磁性样品。Lorentz 模式：通过关闭物镜、使用专用 Lorentz 极靴或物镜 mini-lens 将样品移出强磁场区，观测磁畴结构。JEOL FHP2 极靴：ARM300F2 采用的新型极靴，优化了大立体角 EDS 探测，同时保持高分辨能力。" },
      { type: "heading", content: "环境 TEM（ETEM）" },
      {
        type: "table",
        table: {
          headers: ["时期", "发展", "引用"],
          rows: [
            ["1990s–2000s", "FEI 基于 Tecnai 平台开发 ETEM；Hitachi 开发 300 kV ETEM", "L33"],
            ["2010s", "FEI Titan ETEM G2（2015）成为催化研究标准平台", "L33, L34"],
            ["2020s", "向更高气压、更快时间分辨、多气氛控制发展", "—"],
          ],
        },
      },
      { type: "paragraph", content: "原理：通过多级差分泵（Differential Pumping）在样品区维持 mbar 级气压，其余柱体保持高真空。应用：催化反应、氧化/还原、气相沉积、腐蚀等气-固界面过程的原位观测 [L33][L34]。" },
      {
        type: "trend",
        content: "ETEM 向更高气压（接近大气压）、更快时间分辨、多气氛/多温度耦合控制发展；Lorentz TEM 向矢量场成像（differential phase contrast）与低电压优化发展。",
      },
    ],
  },
  {
    id: "automation",
    number: "07",
    titleCn: "自动化与 AI",
    titleEn: "Automation & Artificial Intelligence",
    icon: "/icon-ai.svg",
    statusConclusion: "AI 与自动化正在重塑 TEM 的操作范式：从专家手动对准到自动校准，再到 recipe 驱动的无人值守批量计量，最终走向 AI 实时决策的自主实验（autonomous experiment）。半导体工业是这一趋势的最大推手。",
    sections: [
      { type: "heading", content: "演进层次" },
      {
        type: "table",
        table: {
          headers: ["层次", "描述", "代表技术 / 产品", "引用"],
          rows: [
            ["L1 自动校准", "CNN 实现聚光镜光阑自动对准，精度媲美专家", "Grossetête 等（2024）", "L38"],
            ["L2 Recipe 驱动", "预设 recipe 实现无人值守批量成像与计量", "Metrios DX 系列", "G7"],
            ["L3 智能分析", "自动晶体结构识别、界面分析、4D-STEM 数据压缩", "Leitherer 等；Ophus 等", "L39, L40"],
            ["L4 自主实验", "AI 实时决定下一探测位置，闭环 STEM 实验", "Kalinin 等（2021, 2023）", "L40, L41"],
          ],
        },
      },
      { type: "heading", content: "落地案例：Metrios 自动化计量 TEM（G7）" },
      { type: "paragraph", content: "Thermo Scientific Metrios DX 系列是专为半导体计量/检测设计的自动化 TEM/STEM 系统 [G7]。核心目标：提高易用性和通量（throughput），实现 press play and walk away 的自动化数据收集。" },
      { type: "paragraph", content: "Recipe 驱动工作流：通过 Metrios Recipe Editor 构建采集配方（导航 → 对准 → 成像 → 计量 → EDS），支持表达式实现活动间数据传递，支持逻辑控制（If-Else、Repeat、Sequence Fault Handling）。典型在线采集配方：Tool Setup → Low Mag Tracking → Auto Eucentric Height → Mid Mag Tracking + AZA → Final Image Acquisition → STEM Acquisition → Finishing Reset。" },
      { type: "paragraph", content: "Autofunctions：TEM（AutoFocus Beam Tilt、Auto Eucentric Height、Align Zone Axis、Center Beam）、STEM（STEM Auto Eucentric Height、STEM Auto Focus、STEM AZA、OptiSTEM）。DCF I：漂移校正。APM（Automated Performance Monitor）：自动验证显微镜状态是否满足规格和计量精度要求，检查十余项关键对准和性能指标，输出 HTML 报告 [G7]。" },
      { type: "paragraph", content: "导航方式：Stage（机械台）、Piezo-stage（压电台）、Image Shift（TEM）/ Beam Shift（STEM）。作业模式：Fully Automated Job（全自动）、Guided Job（分步引导）、Multi-Pass Job（多轮）、FIT（Flexible Image Taker，半自动）。数据管理：Microscope Data Services（MDS）数据库集中管理图像、计量结果、配方、作业信息；支持离线计量 [G7]。" },
      { type: "heading", content: "AI 在 TEM 中的其他应用" },
      { type: "paragraph", content: "自动晶体结构识别：Leitherer 等（2023）使用 AI 自动识别晶体结构 [L39]。4D-STEM 实时压缩与特征提取：Kalinin 等（2022）综述机器学习在 STEM 中的应用 [L40]。自主实验（Autonomous Experiment）：Kalinin 等（2021, 2023）实现闭环 STEM 实验，AI 实时决定下一探测位置 [L40][L41]。" },
      {
        type: "trend",
        content: "从辅助工具走向自主代理；大模型（LLM）与多模态 AI 整合 TEM 图像-谱学-衍射数据；云端协同与远程自动化运维。半导体工业将继续推动 recipe 驱动计量 TEM 的标准化与普及。",
      },
    ],
  },
  {
    id: "vendor",
    number: "08",
    titleCn: "厂商机型图谱",
    titleEn: "Vendor Product Landscape",
    icon: "/icon-vendor.svg",
    statusConclusion: "全球 TEM 市场由 Thermo Fisher（原 FEI）、JEOL、Hitachi 三大厂商主导，Nion、Tescan、CEOS 在细分赛道（低电压 STEM、4D-STEM、校正器模块）占据优势。",
    sections: [
      { type: "heading", content: "主要厂商代表机型" },
      {
        type: "table",
        table: {
          headers: ["厂商", "关键机型", "发布年份", "核心特征", "引用"],
          rows: [
            ["Thermo Fisher", "Titan TEM 平台", "2005", "300 kV，集成 FEG + 单色器 + Cs 校正接口", "—"],
            ["Thermo Fisher", "Titan Krios G2 Cryo-TEM", "2011", "冷冻电镜旗舰，300 kV，autoloader", "—"],
            ["Thermo Fisher", "Spectra Ultra S/TEM", "2021", "300 kV，双校正器，高端分析", "—"],
            ["Thermo Fisher", "Metrios DX", "—", "200 kV 自动化计量 TEM，recipe 驱动", "G7"],
            ["JEOL", "JEM-ARM200F", "2009", "200 kV，球差校正 + CFEG，TEM 0.19 nm", "—"],
            ["JEOL", "JEM-ARM300F（GRAND ARM）", "2014", "300 kV，自研 12 极校正器，TEM 0.05 nm", "—"],
            ["JEOL", "JEM-ARM300F2（GRAND ARM2）", "2020", "新一代 FHP2 极靴，大立体角 EDS", "—"],
            ["JEOL", "JEM-NeoARM200CF", "2026", "最新 CFEG 球差校正平台", "—"],
            ["Hitachi", "HF-3300", "2006/2008", "300 kV 冷场发射 TEM", "—"],
            ["Hitachi", "HD-2700", "2006", "球差校正专用 STEM，首台原子分辨 SE-STEM", "—"],
            ["Hitachi", "HF-5000", "2015", "60–200 kV 球差校正 TEM/STEM", "—"],
            ["Nion", "UltraSTEM / HERMES", "2010s–", "专用于低电压 STEM 与单色器", "—"],
            ["Tescan", "TENSOR", "2020s", "4D-STEM 专用 TEM，集成像素探测器", "—"],
            ["CEOS", "—", "1998–", "不整机销售，提供 Cs/Cc 校正器模块", "L2"],
          ],
        },
      },
      { type: "heading", content: "定位对比" },
      {
        type: "table",
        table: {
          headers: ["维度", "Thermo Fisher", "JEOL", "Hitachi", "Nion", "Tescan"],
          rows: [
            ["优势领域", "冷冻电镜、生物、工业计量", "材料科学、球差校正 TEM", "冷场发射、SE-STEM", "低电压 STEM、单色器", "4D-STEM"],
            ["电子源", "Schottky FEG 为主", "CFEG 为主", "CFEG", "CFEG", "Schottky FEG"],
            ["校正器", "CEOS 合作", "自研", "CEOS 合作", "自研", "—"],
            ["特色配置", "Autoloader、MDS 数据管理", "大立体角 EDS", "SE 探测器", "HERMES 单色器", "集成像素探测器"],
            ["自动化", "Metrios（recipe 驱动）", "JEOL 自动功能", "—", "—", "—"],
          ],
        },
      },
    ],
  },
];

export const crossRefData = [
  { module: "电子源（W/LaB6/FEG/CFEG）", docs: "无直接对应", technique: "需独立撰写" },
  { module: "磁透镜与 Cs 校正器", docs: "无直接对应", technique: "需独立撰写" },
  { module: "单色器", docs: "无直接对应", technique: "需独立撰写" },
  { module: "探测器（CCD→DED→像素探测器）", docs: "无直接对应", technique: "需独立撰写" },
  { module: "样品杆与原位硬件", docs: "无直接对应", technique: "需独立撰写" },
  { module: "真空与物镜环境、ETEM", docs: "无直接对应", technique: "需独立撰写" },
  { module: "自动化与 AI", docs: "G7 Metrios 自动化计量 TEM 培训文档", technique: "技术页「AI 自动化」、应用页「半导体与工业计量」" },
  { module: "冷冻电镜硬件", docs: "G1–G6 中 cryo-EM 相关摘要", technique: "技术页「Cryo-EM/ET」、应用页「软物质与生物」" },
];

export interface ReferenceEntry {
  id: string;
  title: string;
  author: string;
  year: string;
  journal: string;
  citations: string;
  starred: boolean;
}

export const referencesData: ReferenceEntry[] = [
  { id: "L1", title: "The development of the electron microscope and of electron microscopy", author: "E Ruska", year: "1987", journal: "Rev. Mod. Phys.", citations: "571", starred: true },
  { id: "L2", title: "Developments of aberration correction systems for current and future requirements", author: "M Haider 等", year: "2008", journal: "Springer", citations: "—", starred: true },
  { id: "L3", title: "Electron Sources (TEM textbook chapter)", author: "DB Williams, CB Carter", year: "2009", journal: "Springer", citations: "35", starred: false },
  { id: "L4", title: "首台 STEM 与 CFEG", author: "A.V. Crewe", year: "1970s", journal: "—", citations: "—", starred: false },
  { id: "L5", title: "EELS in the TEM", author: "RF Egerton, M Malac", year: "2005", journal: "J. Electron Spectrosc.", citations: "145", starred: true },
  { id: "L6", title: "Ultramicroscopy", author: "OL Krivanek, N Dellby, AR Lupini", year: "1999", journal: "Ultramicroscopy", citations: "—", starred: false },
  { id: "L7", title: "STEM <1 Å", author: "多源综述", year: "2001", journal: "—", citations: "—", starred: false },
  { id: "L8", title: "First application of a spherical-aberration corrected TEM in materials science", author: "B Kabius 等", year: "2002", journal: "J. Electron Microsc.", citations: "46", starred: true },
  { id: "L9", title: "Seeing atoms with aberration-corrected sub-Ångström electron microscopy", author: "MA O'Keefe", year: "2008", journal: "Ultramicroscopy", citations: "76", starred: true },
  { id: "L10", title: "Monochromated STEM with a 30 meV-wide, atom-sized electron probe", author: "OL Krivanek 等", year: "2013", journal: "Microscopy", citations: "172", starred: true },
  { id: "L11", title: "Quantitative characterization of electron detectors for TEM", author: "AI Ruskin 等", year: "2013", journal: "J. Struct. Biol.", citations: "290", starred: true },
  { id: "L12", title: "Chromatic aberration correction for atomic resolution TEM imaging from 20 to 80 kV", author: "M Linck 等", year: "2016", journal: "Phys. Rev. Lett.", citations: "186", starred: true },
  { id: "L13", title: "Progress in ultrahigh energy resolution EELS", author: "OL Krivanek 等", year: "2019", journal: "Ultramicroscopy", citations: "233", starred: true },
  { id: "L14", title: "Detectors—The ongoing revolution in STEM", author: "I MacLaren 等", year: "2020", journal: "APL Mater.", citations: "97", starred: true },
  { id: "L15", title: "Machine learning in scanning transmission electron microscopy", author: "SV Kalinin 等", year: "2022", journal: "Nat. Rev. Mater.", citations: "244", starred: false },
  { id: "L16", title: "A stable LaB6 nanoneedle field-emission point electron source", author: "S Tang 等", year: "2021", journal: "Nanoscale", citations: "66", starred: false },
  { id: "L17", title: "Electron Source Fundamentals", author: "Thermo Fisher Scientific", year: "2023", journal: "Blog", citations: "—", starred: false },
  { id: "L18", title: "Development of a high brightness ultrafast TEM based on a laser-driven CFEG", author: "F Houdellier 等", year: "2018", journal: "Ultramicroscopy", citations: "188", starred: true },
  { id: "L19", title: "Performances of an 80–200 kV microscope employing CFEG and Cs-corrected objective lens", author: "C Ricolleau 等", year: "2013", journal: "J. Electron Microsc.", citations: "68", starred: false },
  { id: "L20", title: "Development of Cs and Cc correctors for transmission electron microscopy", author: "F Hosokawa 等", year: "2013", journal: "J. Electron Microsc.", citations: "102", starred: true },
  { id: "L21", title: "Improving energy resolution of EELS spectra: an alternative to the monochromator solution", author: "A Gloter 等", year: "2003", journal: "Ultramicroscopy", citations: "229", starred: true },
  { id: "L22", title: "Valence EELS in monochromated STEM", author: "R Erni, ND Browning", year: "2005", journal: "Ultramicroscopy", citations: "129", starred: false },
  { id: "L23", title: "High-energy-resolution monochromator for aberration-corrected STEM/EELS", author: "OL Krivanek 等", year: "2009", journal: "Philos. Mag.", citations: "229", starred: true },
  { id: "L24", title: "Using a monochromator to improve TEM resolution below 0.5 Å", author: "H Sawada 等", year: "2012", journal: "Ultramicroscopy", citations: "—", starred: false },
  { id: "L25", title: "Optimization of monochromated TEM for ultimate resolution", author: "S Lopatin 等", year: "2018", journal: "Ultramicroscopy", citations: "53", starred: false },
  { id: "L26", title: "Isotope-resolved EELS in monochromated STEM", author: "JA Hachtel 等", year: "2021", journal: "Microsc. Microanal.", citations: "12", starred: false },
  { id: "L27", title: "Seeing tobacco mosaic virus through direct electron detectors", author: "SA Fromm 等", year: "2015", journal: "J. Struct. Biol.", citations: "107", starred: true },
  { id: "L28", title: "FEI's direct electron detector developments", author: "M Kuijper 等", year: "2015", journal: "J. Struct. Biol.", citations: "101", starred: true },
  { id: "L29", title: "KITE: High frame rate pixelated electron counting ASIC for 4D STEM", author: "P Zambon 等", year: "2023", journal: "Nucl. Instrum. Methods A", citations: "37", starred: false },
  { id: "L30", title: "In situ heating transmission electron microscopy", author: "H Saka 等", year: "2008", journal: "MRS Bull.", citations: "87", starred: true },
  { id: "L31", title: "In situ transmission electron microscopy for energy applications", author: "J Li 等", year: "2019", journal: "Joule", citations: "121", starred: true },
  { id: "L32", title: "Recent progress of in situ TEM for energy materials", author: "C Zhang 等", year: "2020", journal: "Adv. Mater.", citations: "153", starred: true },
  { id: "L33", title: "Advances in the environmental transmission electron microscope (ETEM)", author: "JR Jinschek", year: "2014", journal: "Chem. Commun.", citations: "215", starred: true },
  { id: "L34", title: "In situ environmental TEM in imaging gas and liquid phase chemical reactions", author: "J Wu 等", year: "2016", journal: "Adv. Mater.", citations: "199", starred: true },
  { id: "L35", title: "Automated vitrification of cryo-EM samples with controllable thickness", author: "RI Koning 等", year: "2022", journal: "Nat. Commun.", citations: "55", starred: true },
  { id: "L36", title: "EasyGrid: a versatile platform for automated cryo-EM sample preparation", author: "O Gemin 等", year: "2026", journal: "Nat. Methods", citations: "14", starred: false },
  { id: "L37", title: "A streamlined workflow for automated cryo FIB milling", author: "S Tacke 等", year: "2021", journal: "J. Struct. Biol.", citations: "131", starred: true },
  { id: "L38", title: "Principle of TEM alignment using convolutional neural networks", author: "L Grossetête 等", year: "2024", journal: "Ultramicroscopy", citations: "4", starred: false },
  { id: "L39", title: "Automatic identification of crystal structures via AI-based electron microscopy", author: "A Leitherer 等", year: "2023", journal: "npj Comput. Mater.", citations: "49", starred: false },
  { id: "L40", title: "Machine learning in scanning transmission electron microscopy", author: "SV Kalinin 等", year: "2022", journal: "Nat. Rev. Mater.", citations: "244", starred: true },
  { id: "L41", title: "Automated and autonomous experiments in electron and scanning probe microscopy", author: "SV Kalinin 等", year: "2021", journal: "ACS Nano", citations: "229", starred: true },
];
