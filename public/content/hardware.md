# TEM 硬件发展（Hardware Development）

> 本页基于 R1 硬件发展研究简报（41 篇文献）与 G7 Metrios 自动化计量 TEM 摘要编制。事实均标注来源（R1 文献编号 L1–L41 或 G7 文件名）；不得杜撰。

---

## 总览

TEM 硬件自 1931 年诞生以来，沿着三条主线持续演进：**（1）分辨率**——从光镜水平突破至亚埃（sub-Å）原子分辨，再到 Cc+Cs 双校正；**（2）信息量**——从二维胶片影像到四维数据集（4D-STEM），从 eV 级能谱展宽到 meV 级声子谱学；**（3）自动化**——从专家手动对准到 recipe 驱动的无人值守计量 TEM、AI 实时决策的自主实验（autonomous experiment）。三条主线交汇，使 TEM 从实验室探索工具演化为半导体工厂高通量计量平台和材料科学的"原子尺度实验室"。

---

## 发展时间线（1931–2026）

| 年份 | 里程碑 | 关键人物 / 厂商 | 意义 | 引用 |
|------|--------|----------------|------|------|
| 1931 | 首台电子显微镜（两级磁透镜） | Knoll & Ruska（柏林工大） | 开启电子显微学纪元 | L1 |
| 1933 | 首台 TEM 突破光学衍射极限（>50× 光镜分辨率） | E. Ruska | 证明电子波长短可突破光学极限 | L1 |
| 1939 | 首台商用 TEM | Siemens & Halske | 电子显微学从实验室走向工业 | — |
| 1947 | Scherzer 定理：旋转对称透镜球差不可消除 | O. Scherzer | 为后续 50 年像差校正奠定理论边界 | L2 |
| 1960s | LaB6 电子源替代 W 灯丝，亮度提升 5–10× | A. N. Broers 等 | 电子源进入第二代 | L3 |
| 1970s | 首台 STEM（VG HB5）与冷场发射枪（CFEG） | A. V. Crewe | STEM 成像与冷场发射诞生 | L4 |
| 1980s | 首台 Schottky FEG TEM，亮度再跃升 1–2 个量级 | — | 电子源进入第三代，成为后来主流配置 | L5 |
| 1995 | 首台物镜 Cs 校正器装于 FEI CM200（点分辨 0.21 nm） | Haider, Rose, Urban | 像差校正从理论进入实验 | L2 |
| 1997 | 首台商业化 Cs 校正 STEM（Nion） | Krivanek, Dellby | STEM 像差校正商业化 | L6 |
| 1998 | 首台 Cs 校正 TEM（CEOS 六极校正器） | Haider 等 | TEM 像差校正商业化 | L2 |
| 2001 | STEM 首次突破 1 Å 分辨率 | Krivanek 等 | 亚埃时代前奏 | L7 |
| 2002 | 首台商用 Cs 校正 TEM（LEO 922 Omega） | Kabius, Haider 等 | 材料科学进入 Cs 校正实用阶段 | L8 |
| 2005 | FEI Titan TEM 平台发布（300 kV，集成 FEG + 单色器接口） | FEI | 高端分析 TEM 的模块化平台时代 | — |
| 2008 | 亚埃分辨率时代开启（OÅM 计划，0.5 Å） | O'Keefe 等 | 原子分辨成像成为常规能力 | L9 |
| 2009 | JEOL ARM200F 发布（200 kV 球差校正 + CFEG） | JEOL | 日本厂商进入球差校正高端市场 | — |
| 2012 | 首台单色器 STEM 实现 30 meV 能量分辨 | Krivanek 等 | EELS 进入 meV 时代 | L10 |
| 2013 | Gatan K2 Summit DED 与 FEI Falcon II 商用化 | Gatan, FEI | 直接电子探测器开启冷冻电镜"分辨率革命" | L11 |
| 2014 | JEOL ARM300F / GRAND ARM 发布（300 kV，TEM 0.05 nm） | JEOL | 300 kV 球差校正 TEM 商用成熟 | — |
| 2016 | Cc+Cs 双校正器 TEM（20–80 kV） | Linck, Haider, Rose 等 | 低电压原子分辨用于束敏感材料 | L12 |
| 2019 | Nion HERMES 单色器 STEM 实现 4.2 meV EELS | Krivanek 等 | 振动/声子谱学成为可能 | L13 |
| 2019 | Thermo Fisher Krios G4 Cryo-TEM 发布 | Thermo Fisher | 冷冻电镜硬件迭代 | — |
| 2020 | JEOL ARM300F2 (GRAND ARM2) 发布 | JEOL | 大立体角 EDS + 新一代极靴 | — |
| 2021 | Thermo Fisher Spectra Ultra S/TEM 发布 | Thermo Fisher | 双校正器高端分析平台 | — |
| 2022 | 4D-STEM + 像素探测器（Medipix/EMPAD）成为标准配置 | — | 四维数据采集进入主流 | L14 |
| 2024–2026 | AI 自动校准、recipe 驱动计量 TEM 成为产业热点 | Botifoll, Kalinin 等 | TEM 从"手动仪器"走向"自主代理" | L15 / G7 |

