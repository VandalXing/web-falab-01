export interface Paper {
  id: string;
  category: "hardware" | "application" | "frontier";
  title: string;
  authors: string;
  year: number;
  journal: string;
  citations: number | null;
  link?: string;
  starred?: boolean;
}

export interface InternalDoc {
  id: string;
  filename: string;
  description: string;
}

export interface DocGroup {
  id: string;
  title: string;
  docs: InternalDoc[];
}

export interface TermEntry {
  chinese: string;
  english: string;
  abbreviation: string;
}

export const papers: Paper[] = [
  // Hardware (H1-H18)
  { id: "H1", category: "hardware", title: "The development of the electron microscope and of electron microscopy", authors: "E Ruska", year: 1987, journal: "Rev. Mod. Phys.", citations: 571, link: "https://journals.aps.org/rmp/abstract/10.1103/RevModPhys.59.627", starred: true },
  { id: "H2", category: "hardware", title: "Developments of aberration correction systems for current and future requirements", authors: "M Haider 等", year: 2008, journal: "Springer", citations: null, link: "https://link.springer.com/content/pdf/10.1007/978-3-540-85156-1_5.pdf" },
  { id: "H3", category: "hardware", title: "Electron Sources (Transmission Electron Microscopy textbook chapter)", authors: "DB Williams, CB Carter", year: 2009, journal: "Springer", citations: 35, link: "https://link.springer.com/chapter/10.1007/978-0-387-76501-3_5" },
  { id: "H4", category: "hardware", title: "EELS in the TEM", authors: "RF Egerton, M Malac", year: 2005, journal: "J. Electron Spectrosc.", citations: 145, link: "https://www.sciencedirect.com/science/article/pii/S0368204804004037", starred: true },
  { id: "H5", category: "hardware", title: "First application of a spherical-aberration corrected TEM in materials science", authors: "B Kabius 等", year: 2002, journal: "J. Electron Microsc.", citations: 46, link: "https://academic.oup.com/jmicro/article-abstract/51/suppl_1/S51/885370" },
  { id: "H6", category: "hardware", title: "Seeing atoms with aberration-corrected sub-Angstrom electron microscopy", authors: "MA O'Keefe", year: 2008, journal: "Ultramicroscopy", citations: 76, link: "https://www.sciencedirect.com/science/article/pii/S0304399107002343" },
  { id: "H7", category: "hardware", title: "Monochromated STEM with a 30 meV-wide, atom-sized electron probe", authors: "OL Krivanek 等", year: 2013, journal: "Microscopy", citations: 172, link: "https://academic.oup.com/jmicro/article-abstract/62/1/3/1989188", starred: true },
  { id: "H8", category: "hardware", title: "Progress in ultrahigh energy resolution EELS", authors: "OL Krivanek 等", year: 2019, journal: "Ultramicroscopy", citations: 233, link: "https://www.sciencedirect.com/science/article/pii/S0304399118303668", starred: true },
  { id: "H9", category: "hardware", title: "Quantitative characterization of electron detectors for TEM", authors: "AI Ruskin, Z Yu, N Grigorieff", year: 2013, journal: "J. Struct. Biol.", citations: 290, link: "https://www.sciencedirect.com/science/article/pii/S1047847713002815", starred: true },
  { id: "H10", category: "hardware", title: "Detectors--The ongoing revolution in STEM", authors: "I MacLaren 等", year: 2020, journal: "APL Mater.", citations: 97, link: "https://pubs.aip.org/aip/apm/article/8/11/110901/569819" },
  { id: "H11", category: "hardware", title: "Chromatic aberration correction for atomic resolution TEM imaging from 20 to 80 kV", authors: "M Linck 等", year: 2016, journal: "Phys. Rev. Lett.", citations: 186, link: "https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.117.076101", starred: true },
  { id: "H12", category: "hardware", title: "Development of Cs and Cc correctors for TEM", authors: "F Hosokawa 等", year: 2013, journal: "J. Electron Microsc.", citations: 102, link: "https://academic.oup.com/jmicro/article-abstract/62/1/23/1989930", starred: true },
  { id: "H13", category: "hardware", title: "A stable LaB6 nanoneedle field-emission point electron source", authors: "S Tang 等", year: 2021, journal: "Nanoscale", citations: 66, link: "https://pubs.rsc.org/na/article-abstract/3/10/2787/732678" },
  { id: "H14", category: "hardware", title: "Development of a high brightness ultrafast TEM based on a laser-driven CFEG", authors: "F Houdellier 等", year: 2018, journal: "Ultramicroscopy", citations: 188, link: "https://www.sciencedirect.com/science/article/pii/S0304399117304643", starred: true },
  { id: "H15", category: "hardware", title: "FEI's direct electron detector developments: Embarking on a revolution in cryo-TEM", authors: "M Kuijper 等", year: 2015, journal: "J. Struct. Biol.", citations: 101, link: "https://www.sciencedirect.com/science/article/pii/S1047847715300691", starred: true },
  { id: "H16", category: "hardware", title: "In situ heating transmission electron microscopy", authors: "H Saka 等", year: 2008, journal: "MRS Bull.", citations: 87, link: "https://www.cambridge.org/core/journals/mrs-bulletin/article/in-situ-heating-transmission-electron-microscopy/14C2BE22BF6560D83A8D4FCBEC095F8" },
  { id: "H17", category: "hardware", title: "Automated vitrification of cryo-EM samples with controllable sample thickness", authors: "RI Koning 等", year: 2022, journal: "Nat. Commun.", citations: 55, link: "https://www.nature.com/articles/s41467-022-30562-7" },
  { id: "H18", category: "hardware", title: "A streamlined workflow for automated cryo focused ion beam milling", authors: "S Tacke 等", year: 2021, journal: "J. Struct. Biol.", citations: 131, link: "https://www.sciencedirect.com/science/article/pii/S1047847721000484", starred: true },
  // Applications (A1-A24)
  { id: "A1", category: "application", title: "Role of TEM in the semiconductor industry for process development and failure analysis", authors: "Rai RS, Subramanian S", year: 2009, journal: "Prog. Cryst. Growth Charact. Mater.", citations: 52 },
  { id: "A2", category: "application", title: "Analysis of junction leakage current failure of nickel silicide abnormal growth using advanced TEM", authors: "Kudo S 等", year: 2013, journal: "IEEE", citations: 15 },
  { id: "A3", category: "application", title: "Metrology for the next generation of semiconductor devices", authors: "Orji NG 等", year: 2018, journal: "Nat. Electron.", citations: 690, starred: true },
  { id: "A4", category: "application", title: "Deep-learning based automatic metrology on SEM/TEM", authors: "Baderot J 等", year: 2022, journal: "--", citations: 16 },
  { id: "A5", category: "application", title: "Interfacial structure of semi-coherent precipitates (electron microscopy)", authors: "Weatherly GC, Nicholson RB", year: 1968, journal: "Phil. Mag.", citations: 321, starred: true },
  { id: "A6", category: "application", title: "In-situ TEM study of dynamic interactions between dislocations and precipitates in Cu-Cr-Zr alloy", authors: "Liu J 等", year: 2018, journal: "--", citations: 80 },
  { id: "A7", category: "application", title: "Cathode-electrolyte interphase in lithium batteries revealed by cryogenic electron microscopy", authors: "Zhang Z 等", year: 2021, journal: "--", citations: 294, starred: true },
  { id: "A8", category: "application", title: "Operando observations of SEI film evolution by mass-sensitive STEM", authors: "Hou C 等", year: 2019, journal: "--", citations: 147, starred: true },
  { id: "A9", category: "application", title: "In situ TEM electrochemistry of anode materials in lithium ion batteries", authors: "Liu XH, Huang JY", year: 2011, journal: "Energy Environ. Sci.", citations: 621, starred: true },
  { id: "A10", category: "application", title: "In situ studies of degradation mechanisms of perovskite solar cells", authors: "Kundu S, Kelly TL", year: 2020, journal: "--", citations: 249, starred: true },
  { id: "A11", category: "application", title: "Defects and defect engineering of 2D TMDC materials", authors: "Hossen MF 等", year: 2024, journal: "--", citations: 117, starred: true },
  { id: "A12", category: "application", title: "Revealing atomic defects of WS2 governing its distinct optical emissions", authors: "Lin YC 等", year: 2018, journal: "Adv. Mater.", citations: 121, starred: true },
  { id: "A13", category: "application", title: "Observing grain boundaries in CVD-grown monolayer TMDCs", authors: "Ly TH 等", year: 2014, journal: "--", citations: 177, starred: true },
  { id: "A14", category: "application", title: "Atomic-resolution TEM of electron beam-sensitive crystalline materials", authors: "--", year: 2018, journal: "--", citations: 650, starred: true },
  { id: "A15", category: "application", title: "Magnetic skyrmion bundles and their current-driven dynamics", authors: "--", year: 2021, journal: "--", citations: 298, starred: true },
  { id: "A16", category: "application", title: "Unveiling the three-dimensional magnetic texture of skyrmion tubes", authors: "--", year: 2022, journal: "--", citations: 171, starred: true },
  { id: "A17", category: "application", title: "In situ cryogenic HAADF-STEM observation of ferroelectric polarization domain transition", authors: "Mun J 等", year: 2021, journal: "--", citations: 20 },
  { id: "A18", category: "application", title: "Single-particle cryo-EM at atomic resolution", authors: "Nakane T 等", year: 2020, journal: "Nature", citations: 1164, starred: true },
  { id: "A19", category: "application", title: "SARS-CoV-2 structure and replication characterized by in situ cryo-electron tomography", authors: "Klein S 等", year: 2020, journal: "--", citations: 917, starred: true },
  { id: "A20", category: "application", title: "Single-particle cryo-EM--How did it get here and where will it go", authors: "Cheng Y", year: 2018, journal: "Science", citations: 663, starred: true },
  { id: "A21", category: "application", title: "TEM of Earth and planetary materials: A review", authors: "Lee MR", year: 2010, journal: "--", citations: 105, starred: true },
  { id: "A22", category: "application", title: "Mineralogy and petrology of fine-grained samples from asteroid Ryugu", authors: "Noguchi T 等", year: 2024, journal: "--", citations: 50 },
  { id: "A23", category: "application", title: "Recent advances and trends in advanced packaging", authors: "--", year: 2022, journal: "--", citations: 951, starred: true },
  { id: "A24", category: "application", title: "Reducing radiation damage in soft matter with femtosecond-timed single-electron packets", authors: "VandenBussche EJ, Flannigan DJ", year: 2019, journal: "--", citations: 101, starred: true },
  // Frontier (F1-F24)
  { id: "F1", category: "frontier", title: "Electron ptychography achieves atomic-resolution limits set by lattice vibrations", authors: "Z Chen 等", year: 2021, journal: "Science", citations: 707, link: "https://www.science.org/doi/abs/10.1126/science.abg2533", starred: true },
  { id: "F2", category: "frontier", title: "Computational microscopy with coherent diffractive imaging and ptychography", authors: "J Miao", year: 2025, journal: "Nature", citations: 152, link: "https://www.nature.com/articles/s41586-024-08278-z", starred: true },
  { id: "F3", category: "frontier", title: "Four-Dimensional Scanning Transmission Electron Microscopy (4D-STEM)", authors: "C Ophus", year: 2019, journal: "Microsc. Microanal.", citations: 1339, starred: true },
  { id: "F4", category: "frontier", title: "Achieving sub-0.5-angstrom-resolution ptychography in an uncorrected electron microscope", authors: "KX Nguyen 等", year: 2024, journal: "Science", citations: 97, link: "https://www.science.org/doi/abs/10.1126/science.adl2029", starred: true },
  { id: "F5", category: "frontier", title: "Machine learning in scanning transmission electron microscopy", authors: "SV Kalinin 等", year: 2022, journal: "Nat. Rev. Mater.", citations: 244, link: "https://www.nature.com/articles/s43586-022-00095-w", starred: true },
  { id: "F6", category: "frontier", title: "Automated and autonomous experiments in electron and scanning probe microscopy", authors: "SV Kalinin 等", year: 2021, journal: "ACS Nano", citations: 229, link: "https://pubs.acs.org/doi/abs/10.1021/acsnano.1c02104", starred: true },
  { id: "F7", category: "frontier", title: "Machine learning in electron microscopy for advanced nanocharacterization", authors: "M Botifoll 等", year: 2022, journal: "Nanoscale Horizons", citations: 178, link: "https://pubs.rsc.org/nh/article-abstract/7/12/1427/773536", starred: true },
  { id: "F8", category: "frontier", title: "The promise and the challenges of cryo-electron tomography", authors: "M Turk, W Baumeister", year: 2020, journal: "FEBS Lett.", citations: 462, link: "https://febs.onlinelibrary.wiley.com/doi/abs/10.1002/1873-3468.13948", starred: true },
  { id: "F9", category: "frontier", title: "Bridging structural and cell biology with cryo-electron microscopy", authors: "E Nogales, J Mahamid", year: 2024, journal: "Nature", citations: 277, link: "https://www.nature.com/articles/s41586-024-07198-2", starred: true },
  { id: "F10", category: "frontier", title: "Electrochemical processes and reactions in rechargeable battery materials revealed via in situ TEM", authors: "Z Sun 等", year: 2024, journal: "Adv. Energy Mater.", citations: 158, link: "https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/aenm.202303165", starred: true },
  { id: "F11", category: "frontier", title: "In Situ TEM Characterization of Battery Materials", authors: "D Cheng 等", year: 2025, journal: "Chem. Rev.", citations: 127, link: "https://pubs.acs.org/doi/abs/10.1021/acs.chemrev.4c00507", starred: true },
  { id: "F12", category: "frontier", title: "In Situ and Emerging TEM for Catalysis Research", authors: "HY Chao 等", year: 2023, journal: "Chem. Rev.", citations: 144, link: "https://pubs.acs.org/doi/abs/10.1021/acs.chemrev.2c00880", starred: true },
  { id: "F13", category: "frontier", title: "Time-resolved transmission electron microscopy for nanoscale chemical dynamics", authors: "FM Alcorn 等", year: 2023, journal: "Nat. Rev. Chem.", citations: 143, link: "https://www.nature.com/articles/s41570-023-00469-y", starred: true },
  { id: "F14", category: "frontier", title: "Fabrication of liquid cell for in situ TEM of electrochemical processes", authors: "R Yang 等", year: 2023, journal: "Nat. Protoc.", citations: 141, link: "https://www.nature.com/articles/s41596-022-00762-y", starred: true },
  { id: "F15", category: "frontier", title: "Single-particle cryo-EM structures from iDPC-STEM at near-atomic resolution", authors: "I Lazic 等", year: 2022, journal: "Nat. Methods", citations: 89, link: "https://www.nature.com/articles/s41592-022-01586-0" },
  { id: "F16", category: "frontier", title: "Solving complex nanostructures with ptychographic atomic electron tomography", authors: "PM Pelz 等", year: 2023, journal: "Nat. Commun.", citations: 84, link: "https://www.nature.com/articles/s41467-023-43634-z" },
  { id: "F17", category: "frontier", title: "Advances in ultrahigh-energy resolution EELS: phonons, infrared plasmons and strongly coupled modes", authors: "MJ Lagos 等", year: 2022, journal: "Microscopy", citations: 85, link: "https://academic.oup.com/jmicro/article-abstract/71/Supplement_1/i174/6530480" },
  { id: "F18", category: "frontier", title: "Laser-driven ultrafast transmission electron microscopy", authors: "T LaGrange 等", year: 2025, journal: "Nat. Rev. Methods", citations: 18, link: "https://www.nature.com/articles/s43586-025-00431-w" },
  { id: "F19", category: "frontier", title: "In situ transmission electron microscopy for energy applications", authors: "J Li 等", year: 2019, journal: "Joule", citations: 121, link: "https://www.cell.com/joule/fulltext/S2542-4351(18)30582-8", starred: true },
  { id: "F20", category: "frontier", title: "Recent progress of in situ TEM for energy materials", authors: "C Zhang 等", year: 2020, journal: "Adv. Mater.", citations: 153, link: "https://advanced.onlinelibrary.wiley.com/doi/abs/10.1002/adma.201904094", starred: true },
  { id: "F21", category: "frontier", title: "Advances in the environmental transmission electron microscope (ETEM)", authors: "JR Jinschek", year: 2014, journal: "Chem. Commun.", citations: 215, link: "https://pubs.rsc.org/cc/article-abstract/50/21/2696/392868", starred: true },
  { id: "F22", category: "frontier", title: "Cryo-electron tomography on focused ion beam lamellae transforms structural cell biology", authors: "C Berger 等", year: 2023, journal: "Nat. Methods", citations: 161, link: "https://www.nature.com/articles/s41592-023-01783-5", starred: true },
  { id: "F23", category: "frontier", title: "Bringing structure to cell biology with cryo-electron tomography", authors: "LN Young, E Villa", year: 2023, journal: "Annu. Rev. Biophys.", citations: 164, link: "https://www.annualreviews.org/content/journals/10.1146/annurev-biophys-111622-091327", starred: true },
  { id: "F24", category: "frontier", title: "Machine learning for automated experimentation in STEM", authors: "SV Kalinin 等", year: 2023, journal: "npj Comput. Mater.", citations: 146, link: "https://www.nature.com/articles/s41524-023-01142-0", starred: true },
];

