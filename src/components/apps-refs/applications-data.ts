export interface TechniqueCombo {
  name: string;
  role: string;
  link?: string;
}

export interface CaseStudy {
  title: string;
  description: string;
  citation?: string;
}

export interface LearningStep {
  number: number;
  title: string;
  description: string;
}

export interface ScenarioFamily {
  number: string;
  title: string;
  titleEn: string;
  accentColor: string;
  coreProblem: string;
  techniques: TechniqueCombo[];
  hardware: string[];
  cases: CaseStudy[];
  learningPath: LearningStep[];
}

export const scenarioFamilies: ScenarioFamily[] = [
  {
    number: "01",
    title: "半导体与工业计量",
    titleEn: "Semiconductor & Industrial Metrology",
    accentColor: "#C4793A",
    coreProblem:
      "在纳米尺度定位失效物理部位（短路/漏电/参数漂移），表征晶体管结构（FinFET/GAA）、金属互连、掺杂分布与局部应变。TEM 是物理失效分析（Physical Failure Analysis, PFA）链条——电性定位 -> 去层 -> 截面/平面 TEM——的终极分辨率手段。工业计量侧则要求 TEM 作为高通量、可重复的尺寸测量工具（CD-TEM），直接服务于工艺开发监控。",
    techniques: [
      { name: "XTEM（截面 TEM）", role: "观察层叠结构、栅极/互连截面形貌", link: "../techniques/tem_imaging" },
      { name: "HRTEM", role: "栅氧/外延界面原子结构", link: "../techniques/hrtem" },
      { name: "STEM-HAADF + EDS/EELS", role: "元素分布 Mapping、界面成分突变", link: "../techniques/stem" },
      { name: "NBD / PED 应变", role: "局部应变测量（精度 0.02-0.05%，空间分辨 ~1-5 nm）", link: "../techniques/nbd" },
      { name: "电子全息 / SCM", role: "掺杂分布与电势定量", link: "../techniques/holography" },
      { name: "CD-TEM 计量", role: "关键尺寸（CD）、Pitch、层厚自动测量", link: "../techniques/automation" },
    ],
    hardware: [
      "200 kV FEG 平台：兼顾穿透力与分辨率，稳定束流满足计量重复性",
      "自动化计量 TEM：以 Thermo Fisher Metrios 为代表，Recipe 驱动、TEMLink 晶圆追踪、APM 性能监控",
      "FIB-SEM 联动制样：精确制备含目标缺陷的 TEM 薄片（Lamella）",
      "Ceta / DED 相机：高动态范围衍射相机用于 NBD 应变采集",
    ],
    cases: [
      { title: "NiSi 异常生长致结漏电失效", description: "先进 TEM 分析定位异常硅化物生长区，揭示漏电机制", citation: "R2-L2" },
      { title: "3D NAND / DRAM 自动 EFTEM 计量", description: "2026 年报道的自动化能量过滤 TEM 计量，实现存储器件关键尺寸高通量表征", citation: "R2-L3" },
      { title: "深度学习自动分割计量", description: "SEM/TEM 图像的深度学习自动分割用于半导体计量，降低人工判读差异", citation: "R2-L5" },
    ],
    learningPath: [
      { number: 1, title: "入门", description: "先掌握 TEM 成像光路与 BF/DF 衍衬基础，理解截面样品成像" },
      { number: 2, title: "进阶", description: "学习 STEM 成像 + EDS 联合分析，以及 NBD 应变测量原理" },
      { number: 3, title: "工业专项", description: "阅读 Metrios 自动化工作流，理解 Recipe 设计、Pattern Match 导航、离线计量闭环" },
      { number: 4, title: "前沿", description: "关注 AI 自动分割与 4D-STEM 计量潜力" },
    ],
  },
  {
    number: "02",
    title: "硬材料",
    titleEn: "Structural Materials / Geology / Additive Manufacturing",
    accentColor: "#7B6B5C",
    coreProblem:
      "材料的强度/韧性由析出相、位错、界面等微观结构决定。TEM 回答的核心问题包括：析出相与基体的取向关系与半共格界面结构、位错-析出相交互机制、非平衡凝固组织演化、以及地质样品记录的形变/冲击历史。",
    techniques: [
      { name: "BF/DF 衍衬像", role: "定位位错、层错、晶界、第二相", link: "../techniques/bf_df" },
      { name: "HRTEM", role: "界面原子结构、半共格关系直接观察", link: "../techniques/hrtem" },
      { name: "SAED / CBED", role: "确定取向关系、相鉴定、厚度测量", link: "../techniques/saed" },
      { name: "STEM-EDS/EELS", role: "析出相成分、界面元素偏析", link: "../techniques/eds" },
      { name: "原位力学 TEM", role: "位错-颗粒动态交互、变形机制", link: "../techniques/in_situ" },
      { name: "电子断层", role: "三维孔隙/裂纹网络、胞状结构", link: "../techniques/tomography" },
    ],
    hardware: [
      "高分辨物镜极靴：保证衍衬像与 HRTEM 的成像质量",
      "原位力学样品杆：纳米压痕/拉伸，研究变形机制",
      "加热杆（>1000°C）：用于增材制造组织演化原位观察",
      "FIB + NanoSIMS/APT 联用：地质样品同位素-矿物学联合分析",
    ],
    cases: [
      { title: "Cu-Cr-Zr 合金位错-析出动态交互", description: "原位 TEM 拉伸直接观察位错切割/绕过析出相的动态过程", citation: "R2-L8" },
      { title: "半共格析出界面经典结构", description: "Weatherly & Nicholson 1968 年关于析出相界面位错网络的奠基工作", citation: "R2-L6" },
      { title: "3D 打印合金组织演化", description: "原位 TEM 表征增材制造合金的微结构演化与力学行为", citation: "R2-L41" },
      { title: "Ryugu 小行星返回样品", description: "FIB lift-out + TEM 矿物学分析，揭示太阳系早期物质", citation: "R2-L37" },
    ],
    learningPath: [
      { number: 1, title: "入门", description: "从 BF/DF 衍衬开始，掌握位错/层错衬度判读；配合 SAED 花样标定" },
      { number: 2, title: "进阶", description: "学习 HRTEM 界面成像与模拟验证；了解 CBED 厚度/对称性测量" },
      { number: 3, title: "原位实验", description: "阅读原位 TEM 专题，理解加热/力学杆的操作要点与数据解释陷阱" },
      { number: 4, title: "地质专项", description: "掌握 FIB lift-out 制样与 TEM/APT 联用工作流" },
    ],
  },
  {
    number: "03",
    title: "能源与化学",
    titleEn: "Batteries / Catalysis / Photovoltaics",
    accentColor: "#5A7B6B",
    coreProblem:
      "电池 SEI/CEI 界面的化学与结构决定循环寿命；催化剂活性位点的原子结构；光伏（含钙钛矿）退化路径。这些对象多为束流敏感/空气敏感，驱动 Cryo-TEM 与原位技术进入该领域。",
    techniques: [
      { name: "Cryo-TEM", role: "保真 SEI/CEI 纳米结构（避免电子束/空气破坏）", link: "../techniques/cryo_em" },
      { name: "Operando STEM", role: "质量衬度观察 SEI 演化（充放电过程中）", link: "../techniques/stem" },
      { name: "原位电化学 TEM", role: "实时观察负极锂化/脱锂、枝晶生长", link: "../techniques/in_situ" },
      { name: "STEM-EELS/EDS", role: "元素与价态 Mapping（如 Fe2+/Fe3+）", link: "../techniques/eels" },
      { name: "EFTEM", role: "快速元素分布图", link: "../techniques/eftem" },
      { name: "原位液相/气相 TEM", role: "催化反应实时观测、电池电解液行为", link: "../techniques/etem" },
    ],
    hardware: [
      "冷冻样品杆 / Cryo-TEM 系统：快速冷冻保持界面真实结构",
      "液相/电化学原位 Cell：MEMS 芯片封闭液体池，实现电化学微电池",
      "低剂量采集系统：电子计数 DED + 低剂量成像方案，降低束流损伤",
      "单色器 EELS：用于价态精细结构分析",
    ],
    cases: [
      { title: "锂电池 SEI 结构 Cryo-TEM", description: "Zhang 等 2021 年利用 Cryo-TEM 揭示 SEI 多层纳米结构（294 引）", citation: "R2-L10" },
      { title: "原位 TEM 电化学锂化", description: "Liu & Huang 2011 年原位观察负极材料锂化机制（621 引）", citation: "R2-L12" },
      { title: "LiFePO4/FePO4 化学相分布", description: "EFTEM-SI 结合 MLLS 拟合映射 Fe2+/Fe3+ 分布，化学位移约 2 eV", citation: "G3" },
      { title: "钙钛矿退化原位观测", description: "原位 TEM 揭示热/束流耦合退化机制", citation: "R2-L13" },
    ],
    learningPath: [
      { number: 1, title: "入门", description: "先掌握 EELS 化学态分析（ELNES 指纹）与 EDS 元素 Mapping" },
      { number: 2, title: "进阶", description: "学习 Cryo-EM 样品制备与低剂量采集策略；理解 SEI 等界面结构的束流敏感性" },
      { number: 3, title: "原位实验", description: "阅读原位 TEM 中液相/电化学 Cell 的设计原理与电子束效应控制" },
      { number: 4, title: "前沿", description: "关注 Operando 质量衬度 STEM 与 Cryo-EM 结合的新工作流" },
    ],
  },
  {
    number: "04",
    title: "低维与量子材料",
    titleEn: "2D Materials / Magnetism / Ferroelectricity",
    accentColor: "#6B5A7B",
    coreProblem:
      "单层 TMDC/石墨烯中的原子缺陷类型与密度决定光电子性能；晶界、层数、转角、异质结界面是核心变量。量子磁性材料中，斯格明子等拓扑自旋结构的三维磁织构、铁电畴壁与涡旋极化、多铁异质结的磁电耦合——需要磁场/电势的纳米定量成像。",
    techniques: [
      { name: "球差校正 STEM-ADF", role: "原子列成像，识别空位/替位/吸附原子", link: "../techniques/stem" },
      { name: "iDPC-STEM", role: "轻元素（O, N, B）与重元素同时成像", link: "../techniques/idpc_dpc" },
      { name: "低剂量 HRTEM", role: "降低电子束对二维材料的敲击损伤", link: "../techniques/hrtem" },
      { name: "4D-STEM", role: "局域应变、取向 Mapping、虚拟成像", link: "../techniques/4d_stem" },
      { name: "Lorentz TEM", role: "磁畴/斯格明子成像（无磁场环境）", link: "../techniques/lorentz_tem" },
      { name: "离轴电子全息", role: "磁感应 B 与电势 V 的定量重建", link: "../techniques/holography" },
      { name: "DPC/iDPC 场成像", role: "内建电场/电荷密度 Mapping", link: "../techniques/idpc_dpc" },
      { name: "原位低温/电场杆", role: "畴翻转动力学、拓扑相变", link: "../techniques/in_situ" },
    ],
    hardware: [
      "Cs 校正器：实现原子分辨 STEM（<1 Å）",
      "低压模式（60-80 kV）：降低对二维材料的敲击损伤",
      "无磁物镜（Lorentz 模式）：用于磁性材料无场成像",
      "全息双棱镜：离轴电子全息的专用附件",
      "低温/电场原位杆：观察畴翻转动力学",
    ],
    cases: [
      { title: "WS2 原子缺陷与光学发射", description: "Lin 等 2018 年通过 STEM-ADF 关联原子缺陷类型与光致发光峰位（121 引）", citation: "R2-L17" },
      { title: "斯格明子管束三维磁织构", description: "离轴电子全息与 Lorentz TEM 联用揭示斯格明子管的三维磁结构（171-298 引）", citation: "R2-L20" },
      { title: "铁电畴原位低温 HAADF-STEM", description: "Mun 等 2021 年原位观察铁电极化畴转变（20 引）", citation: "R2-L23" },
      { title: "Ptychography 未校正电镜亚埃分辨", description: "Nguyen 等 2024 年在未校正电镜中实现亚 0.5 Å Ptychography（97 引）", citation: "R3" },
    ],
    learningPath: [
      { number: 1, title: "入门", description: "从 STEM 成像理解 Z 衬度原理；学习球差校正如何提升分辨率" },
      { number: 2, title: "进阶", description: "掌握 iDPC/DPC 轻元素成像与场成像；学习 4D-STEM 虚拟探测器与应变分析" },
      { number: 3, title: "磁性专项", description: "学习 Lorentz TEM 与电子全息的磁定量成像原理" },
      { number: 4, title: "前沿", description: "探索 Ptychography 低剂量原子分辨与原子分辨电子断层" },
    ],
  },
  {
    number: "05",
    title: "软物质与生物",
    titleEn: "Polymers / Cryo-EM / Cryo-ET",
    accentColor: "#7B8B9B",
    coreProblem:
      "嵌段共聚物相分离形貌、纳米颗粒组装、有机光电活性层多尺度形貌——衬度弱、束流损伤严重是两大难题。生命科学侧则追求近原子分辨的蛋白/病毒结构（Cryo-EM SPA）与细胞内原位三维结构（Cryo-ET）——Cryo-EM 分辨率革命使 TEM 成为结构生物学支柱。",
    techniques: [
      { name: "Cryo-EM SPA", role: "单颗粒分析，近原子分辨蛋白/病毒结构", link: "../techniques/cryo_em" },
      { name: "Cryo-ET + STA", role: "细胞内原位三维结构（子断层平均提升信噪比）", link: "../techniques/tomography" },
      { name: "Cryo-FIB 薄片", role: "细胞样品减薄，制备 Cryo-ET 用 Lamella", link: "../techniques/sample_prep" },
      { name: "染色 TEM", role: "RuO4/OsO4 增强聚合物衬度", link: "../techniques/tem_imaging" },
      { name: "LP-TEM（液相 TEM）", role: "观察纳米颗粒组装动力学", link: "../techniques/etem" },
      { name: "电子断层", role: "嵌段共聚物三维相分离结构重建", link: "../techniques/tomography" },
      { name: "室温超薄切片 TEM", role: "生物样品常规超微结构观察", link: "../techniques/tem_imaging" },
      { name: "CLEM（光电联用）", role: "荧光定位 + EM 高分辨关联", link: "../techniques/clem" },
    ],
    hardware: [
      "300 kV 冷冻电镜：高电压穿透厚样品（如细胞），保证分辨率",
      "直接电子探测器（DED）：K3/Falcon 电子计数模式，DQE 接近理论极限",
      "Cassette 自动上样系统：一次装载 12 张 Grid，全自动换样",
      "Cryo-FIB：制备细胞内原位 Lamella",
      "低剂量/飞秒脉冲：降低软物质辐射损伤",
    ],
    cases: [
      { title: "单颗粒 Cryo-EM 原子分辨", description: "Nakane 等 2020 年实现单颗粒 Cryo-EM 原子分辨率（1164 引）", citation: "R2-L32" },
      { title: "SARS-CoV-2 细胞内组装 Cryo-ET", description: "Klein 等 2020 年通过 Cryo-ET + Cryo-FIB 观察病毒在细胞内的复制与组装（917 引）", citation: "R2-L33" },
      { title: "嵌段共聚物三维结构", description: "电子断层重建嵌段共聚物相分离三维形貌", citation: "R2-L25" },
      { title: "LP-TEM 纳米颗粒组装", description: "液相 TEM 实时观察有机纳米材料组装动力学", citation: "R2-L26" },
    ],
    learningPath: [
      { number: 1, title: "入门", description: "理解 Cryo-EM 基本原理（快速玻璃化、低剂量成像、漂移校正）" },
      { number: 2, title: "进阶", description: "学习 Cryo-ET 数据采集（倾转系列）与子断层平均（STA）；掌握电子断层重建算法" },
      { number: 3, title: "生物专项", description: "了解 Cryo-FIB 薄片制备、CLEM 荧光-电镜关联工作流" },
      { number: 4, title: "软物质专项", description: "学习低剂量成像策略、染色增强衬度、液相 Cell 设计" },
    ],
  },
  {
    number: "06",
    title: "前沿交叉",
    titleEn: "In-situ / 4D-STEM / AI",
    accentColor: "#2A5A52",
    coreProblem:
      "前沿交叉不是单一'样品类型'驱动的场景，而是一组横向贯穿所有场景的技术方向：如何在真实工作条件下（原位/Operando）观测材料动态过程？如何从海量多维数据中提取物理信息（4D-STEM）？如何让 AI 自主设计实验并发现新物理？",
    techniques: [
      { name: "4D-STEM", role: "会聚束衍射全图记录 -> 虚拟成像/应变/取向/Ptychography", link: "../techniques/4d_stem" },
      { name: "Ptychography", role: "超越透镜像差限制的计算成像（<20 pm 仪器模糊）", link: "../techniques/ptychography" },
      { name: "原位 TEM（多物理场）", role: "热/电/力/流体耦合，真实条件动态观测", link: "../techniques/in_situ" },
      { name: "环境 TEM（ETEM/NAP）", role: "气相/液相可控气氛中的催化反应观测", link: "../techniques/etem" },
      { name: "AI 自动校准/分割", role: "CNN 自动对准、深度学习图像分析", link: "../techniques/ai_automation" },
      { name: "自主实验（Autonomous EM）", role: "AI 实时决定下一探测位置，闭环实验", link: "../techniques/ai_automation" },
    ],
    hardware: [
      "像素化直接电子探测器：EMPAD / Medipix3 / Merlin，用于 4D-STEM 高速衍射图采集",
      "MEMS 芯片原位杆：集成热-电-力-流体多场耦合",
      "单色器 + CFEG：实现 meV 级 EELS，用于振动谱学与带隙测量",
      "GPU 集群 / 云端计算：4D-STEM 与 Ptychography 的 TB 级数据实时处理",
    ],
    cases: [
      { title: "4D-STEM 奠基综述", description: "Ophus 2019 年发表 Four-Dimensional STEM 综述（1339 引），定义领域框架", citation: "R3" },
      { title: "Ptychography 原子分辨极限", description: "Chen 等 2021 年在 Science 发表电子 Ptychography 达到原子热振动极限分辨率（707 引）", citation: "R3" },
      { title: "AI 闭环自主 STEM 实验", description: "Kalinin 等实现 AI 实时决定探测位置，自主发现纳米等离子体新物理（229-244 引）", citation: "R1-L40" },
      { title: "电池原位电化学 TEM", description: "Cheng 等 2025 年 Chem Rev 级综述系统梳理电池原位 TEM（127 引）", citation: "R3" },
      { title: "单色器 EELS 振动谱", description: "Krivanek 等 2019 年实现 4.2 meV 能量分辨 EELS，进入声子谱学时代（233 引）", citation: "R1-L13" },
    ],
    learningPath: [
      { number: 1, title: "入门", description: "先扎实掌握 STEM 成像与 CBED 基础，理解 4D-STEM 的数据结构" },
      { number: 2, title: "进阶", description: "学习 4D-STEM 虚拟探测器、应变/取向 Mapping、Ptychography 重建算法" },
      { number: 3, title: "原位实验", description: "系统阅读原位 TEM 专题，理解各类原位 Cell 的设计原理与电子束效应控制" },
      { number: 4, title: "AI 方向", description: "了解深度学习在电镜中的应用边界（标注数据稀缺、跨仪器泛化），关注自主实验范式" },
    ],
  },
];