---

## 硬件模块详解

### 1. 电子源（Electron Source）

#### 现状结论

电子源是 TEM 分辨率的首要瓶颈之一。当前主流配置为 **Schottky FEG（热场发射枪）**，高端研究平台逐步采用 **Cold FEG（冷场发射枪）** 以获得更高亮度与相干性。四代的演进使亮度跨越 3 个数量级，能量发散从 2.5 eV 降至 0.2 eV。

#### 演进过程与关键指标

| 代际 | 类型 | 亮度（A·cm⁻²·sr⁻¹） | 能量发散 ΔE | 寿命 | 交叉斑直径 | 引用 |
|------|------|---------------------|-------------|------|-----------|------|
| 第一代 | W 灯丝（Tungsten Filament） | ~10¹⁰ | ≈ 2.5 eV | ~100 h | >105 nm | L3, L5 |
| 第二代 | LaB6（六硼化镧） | ~5×10¹¹ | ≈ 1.5 eV | ~1000 h | — | L3, L5 |
| 第三代 | Schottky FEG（ZrO/W） | ~5×10¹² | 0.5–0.7 eV | >5000 h | — | L5, L17 |
| 第四代 | Cold FEG（CFEG，纯 W 尖） | ~10¹³ | 0.2–0.3 eV | — | — | L5, L17, L18 |

- **W 灯丝**：1930s 起使用，结构简单、成本低，但亮度与相干性最差 [L3][L5]。
- **LaB6**：1960s 引入，单晶六硼化镧阴极工作温度 1500°C，亮度提升 5–10×，寿命延长 10× [L3][L5]。近年 LaB6 纳米针尖作为冷场发射源被重新研究，亮度与稳定性均有提升 [L16]。
- **Schottky FEG**：1980s 商用化，ZrO/W 涂层尖端实现热辅助场发射，是目前最广泛配置的标准源，稳定性 <1%/h [L5][L17]。
- **Cold FEG**：纯 W 尖室温场发射，亮度与相干性最优，但稳定性较差（~5%/h）且需 10⁻¹¹ Torr 超高真空 [L5][L17][L18]。JEOL ARM200F/300F 系列标配 CFEG，实现原子分辨 EELS 与相干衍射成像 [L19]。

#### 代表产品

- **Schottky FEG**：Thermo Fisher Titan/Spectra 系列、多数 JEOL TEM 标准配置
- **Cold FEG**：JEOL ARM200F/300F/NeoARM200CF、Hitachi HF-3300/5000
- **LaB6 纳米针尖**：研究阶段 [L16]

#### 趋势

向更高亮度、更低能量发散、更高相干性的方向发展。LaB6 纳米线/纳米针尖作为低成本高亮度源正在复兴；CFEG 与激光驱动超快电子源结合催生了超快 TEM（UTEM）新分支 [L18]。

---

### 2. 磁透镜系统与球差校正器（Magnetic Lens & Cs-Corrector）

#### 现状结论

球差校正器（Spherical Aberration Corrector, Cs-corrector）已成为高端 TEM/STEM 的标准配置，使点分辨率从 ~0.2 nm 推进至 <0.05 nm（亚埃）。Cc+Cs 双校正器进一步突破低电压（<80 kV）原子分辨极限。

#### 演进过程