export const docGroups: DocGroup[] = [
  {
    id: "G1",
    title: "TEM 基础与成像",
    docs: [
      { id: "G1-1", filename: "101_透射电子显微镜成像分析及应用.pdf", description: "Thermo Fisher 内部培训讲义（88 页），系统讲解 TEM 成像原理、衍射衬度、HRTEM、STEM、iDPC 及 EDS 基础。" },
      { id: "G1-2", filename: "TEM光路与分析模式_学习讲义.pdf", description: "以 Tecnai 为例的 12 页技术培训讲义，阐释 TEM/STEM 光路几何、衍射采集、EELS/EDS 耦合及校准要点。" },
      { id: "G1-3", filename: "常见晶体标准电子衍射花样.pdf", description: "附录级参考资料，按 FCC/BCC/HCP/金刚石立方分类展示多带轴标准电子衍射花样及标定参数。" },
      { id: "G1-4", filename: "透射电镜中的EDS-STEM和EELS的原理及应用.pdf", description: "天津大学讲义，涵盖 EDS 原理与定量、STEM Z 衬度像、EELS 谱图结构（ELNES/EXELFS）及化学态分析。" },
    ],
  },
  {
    id: "G2",
    title: "EDS 能谱分析",
    docs: [
      { id: "G2-1", filename: "Introduction to EDS analysis.pdf", description: "Bruker QUANTAX 参考手册（2011），商业化 EDS 系统通用微分析基础、定量策略与探测器效应校正。" },
      { id: "G2-2", filename: "EDS准确定量分析的几个关键问题.pdf", description: "李香庭中文培训讲义，EDS 准确定量的六大影响因素、ZAF/XPP 校正、荷电效应与国家标准解读。" },
      { id: "G2-3", filename: "201_EDS quantification_2025.pdf", description: "Thermo Fisher TEM-EDS 专用培训讲义（Deshuai Li, 2025），聚焦透射电镜中 EDS 采集、定量及硬件配置。" },
    ],
  },
  {
    id: "G3",
    title: "EELS 电子能量损失谱",
    docs: [
      { id: "G3-1", filename: "EELS base.pdf", description: "ThermoFisher 内部基础培训（~35 页），EELS 物理原理、谱仪硬件结构、EFTEM 成像与 STEM-SI 应用。" },
      { id: "G3-2", filename: "EELS 101-Shunyu-September.pdf", description: "ThermoFisher 现场工程师培训（2023），补充 MFP 公式、定量限制、Jump ratio mapping 与数据处理工具。" },
      { id: "G3-3", filename: "EELS 102_202410.pdf", description: "EELS 进阶培训，聚焦 Kramers-Kronig 介电函数分析、单色化带隙测量与高分辨 EELS（X-CFEG）。" },
      { id: "G3-4", filename: "EELS advanced.pdf", description: "ThermoFisher 进阶培训（~30+ 页），深入谱处理、MLLS/NLLS 拟合、多重散射校正与背景建模规则。" },
      { id: "G3-5", filename: "EELS application training Sep.2021.pdf", description: "2021 年应用培训（37 页），EELS vs EDS SNR 对比、Dual-EELS 同步采集与半导体/电池/催化案例。" },
    ],
  },
  {
    id: "G4",
    title: "电子衍射技术",
    docs: [
      { id: "G4-1", filename: "Measuring thickness from CBED.pdf", description: "Philips TEM 应用笔记，利用会聚束电子衍射（CBED）双束条件高精度测量晶体样品厚度与消光距离。" },
      { id: "G4-2", filename: "NBD introduction_202309.pdf", description: "ThermoFisher 培训（Shi Ruikai, 2023），纳米束衍射（NBED）在半导体应变测量中的原理、精度与 Epsilon 数据处理。" },
      { id: "G4-3", filename: "PED-Shunyu Cheng-2025.pdf", description: "ThermoFisher 培训（2025），旋进电子衍射（PED）技术原理、应变/取向/电场映射及 ePDF 应用。" },
      { id: "G4-4", filename: "Band gap measurement by nano-beam STEM with small off-axis angle.pdf", description: "Ultramicroscopy 论文（2021），小偏轴角纳米束 STEM-TEELS 测量 SiO2/Si3N4/SiON 光学带隙的方法。" },
    ],
  },
  {
    id: "G5",
    title: "STEM 先进成像",
    docs: [
      { id: "G5-1", filename: "4D-STEM(internal training).pptx", description: "ThermoFisher 内部培训（28 页，Shi Ruikai, 2025），4D-STEM 原理、探测器比较、虚拟成像、应变/取向 mapping 与 Ptychography。" },
      { id: "G5-2", filename: "iDPC and DPC.pdf", description: "ThermoFisher 培训（Jiangyu Rao），DPC/iDPC 理论推导、电场/磁场 mapping、轻元素成像及与 HAADF/ABF 对比。" },
      { id: "G5-3", filename: "iDPC Applications-Shi.pptx", description: "iDPC 应用案例集，展示沸石/MOF/半导体界面等轻元素与重元素同时成像实例。" },
      { id: "G5-4", filename: "iDPC SOP.pdf", description: "iDPC 标准操作规程，实验参数设置、成像流程与质量控制要点。" },
    ],
  },
  {
    id: "G6",
    title: "电子断层与电子全息",
    docs: [
      { id: "G6-1", filename: "STEM tomography (note).pdf", description: "FEI/ANASTEM 系统操作速记，STEM 断层扫描从 FEG 加载到倾转系列采集的 12 步完整实验流程。" },
      { id: "G6-2", filename: "tem tomography calibrations guide.pdf", description: "FEI Xplore 3D 校准指南，断层扫描的放大率/图像偏移/样品台偏移/束倾斜/聚焦及专用校准分步说明。" },
      { id: "G6-3", filename: "Electron Holography 101-Shunyu.pdf", description: "ThermoFisher 培训，电子全息（同轴/离轴/双棱镜）原理、CTF/TIE/FRWR 重建算法与掺杂/磁场/生物应用。" },
    ],
  },
  {
    id: "G7",
    title: "自动化 TEM",
    docs: [
      { id: "G7-1", filename: "Metrios TEM Training Guide (PN 1305658 Revision A, March 2019)", description: "Thermo Scientific 半导体计量自动化 TEM 系统培训指南，涵盖 Recipe 驱动工作流、离线计量、APM 性能监控与 TEMLink 集成。" },
    ],
  },
];