export const overviewTableData = [
  { scenario: "1. 半导体与工业计量", feature: "自动化、重复性、Recipe 驱动", tech: "XTEM、HRTEM、STEM-EDS、NBD/PED 应变、CD-TEM 计量", hardware: "200 kV FEG、自动化计量 TEM、FIB 制样联动" },
  { scenario: "2. 硬材料", feature: "衍衬缺陷分析、原位力学", tech: "BF/DF 衍衬、HRTEM、SAED、原位力学 TEM、EDS", hardware: "高分辨物镜、原位力学杆" },
  { scenario: "3. 能源与化学", feature: "束流敏感、空气敏感、原位/Operando", tech: "Cryo-TEM、原位液相/电化学 TEM、STEM-EELS/EDS", hardware: "冷冻杆、液相/气相原位 Cell、低剂量探测" },
  { scenario: "4. 低维与量子材料", feature: "原子分辨、场成像（电磁场）", tech: "球差校正 STEM-ADF、iDPC、低剂量 HRTEM、4D-STEM", hardware: "Cs 校正器、低压模式、低剂量相机" },
  { scenario: "5. 软物质与生物", feature: "低剂量、冷冻工作流", tech: "染色 TEM、LP-TEM、Cryo-TEM/ET、电子断层", hardware: "低剂量模式、液相 Cell、Cryo 系统" },
  { scenario: "6. 前沿交叉", feature: "横向技术、贯穿全场景", tech: "原位 TEM、4D-STEM、Ptychography、AI 自主实验", hardware: "MEMS 芯片原位杆、像素探测器、GPU 集群" },
];