- **1947**：Scherzer 证明旋转对称电子透镜的球差（Cs）不可通过简单透镜设计消除——为后续 50 年探索设定了理论边界 [L2]。
- **1995**：Haider 与 Rose 基于六极校正器方案，首次在 FEI CM200 上实现 Cs 校正，点分辨从 0.24 nm 提升至 0.21 nm [L2]。
- **1997–1999**：Krivanek 与 Dellby 在 VG STEM 上实现四极-八极校正器，首次商业 Cs 校正 STEM [L6]。
- **1998**：Haider 等发表首台 Cs 校正 TEM（Nature），使用六极校正器 [L2][L8]。
- **2001**：Krivanek 等首次实现 <1 Å STEM 分辨率 [L7]。
- **2002**：Kabius 等报道首台商业化 Cs 校正 TEM 在材料科学中的应用 [L8]。
- **2008**：O'Keefe 在 TEAM（Transmission Electron Aberration-corrected Microscope）项目中实现 0.5 Å 分辨率，正式开启亚埃时代 [L9]。
- **2016**：Linck 等实现 Cc+Cs 双校正器 TEM（20–80 kV），进一步突破低电压极限 [L12]。

#### 关键人物

| 人物 | 机构 | 贡献 |
|------|------|------|
| Harald Rose | Ulm / Darmstadt | 提出六极与四极-八极校正器理论框架 |
| Maximilian Haider | CEOS | 1998 年首台 Cs 校正 TEM 实现者 |
| Ondrej Krivanek | Nion | 1997 年首台 Cs 校正 STEM 实现者 |
| Knut Urban | Jülich | 与 Haider 合作完成 TEAM 项目 |

#### 关键指标

| 参数 | 无校正（传统 TEM） | Cs 校正 TEM | Cc+Cs 双校正 |
|------|-------------------|-------------|-------------|
| 点分辨率 | ~0.2–0.3 nm | <0.05 nm（亚埃） | <0.05 nm @ 20–80 kV |
| 信息极限 | 受 Cs 限制 | 受信息传递限制 | 受 Cc 与 Cs 同时限制 |
| 适用电压 | 200–300 kV | 200–300 kV | 20–80 kV（束敏感材料） |
| 代表文献 | — | L2, L8, L9 | L12 |

#### 代表产品

- **CEOS**：不整机销售，为 FEI/JEOL/Hitachi 提供 Cs/Cc 校正器模块
- **Nion**：专用于低电压 STEM 与单色器，2023 年实现 0.1 nm @ 60 kV
- **JEOL**：自研 12 极校正器（ARM300F GRAND ARM 系列）

#### 趋势

从单纯 Cs 校正走向 Cc+Cs 双校正；低电压（<80 kV）原子分辨用于束敏感材料（2D 材料、有机分子筛等）；像差校正器已成为高端 TEM 标准配置。

---

### 3. 单色器（Monochromator）

#### 现状结论

单色器通过速度选择器或 Ω 型滤波器压缩入射束能量展宽，使 EELS 能量分辨率从 eV 量级进入 meV 量级，实现"原子尺度的红外光谱学"。2019 年 Nion HERMES 达到 4.2 meV，为当前世界纪录。

#### 演进过程

| 年份 | 里程碑 | 能量分辨 | 引用 |
|------|--------|---------|------|
| 2003 | 反卷积替代单色器方案 | ~300 meV | L21 |
| 2005 | 单色器 TEM 商用化初期 | ~100 meV | L22 |
| 2009 | 高能量分辨单色器用于 Cs 校正 STEM | ~10 meV | L23 |
| 2012 | 单色器辅助 <0.5 Å TEM 分辨 | — | L24 |
| 2013 | 单色器 STEM 实现 30 meV 原子尺寸探针 | 30 meV | L10 |
| 2018 | FEI Titan 单色器优化 | 40 meV | L25 |
| 2019 | Nion HERMES 单色器 STEM | **4.2 meV**（世界纪录） | L13 |
| 2021 | 同位素分辨 EELS | ~6 meV | L26 |

#### 关键指标

| 配置 | 典型能量分辨 ΔE | 主要应用 |
|------|----------------|---------|
| 无单色器 + Schottky FEG | 0.5–0.7 eV | 常规 EELS、元素分析 |
| 无单色器 + Cold FEG | 0.2–0.3 eV | 高分辨 EELS、精细结构 |
| 单色器 + Schottky FEG | 10–100 meV | 价带电子结构、低损区分析 |
| 单色器 + Cold FEG | <10 meV（最佳 4.2 meV） | 振动谱学、声子谱学、同位素分辨 |

#### 代表产品