export const terminology: TermEntry[] = [
  { chinese: "透射电子显微镜", english: "Transmission Electron Microscope", abbreviation: "TEM" },
  { chinese: "扫描透射电子显微镜", english: "Scanning Transmission Electron Microscope", abbreviation: "STEM" },
  { chinese: "球差", english: "Spherical Aberration", abbreviation: "Cs" },
  { chinese: "色差", english: "Chromatic Aberration", abbreviation: "Cc" },
  { chinese: "球差校正器", english: "Spherical Aberration Corrector", abbreviation: "Cs Corrector" },
  { chinese: "色差校正器", english: "Chromatic Aberration Corrector", abbreviation: "Cc Corrector" },
  { chinese: "明场", english: "Bright Field", abbreviation: "BF" },
  { chinese: "暗场", english: "Dark Field", abbreviation: "DF" },
  { chinese: "高角环形暗场", english: "High-Angle Annular Dark Field", abbreviation: "HAADF" },
  { chinese: "高分辨透射电镜", english: "High-Resolution TEM", abbreviation: "HRTEM" },
  { chinese: "积分差分相位衬度", english: "Integrated Differential Phase Contrast", abbreviation: "iDPC" },
  { chinese: "差分相位衬度", english: "Differential Phase Contrast", abbreviation: "DPC" },
  { chinese: "选区电子衍射", english: "Selected Area Electron Diffraction", abbreviation: "SAED" },
  { chinese: "纳米束衍射", english: "Nano Beam Diffraction", abbreviation: "NBD / NBED" },
  { chinese: "会聚束电子衍射", english: "Convergent Beam Electron Diffraction", abbreviation: "CBED" },
  { chinese: "旋进电子衍射", english: "Precession Electron Diffraction", abbreviation: "PED" },
  { chinese: "四维扫描透射电镜", english: "Four-Dimensional STEM", abbreviation: "4D-STEM" },
  { chinese: "叠层成像", english: "Ptychography", abbreviation: "--" },
  { chinese: "电子能量损失谱", english: "Electron Energy Loss Spectroscopy", abbreviation: "EELS" },
  { chinese: "能量过滤透射电镜", english: "Energy-Filtered TEM", abbreviation: "EFTEM" },
  { chinese: "能量色散 X 射线谱", english: "Energy Dispersive X-ray Spectroscopy", abbreviation: "EDS / EDX" },
  { chinese: "硅漂移探测器", english: "Silicon Drift Detector", abbreviation: "SDD" },
  { chinese: "直接电子探测器", english: "Direct Electron Detector", abbreviation: "DED" },
  { chinese: "量子探测效率", english: "Detective Quantum Efficiency", abbreviation: "DQE" },
  { chinese: "电子显微镜像素阵列探测器", english: "Electron Microscope Pixel Array Detector", abbreviation: "EMPAD" },
  { chinese: "电子全息", english: "Electron Holography", abbreviation: "--" },
  { chinese: "电子断层", english: "Electron Tomography / Tomography", abbreviation: "ET" },
  { chinese: "冷冻电镜", english: "Cryogenic Electron Microscopy", abbreviation: "Cryo-EM" },
  { chinese: "冷冻电子断层", english: "Cryo-Electron Tomography", abbreviation: "Cryo-ET" },
  { chinese: "单颗粒分析", english: "Single-Particle Analysis", abbreviation: "SPA" },
  { chinese: "原位透射电镜", english: "In-situ TEM", abbreviation: "--" },
  { chinese: "环境透射电镜", english: "Environmental TEM", abbreviation: "ETEM" },
  { chinese: "近常压透射电镜", english: "Near-Ambient Pressure TEM", abbreviation: "NAP-TEM" },
  { chinese: "洛伦兹透射电镜", english: "Lorentz TEM", abbreviation: "--" },
  { chinese: "离轴电子全息", english: "Off-axis Electron Holography", abbreviation: "--" },
  { chinese: "中心质心", english: "Centre of Mass", abbreviation: "COM" },
  { chinese: "低损区", english: "Low-Loss Region", abbreviation: "0-50 eV" },
  { chinese: "芯损边", english: "Core-Loss Edge", abbreviation: ">50 eV" },
  { chinese: "近边精细结构", english: "Energy-Loss Near-Edge Structure", abbreviation: "ELNES" },
  { chinese: "扩展能量损失精细结构", english: "Extended Energy-Loss Fine Structure", abbreviation: "EXELFS" },
  { chinese: "多重最小二乘拟合", english: "Multiple Linear Least Squares", abbreviation: "MLLS" },
  { chinese: "非线性最小二乘拟合", english: "Non-Linear Least Squares", abbreviation: "NLLS" },
  { chinese: "平均自由程", english: "Mean Free Path", abbreviation: "MFP / lambda" },
  { chinese: "零损失峰", english: "Zero-Loss Peak", abbreviation: "ZLP" },
  { chinese: "道斯-亨特极限", english: "Duane-Hunt Limit", abbreviation: "--" },
  { chinese: "特征 X 射线", english: "Characteristic X-ray", abbreviation: "--" },
  { chinese: "韧致辐射", english: "Bremsstrahlung", abbreviation: "--" },
  { chinese: "逃逸峰", english: "Escape Peak", abbreviation: "--" },
  { chinese: "原子序数校正", english: "Atomic Number Correction", abbreviation: "Z-correction" },
  { chinese: "吸收校正", english: "Absorption Correction", abbreviation: "A-correction" },
  { chinese: "荧光校正", english: "Fluorescence Correction", abbreviation: "F-correction" },
  { chinese: "冷场发射枪", english: "Cold Field Emission Gun", abbreviation: "CFEG" },
  { chinese: "肖特基场发射枪", english: "Schottky Field Emission Gun", abbreviation: "Schottky FEG" },
  { chinese: "六硼化镧电子源", english: "Lanthanum Hexaboride Emitter", abbreviation: "LaB6" },
  { chinese: "钨灯丝", english: "Tungsten Filament", abbreviation: "W Filament" },
  { chinese: "单色器", english: "Monochromator", abbreviation: "--" },
  { chinese: "磁棱镜", english: "Magnetic Prism", abbreviation: "--" },
  { chinese: "能量选择狭缝", english: "Energy Selecting Slit", abbreviation: "--" },
  { chinese: "光阑", english: "Aperture", abbreviation: "--" },
  { chinese: "选区光阑", english: "Selected Area Aperture", abbreviation: "--" },
  { chinese: "物镜光阑", english: "Objective Aperture", abbreviation: "--" },
  { chinese: "聚光镜光阑", english: "Condenser Aperture", abbreviation: "C2 Aperture" },
  { chinese: "消像散器", english: "Stigmator", abbreviation: "--" },
  { chinese: "相机长度", english: "Camera Length", abbreviation: "L_cam" },
  { chinese: "消光距离", english: "Extinction Distance", abbreviation: "xi_g" },
  { chinese: "偏离参数", english: "Deviation Parameter", abbreviation: "s" },
  { chinese: "相位传递函数", english: "Phase Contrast Transfer Function", abbreviation: "PCTF" },
  { chinese: "对比度传递函数", english: "Contrast Transfer Function", abbreviation: "CTF" },
  { chinese: "强度传递方程", english: "Transport of Intensity Equation", abbreviation: "TIE" },
  { chinese: "双棱镜", english: "Biprism", abbreviation: "--" },
  { chinese: "缺失楔", english: "Missing Wedge", abbreviation: "--" },
  { chinese: "自主实验", english: "Autonomous Experiment", abbreviation: "--" },
  { chinese: "光电关联显微镜", english: "Correlative Light and Electron Microscopy", abbreviation: "CLEM" },
  { chinese: "物理失效分析", english: "Physical Failure Analysis", abbreviation: "PFA" },
  { chinese: "关键尺寸计量", english: "Critical Dimension Metrology", abbreviation: "CD-TEM" },
  { chinese: "自动性能监控", english: "Automated Performance Monitor", abbreviation: "APM" },
  { chinese: "配方编辑器", english: "Recipe Editor", abbreviation: "--" },
];