export interface MatrixRow {
  technique: string;
  cells: ("" | "O" | "OO" | "OOO")[];
}

export const matrixScenarios = [
  "半导体与工业计量",
  "硬材料",
  "能源与化学",
  "低维与量子材料",
  "软物质与生物",
  "前沿交叉",
];

export const matrixData: MatrixRow[] = [
  { technique: "BF/DF 衍衬", cells: ["O", "OO", "O", "", "O", ""] },
  { technique: "HRTEM", cells: ["OO", "OO", "OO", "OO", "", ""] },
  { technique: "STEM-HAADF (Z 衬度)", cells: ["OO", "O", "OO", "OO", "", ""] },
  { technique: "iDPC/DPC", cells: ["O", "", "O", "OO", "O", "OO"] },
  { technique: "SAED", cells: ["O", "OO", "O", "O", "O", ""] },
  { technique: "NBD/PED 应变", cells: ["OO", "O", "", "O", "", ""] },
  { technique: "CBED 厚度/结构", cells: ["O", "OO", "", "", "", ""] },
  { technique: "EDS", cells: ["OO", "OO", "OO", "O", "O", "O"] },
  { technique: "EELS/EFTEM", cells: ["OO", "O", "OO", "OO", "O", "OO"] },
  { technique: "电子全息", cells: ["OO", "", "", "OO", "", ""] },
  { technique: "电子断层", cells: ["OO", "O", "O", "O", "OO", "OO"] },
  { technique: "原位 TEM", cells: ["O", "OO", "OO", "O", "OO", "OOO"] },
  { technique: "Cryo-TEM/EM", cells: ["", "", "OO", "O", "OOO", ""] },
  { technique: "4D-STEM/Ptychography", cells: ["O", "O", "O", "OO", "", "OOO"] },
  { technique: "自动化/AI 计量", cells: ["OOO", "", "", "", "", "OOO"] },
  { technique: "Lorentz TEM", cells: ["", "", "", "OO", "", ""] },
];