- **Nion HERMES**：专用于超低能量分辨 STEM-EELS，当前世界纪录保持者
- **FEI/Thermo Fisher Titan 单色器**：FEI Titan 平台集成 Ω 型单色器
- **JEOL**：高端 ARM 系列可选配单色器

#### 趋势

能量分辨已从 eV 量级进入 meV 量级。单色器与冷场发射枪的组合成为获得 <10 meV 分辨率的关键。向"原子尺度的振动光谱学"演进。

---

### 4. 探测器（Detector）

#### 现状结论

探测器技术经历了胶片 → CCD → 直接电子探测器（DED）→ 像素探测器（Pixelated Detector）四代跃迁。DED 已全面替代 CCD 成为高端 TEM 标配；4D-STEM 探测器向更大面积、更高帧率、更高动态范围发展。

#### 演进过程

| 代际 | 技术 | 核心特征 | 局限性 | 引用 |
|------|------|---------|--------|------|
| 胶片时代 | 感光胶片 | 1930s–1990s，记录衍射花样 | DQE 低，无法实时数字化 | — |
| CCD 时代 | 闪烁体 + 光纤耦合 | 1990s–2010s，数字化成像 | 点扩散函数退化，间接转换 | — |
| DED 时代 | 直接电子探测 | 2010s–，电子计数模式 | 需高真空、高帧率存储 | L11 |
| 像素探测器 | 像素化直接探测 | 2020s–，4D-STEM 核心 | 数据量巨大 | L14 |

#### 直接电子探测器（DED）代表产品

| 产品 | 厂商 | 特点 | 引用 |
|------|------|------|------|
| K2 Summit / K3 | Gatan | 电子计数模式，DQE 接近理想值，K3 帧率 400 fps | L11, L27 |
| Falcon II/III/4 | FEI/Thermo Fisher | 集成于 TEM 柱内，滚动快门 + 计数模式，低剂量 cryo-EM | L11, L28 |
| EMPAD | 康奈尔大学 | 128×128 像素、1000 fps 像素化 DED，开创 4D-STEM | L14 |
| Medipix3 / Merlin / TIMEPIX | CERN 技术转移 | 用于 4D-STEM 与电子衍射，高帧率像素计数 | L14, L29 |
| KITE | — | 高帧率高计数率像素化 ASIC（4D-STEM 专用） | L29 |

#### 4D-STEM

像素化探测器记录会聚束电子衍射（CBED）全图，生成四维数据集（probe position × diffraction pattern），用于：
- 电子叠层成像（Ptychography）
- 应变测量（Strain Mapping）
- 差分相位衬度（DPC / iDPC）
- 虚拟探测器成像（Virtual Detector）

#### 趋势

DED 已全面替代 CCD 成为高端 TEM 标配；4D-STEM 探测器向更大面积（>512×512）、更高帧率（>10 kHz）、更高动态范围发展；AI 实时处理 4D-STEM 数据流成为新方向。

---

### 5. 样品杆与原位硬件（Specimen Holders & In-situ Hardware）

#### 现状结论

原位（In-situ）TEM 允许在真实工作条件（热、电、力、流体、气氛）下观测材料动态过程。MEMS 芯片集成多场耦合（热-电-力-流体）已成为主流技术路线。

#### 各类原位样品杆

| 类型 | 原理 | 温度 / 条件范围 | 典型应用 | 引用 |
|------|------|----------------|---------|------|
| 加热杆（Heating Holder） | W 丝或 MEMS 芯片加热器 | >1000°C | 相变、烧结、催化 | L30 |
| 电学杆（Electrical Holder） | 集成微电极 | 室温–高温 | 原位电化学、电池充放电 | L31 |
| 力学杆（Mechanical Holder） | 纳米压痕 / 拉伸机构 | 室温–高温 | 变形机制、断裂 | L31 |
| 液体杆（Liquid Cell Holder） | MEMS 芯片封闭液体池 | 室温 | 液相结晶、电化学反应 | L32 |
| 气体杆（Gas Cell Holder） | 差分泵气体池 | 可控气压 | 气相催化、腐蚀 | L32 |
| 冷冻杆（Cryo Holder） | 液氮 / 液氦冷却 | –180°C ~ 室温 | 冷冻电镜、束敏感样品 | — |
| 倾转断层杆（Tomography Holder） | 双倾 / 多轴倾转 | 室温–低温 | 电子断层三维重构 | — |

#### 关键参数

- 加热杆：基于 MEMS 芯片的加热器升温速率可达 10⁶ °C/s（超快加热），温控精度 <1°C [L30]
- 电学杆：电极间隙可小至数十纳米，适合单个纳米线/纳米颗粒的实时电学测量 [L31]
- 液体杆：液体池厚度 50–500 nm，通过电子束透明窗（SiNₓ 膜）封闭 [L32]

#### 趋势

MEMS 芯片集成多场耦合（热-电-力-流体）成为主流；液体池 TEM 向可控流速与电化学反应拓展；ETEM 向更高气压（接近大气压）与更快时间分辨发展。

---

### 6. 真空、物镜环境与 ETEM（Vacuum, Objective Lens Environment & ETEM）

#### 现状结论

TEM 柱体需维持 10⁻⁵–10⁻⁸ Torr 高真空。物镜极靴（Objective Pole Piece）的设计决定了样品区的空间与磁场环境，进而影响特殊模式（如 Lorentz TEM）的可行性。环境 TEM（ETEM）通过差分泵系统在样品区维持可控气压（mbar 级），实现气-固反应的原位观测。

#### 物镜环境与 Lorentz 模式

- **标准物镜极靴**：强磁场（~2 T）约束在极靴间隙，样品处于强磁场中——适合常规成像但不适合磁性样品。
- **Lorentz 模式**：通过关闭物镜、使用专用 Lorentz 极靴或物镜 mini-lens 将样品移出强磁场区，观测磁畴结构。
- **JEOL FHP2 极靴**：ARM300F2 采用的新型极靴，优化了大立体角 EDS 探测，同时保持高分辨能力。

#### 环境 TEM（ETEM）

| 时期 | 发展 | 引用 |
|------|------|------|
| 1990s–2000s | FEI 基于 Tecnai 平台开发 ETEM；Hitachi 开发 300 kV ETEM | L33 |
| 2010s | FEI Titan ETEM G2（2015）成为催化研究标准平台；原子分辨 ETEM 观测气-固反应成为常态 | L33, L34 |
| 2020s | 向更高气压、更快时间分辨、多气氛控制发展 | — |

- **原理**：通过多级差分泵（Differential Pumping）在样品区维持 mbar 级气压，其余柱体保持高真空。
- **应用**：催化反应、氧化/还原、气相沉积、腐蚀等气-固界面过程的原位观测 [L33][L34]。

#### 趋势

ETEM 向更高气压（接近大气压）、更快时间分辨、多气氛/多温度耦合控制发展；Lorentz TEM 向矢量场成像（differential phase contrast）与低电压优化发展。

---

### 7. 自动化与 AI（Automation & Artificial Intelligence）

#### 现状结论

AI 与自动化正在重塑 TEM 的操作范式：从"专家手动对准"到"自动校准"，再到"recipe 驱动的无人值守批量计量"，最终走向"AI 实时决策的自主实验（autonomous experiment）"。半导体工业是这一趋势的最大推手。

#### 演进层次

| 层次 | 描述 | 代表技术 / 产品 | 引用 |
|------|------|----------------|------|
| L1 自动校准 | CNN 实现聚光镜光阑自动对准，精度媲美专家 | Grossetête 等（2024） | L38 |
| L2 Recipe 驱动 | 预设 recipe 实现无人值守批量成像与计量 | Metrios DX 系列 | G7 |
| L3 智能分析 | 自动晶体结构识别、界面分析、4D-STEM 数据压缩 | Leitherer 等；Ophus 等 | L39, L40 |
| L4 自主实验 | AI 实时决定下一探测位置，闭环 STEM 实验 | Kalinin 等（2021, 2023） | L40, L41 |

#### 落地案例：Metrios 自动化计量 TEM（G7）

**Thermo Scientific Metrios DX 系列**是专为半导体计量/检测设计的自动化 TEM/STEM 系统 [G7]：

- **核心目标**：提高易用性和通量（throughput），实现"press play and walk away"的自动化数据收集。
- **Recipe 驱动工作流**：
  - 通过 Metrios Recipe Editor 构建采集配方（导航 → 对准 → 成像 → 计量 → EDS）
  - 支持表达式（Expressions）实现活动间数据传递
  - 支持逻辑控制（If-Else、Repeat、Sequence Fault Handling）
  - 典型在线采集配方：Tool Setup → Low Mag Tracking → Auto Eucentric Height → Mid Mag Tracking + AZA → Final Image Acquisition → STEM Acquisition → Finishing Reset
- **Autofunctions（自动功能）**：
  - TEM：AutoFocus Beam Tilt、Auto Eucentric Height、Align Zone Axis、Center Beam
  - STEM：STEM Auto Eucentric Height、STEM Auto Focus、STEM AZA、OptiSTEM（DX 包，提供 C1/A1/A2/B2 像差校正）
  - DCFI（Drift Corrected Frame Integration）：漂移校正
- **APM（Automated Performance Monitor）**：自动验证显微镜状态是否满足规格和计量精度要求，检查十余项关键对准和性能指标（Gun Tilt/Shift、Beam Tilt Pivot Points、C2 Aperture、Condenser Center、Rotation Center、放大率校准等），输出 HTML 报告 [G7]。
- **导航方式**：Stage（机械台）、Piezo-stage（压电台）、Image Shift（TEM）/ Beam Shift（STEM）
- **作业模式**：Fully Automated Job（全自动）、Guided Job（分步引导）、Multi-Pass Job（多轮）、FIT（Flexible Image Taker，半自动）
- **数据管理**：Microscope Data Services（MDS）数据库集中管理图像、计量结果、配方、作业信息；支持离线计量（Offline Metrology），将机时与分析时间解耦 [G7]。

#### AI 在 TEM 中的其他应用

- **自动晶体结构识别**：Leitherer 等（2023）使用 AI 自动识别晶体结构 [L39]
- **4D-STEM 实时压缩与特征提取**：Kalinin 等（2022）综述机器学习在 STEM 中的应用 [L40]
- **自主实验（Autonomous Experiment）**：Kalinin 等（2021, 2023）实现闭环 STEM 实验，AI 实时决定下一探测位置 [L40][L41]

#### 趋势

从"辅助工具"走向"自主代理"；大模型（LLM）与多模态 AI 整合 TEM 图像-谱学-衍射数据；云端协同与远程自动化运维。半导体工业将继续推动 recipe 驱动计量 TEM 的标准化与普及。

---

### 8. 厂商机型图谱（Vendor Product Landscape）

#### 主要厂商代表机型

| 厂商 | 关键机型 | 发布年份 | 核心特征 | 引用 |
|------|----------|----------|----------|------|
| **Thermo Fisher（原 FEI）** | Titan TEM 平台 | 2005 | 300 kV，集成 FEG + 单色器 + Cs 校正接口 | — |
| | Titan Krios G2 Cryo-TEM | 2011 | 冷冻电镜旗舰，300 kV，autoloader | — |
| | Krios G4 | 2019 | 新一代冷冻电镜 | — |
| | Spectra Ultra S/TEM | 2021 | 300 kV，双校正器，高端分析 | — |
| | Tundra Cryo-TEM | 2020 | 100 kV 入门级冷冻电镜 | — |
| | **Metrios DX** | — | 200 kV 自动化计量 TEM，recipe 驱动 | G7 |
| **JEOL** | JEM-ARM200F | 2009 | 200 kV，球差校正 + CFEG，TEM 0.19 nm | — |
| | JEM-ARM300F（GRAND ARM） | 2014 | 300 kV，自研 12 极校正器，TEM 0.05 nm | — |
| | JEM-ARM300F2（GRAND ARM2） | 2020 | 新一代 FHP2 极靴，大立体角 EDS | — |
| | JEM-NeoARM200CF | 2026 | 最新 CFEG 球差校正平台 | — |
| **Hitachi** | HF-3300 | 2006/2008 | 300 kV 冷场发射 TEM | — |
| | HD-2700 | 2006 | 球差校正专用 STEM，首台原子分辨 SE-STEM | — |
| | HF-5000 | 2015 | 60–200 kV 球差校正 TEM/STEM | — |
| **Nion** | UltraSTEM / HERMES | 2010s– | 专用于低电压 STEM 与单色器，2023 年实现 0.1 nm @ 60 kV | — |
| **Tescan** | TENSOR | 2020s | 4D-STEM 专用 TEM，集成像素探测器 | — |
| **CEOS** | — | 1998– | 不整机销售，为 FEI/JEOL/Hitachi 提供 Cs/Cc 校正器模块 | L2 |

#### 定位对比

| 维度 | Thermo Fisher | JEOL | Hitachi | Nion | Tescan |
|------|--------------|------|---------|------|--------|
| 优势领域 | 冷冻电镜、生物、工业计量 | 材料科学、球差校正 TEM | 冷场发射、SE-STEM | 低电压 STEM、单色器 | 4D-STEM |
| 电子源 | Schottky FEG 为主 | CFEG 为主 | CFEG | CFEG | Schottky FEG |
| 校正器 | CEOS 合作 | 自研 | CEOS 合作 | 自研 | — |
| 特色配置 | Autoloader、MDS 数据管理 | 大立体角 EDS | SE 探测器 | HERMES 单色器 | 集成像素探测器 |
| 自动化 | Metrios（recipe 驱动） | JEOL 自动功能 | — | — | — |

---

## 与用户上传资料的关系

用户上传的 24 份资料中，以下模块已有基础内容可直接链接到技术详解页：

| 硬件模块 | 相关上传资料 | 对应技术页 |
|----------|-------------|-----------|
| 电子源（W/LaB6/FEG/CFEG） | 无直接对应 | 需独立撰写 |
| 磁透镜与 Cs 校正器 | 无直接对应 | 需独立撰写 |
| 单色器 | 无直接对应 | 需独立撰写 |
| 探测器（CCD→DED→像素探测器） | 无直接对应 | 需独立撰写 |
| 样品杆与原位硬件 | 无直接对应 | 需独立撰写 |
| 真空与物镜环境、ETEM | 无直接对应 | 需独立撰写 |
| **自动化与 AI** | **G7 Metrios 自动化计量 TEM 培训文档** | **技术页「AI 自动化」、应用页「半导体与工业计量」** |
| 冷冻电镜硬件 | G1–G6 中 cryo-EM 相关摘要 | 技术页「Cryo-EM/ET」、应用页「软物质与生物」 |

> **说明**：用户上传资料以 cryo-EM/ET（G1–G6）和自动化计量 TEM（G7）为主，其余硬件模块（电子源、透镜、校正器、单色器、探测器、原位硬件）在 R1 研究简报中有详细文献支撑，但上传资料中无直接对应。建议在技术详解页中交叉引用：
> - **G7 Metrios** → 技术页「AI 自动化」、应用页「半导体与工业计量」
> - **G1–G6 cryo-EM** → 技术页「Cryo-EM/ET」、应用页「软物质与生物」
> - **光路图（图1–图5）** → 技术页「TEM 成像/衍射光路、STEM 光路」

---

## 参考文献

| 编号 | 标题 | 作者 | 年份 | 期刊 | 引用数 |
|------|------|------|------|------|--------|
| L1 ★ | The development of the electron microscope and of electron microscopy | E Ruska | 1987 | *Rev. Mod. Phys.* | 571 |
| L2 ★ | Developments of aberration correction systems for current and future requirements | M Haider 等 | 2008 | *Springer* | — |
| L3 | Electron Sources (TEM textbook chapter) | DB Williams, CB Carter | 2009 | *Springer* | 35 |
| L4 | — | A.V. Crewe | 1970s | 首台 STEM 与 CFEG | — |
| L5 ★ | EELS in the TEM | RF Egerton, M Malac | 2005 | *J. Electron Spectrosc.* | 145 |
| L6 | Ultramicroscopy | OL Krivanek, N Dellby, AR Lupini | 1999 | *Ultramicroscopy* | — |
| L7 | — | 多源综述 | 2001 | STEM <1 Å | — |
| L8 ★ | First application of a spherical-aberration corrected TEM in materials science | B Kabius 等 | 2002 | *J. Electron Microsc.* | 46 |
| L9 ★ | Seeing atoms with aberration-corrected sub-Ångström electron microscopy | MA O'Keefe | 2008 | *Ultramicroscopy* | 76 |
| L10 ★ | Monochromated STEM with a 30 meV-wide, atom-sized electron probe | OL Krivanek 等 | 2013 | *Microscopy* | 172 |
| L11 ★ | Quantitative characterization of electron detectors for TEM | AI Ruskin 等 | 2013 | *J. Struct. Biol.* | 290 |
| L12 ★ | Chromatic aberration correction for atomic resolution TEM imaging from 20 to 80 kV | M Linck 等 | 2016 | *Phys. Rev. Lett.* | 186 |
| L13 ★ | Progress in ultrahigh energy resolution EELS | OL Krivanek 等 | 2019 | *Ultramicroscopy* | 233 |
| L14 ★ | Detectors—The ongoing revolution in STEM | I MacLaren 等 | 2020 | *APL Mater.* | 97 |
| L15 | Machine learning in scanning transmission electron microscopy | SV Kalinin 等 | 2022 | *Nat. Rev. Mater.* | 244 |
| L16 | A stable LaB6 nanoneedle field-emission point electron source | S Tang 等 | 2021 | *Nanoscale* | 66 |
| L17 | Electron Source Fundamentals | Thermo Fisher Scientific | 2023 | Blog | — |
| L18 ★ | Development of a high brightness ultrafast TEM based on a laser-driven CFEG | F Houdellier 等 | 2018 | *Ultramicroscopy* | 188 |
| L19 | Performances of an 80–200 kV microscope employing CFEG and Cs-corrected objective lens | C Ricolleau 等 | 2013 | *J. Electron Microsc.* | 68 |
| L20 ★ | Development of Cs and Cc correctors for transmission electron microscopy | F Hosokawa 等 | 2013 | *J. Electron Microsc.* | 102 |
| L21 ★ | Improving energy resolution of EELS spectra: an alternative to the monochromator solution | A Gloter 等 | 2003 | *Ultramicroscopy* | 229 |
| L22 | Valence EELS in monochromated STEM | R Erni, ND Browning | 2005 | *Ultramicroscopy* | 129 |
| L23 ★ | High-energy-resolution monochromator for aberration-corrected STEM/EELS | OL Krivanek 等 | 2009 | *Philos. Mag.* | 229 |
| L24 | Using a monochromator to improve TEM resolution below 0.5 Å | H Sawada 等 | 2012 | *Ultramicroscopy* | — |
| L25 | Optimization of monochromated TEM for ultimate resolution | S Lopatin 等 | 2018 | *Ultramicroscopy* | 53 |
| L26 | Isotope-resolved EELS in monochromated STEM | JA Hachtel 等 | 2021 | *Microsc. Microanal.* | 12 |
| L27 ★ | Seeing tobacco mosaic virus through direct electron detectors | SA Fromm 等 | 2015 | *J. Struct. Biol.* | 107 |
| L28 ★ | FEI's direct electron detector developments | M Kuijper 等 | 2015 | *J. Struct. Biol.* | 101 |
| L29 | KITE: High frame rate pixelated electron counting ASIC for 4D STEM | P Zambon 等 | 2023 | *Nucl. Instrum. Methods A* | 37 |
| L30 ★ | In situ heating transmission electron microscopy | H Saka 等 | 2008 | *MRS Bull.* | 87 |
| L31 ★ | In situ transmission electron microscopy for energy applications | J Li 等 | 2019 | *Joule* | 121 |
| L32 ★ | Recent progress of in situ TEM for energy materials | C Zhang 等 | 2020 | *Adv. Mater.* | 153 |
| L33 ★ | Advances in the environmental transmission electron microscope (ETEM) | JR Jinschek | 2014 | *Chem. Commun.* | 215 |
| L34 ★ | In situ environmental TEM in imaging gas and liquid phase chemical reactions | J Wu 等 | 2016 | *Adv. Mater.* | 199 |
| L35 ★ | Automated vitrification of cryo-EM samples with controllable thickness | RI Koning 等 | 2022 | *Nat. Commun.* | 55 |
| L36 | EasyGrid: a versatile platform for automated cryo-EM sample preparation | O Gemin 等 | 2026 | *Nat. Methods* | 14 |
| L37 ★ | A streamlined workflow for automated cryo FIB milling | S Tacke 等 | 2021 | *J. Struct. Biol.* | 131 |
| L38 | Principle of TEM alignment using convolutional neural networks | L Grossetête 等 | 2024 | *Ultramicroscopy* | 4 |
| L39 | Automatic identification of crystal structures via AI-based electron microscopy | A Leitherer 等 | 2023 | *npj Comput. Mater.* | 49 |
| L40 ★ | Machine learning in scanning transmission electron microscopy | SV Kalinin 等 | 2022 | *Nat. Rev. Mater.* | 244 |
| L41 ★ | Automated and autonomous experiments in electron and scanning probe microscopy | SV Kalinin 等 | 2021 | *ACS Nano* | 229 |

> ★ = 高被引里程碑论文（>100 次引用或领域内公认开创性工作）
> G7 = Thermo Scientific Metrios TEM Training Guide (PN 1305658 Revision A, March 2019)
