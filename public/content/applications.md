# TEM 应用场景

## 总览

> **核心结论：应用场景决定技术组合，而非反过来。**

透射电子显微镜（Transmission Electron Microscope, TEM）不是一台"万能仪器"，而是一套可模块化组合的信息获取平台。同一个物理信号通道（如会聚束电子衍射）在半导体应变计量、电池界面分析和二维材料缺陷识别中承担着完全不同的角色。因此，**学习 TEM 的正确路径是：先明确"我要解决什么问题"，再倒推"需要哪些技术组合与硬件配置"**。

本板块按"样品类型 + 核心科学/工程问题"将 TEM 应用划分为六大场景族。每族给出：核心问题定义、常用技术组合（含对应站内技术页链接）、关键硬件需求、典型案例与代表文献、以及针对性的学习路径建议。

| 场景族 | 核心特征 | 代表性技术组合 | 关键硬件 |
|--------|----------|----------------|----------|
| 1. 半导体与工业计量 | 自动化、重复性、Recipe 驱动 | XTEM、HRTEM、STEM-EDS、NBD/PED 应变、CD-TEM 计量 | 200 kV FEG、自动化计量 TEM、FIB 制样联动 |
| 2. 硬材料 | 衍衬缺陷分析、原位力学 | BF/DF 衍衬、HRTEM、SAED、原位力学 TEM、EDS | 高分辨物镜、原位力学杆 |
| 3. 能源与化学 | 束流敏感、空气敏感、原位/Operando | Cryo-TEM、原位液相/电化学 TEM、STEM-EELS/EDS | 冷冻杆、液相/气相原位 Cell、低剂量探测 |
| 4. 低维与量子材料 | 原子分辨、场成像（电磁场） | 球差校正 STEM-ADF、iDPC、低剂量 HRTEM、4D-STEM | Cs 校正器、低压模式、低剂量相机 |
| 5. 软物质与生物 | 低剂量、冷冻工作流 | 染色 TEM、LP-TEM、Cryo-TEM/ET、电子断层 | 低剂量模式、液相 Cell、Cryo 系统 |
| 6. 前沿交叉 | 横向技术、贯穿全场景 | 原位 TEM、4D-STEM、Ptychography、AI 自主实验 | MEMS 芯片原位杆、像素探测器、GPU 集群 |

---

## 1. 半导体与工业计量（Semiconductor & Industrial Metrology）

### 核心问题

在纳米尺度定位失效物理部位（短路/漏电/参数漂移），表征晶体管结构（FinFET/GAA）、金属互连、掺杂分布与局部应变。TEM 是物理失效分析（Physical Failure Analysis, PFA）链条——电性定位 -> 去层 -> 截面/平面 TEM——的终极分辨率手段 [R2-L1][R2-L2]。工业计量侧则要求 TEM 作为高通量、可重复的尺寸测量工具（CD-TEM），直接服务于工艺开发监控 [R2-L3][R2-L4]。

### 常用技术组合

| 技术 | 在该场景中的作用 | 站内技术页 |
|------|------------------|------------|
| **XTEM（截面 TEM）** | 观察层叠结构、栅极/互连截面形貌 | [TEM 成像光路](../techniques/tem_imaging) |
| **HRTEM** | 栅氧/外延界面原子结构 | [高分辨 TEM](../techniques/hrtem) |
| **STEM-HAADF + EDS/EELS** | 元素分布 Mapping、界面成分突变 | [STEM 成像](../techniques/stem)、[EDS](../techniques/eds)、[EELS](../techniques/eels) |
| **NBD / PED 应变** | 局部应变测量（精度 0.02-0.05%，空间分辨 ~1-5 nm）[R2-G4] | [NBD](../techniques/nbd)、[PED](../techniques/ped) |
| **电子全息 / SCM** | 掺杂分布与电势定量 | [电子全息](../techniques/holography) |
| **CD-TEM 计量** | 关键尺寸（CD）、Pitch、层厚自动测量 [R2-L5] | [自动化 TEM](../techniques/automation) |

### 硬件需求

- **200 kV FEG 平台**：兼顾穿透力与分辨率，稳定束流满足计量重复性。
- **自动化计量 TEM**：以 Thermo Fisher Metrios 为代表，Recipe 驱动、TEMLink 晶圆追踪、APM 性能监控 [G7]。
- **FIB-SEM 联动制样**：精确制备含目标缺陷的 TEM 薄片（Lamella）。
- **Ceta / DED 相机**：高动态范围衍射相机用于 NBD 应变采集。

### 典型案例

1. **NiSi 异常生长致结漏电失效** —— 先进 TEM 分析定位异常硅化物生长区，揭示漏电机制 [R2-L2]。
2. **3D NAND / DRAM 自动 EFTEM 计量** —— 2026 年报道的自动化能量过滤 TEM 计量，实现存储器件关键尺寸高通量表征 [R2-L3]。
3. **深度学习自动分割计量** —— SEM/TEM 图像的深度学习自动分割用于半导体计量，降低人工判读差异 [R2-L5]。

### 学习路径建议

1. **入门**：先掌握 [TEM 成像光路](../techniques/tem_imaging) 与 [BF/DF 衍衬](../techniques/bf_df) 基础，理解截面样品成像。
2. **进阶**：学习 [STEM 成像](../techniques/stem) + [EDS](../techniques/eds) 联合分析，以及 [NBD](../techniques/nbd) 应变测量原理。
3. **工业专项**：阅读 Metrios 自动化工作流 [G7]，理解 Recipe 设计、Pattern Match 导航、离线计量闭环。
4. **前沿**：关注 AI 自动分割 [R2-L5] 与 4D-STEM 计量潜力 [R3]。

---

## 2. 硬材料（Structural Materials / Geology / Additive Manufacturing）

### 核心问题

材料的强度/韧性由析出相、位错、界面等微观结构决定。TEM 回答的核心问题包括：析出相与基体的取向关系与半共格界面结构、位错-析出相交互机制、非平衡凝固组织演化、以及地质样品记录的形变/冲击历史 [R2-L6][R2-L7]。

### 常用技术组合

| 技术 | 在该场景中的作用 | 站内技术页 |
|------|------------------|------------|
| **BF/DF 衍衬像** | 定位位错、层错、晶界、第二相 | [BF/DF 衍衬](../techniques/bf_df) |
| **HRTEM** | 界面原子结构、半共格关系直接观察 | [高分辨 TEM](../techniques/hrtem) |
| **SAED / CBED** | 确定取向关系、相鉴定、厚度测量 | [SAED](../techniques/saed)、[CBED](../techniques/cbed) |
| **STEM-EDS/EELS** | 析出相成分、界面元素偏析 | [EDS](../techniques/eds)、[EELS](../techniques/eels) |
| **原位力学 TEM** | 位错-颗粒动态交互、变形机制 | [原位 TEM](../techniques/in_situ) |
| **电子断层** | 三维孔隙/裂纹网络、胞状结构 | [电子断层](../techniques/tomography) |

### 硬件需求

- **高分辨物镜极靴**：保证衍衬像与 HRTEM 的成像质量。
- **原位力学样品杆**：纳米压痕/拉伸，研究变形机制。
- **加热杆**（>1000C）：用于增材制造组织演化原位观察 [R1-L30]。
- **FIB + NanoSIMS/APT 联用**：地质样品同位素-矿物学联合分析 [R2-L38][R2-L39]。

### 典型案例

1. **Cu-Cr-Zr 合金位错-析出动态交互** —— 原位 TEM 拉伸直接观察位错切割/绕过析出相的动态过程 [R2-L8]。
2. **半共格析出界面经典结构** —— Weatherly & Nicholson 1968 年关于析出相界面位错网络的奠基工作 [R2-L6]。
3. **3D 打印合金组织演化** —— 原位 TEM 表征增材制造合金的微结构演化与力学行为 [R2-L41]。
4. **Ryugu 小行星返回样品** —— FIB lift-out + TEM 矿物学分析，揭示太阳系早期物质 [R2-L37]。

### 学习路径建议

1. **入门**：从 [BF/DF 衍衬](../techniques/bf_df) 开始，掌握位错/层错衬度判读；配合 [SAED](../techniques/saed) 花样标定。
2. **进阶**：学习 [HRTEM](../techniques/hrtem) 界面成像与模拟验证；了解 [CBED](../techniques/cbed) 厚度/对称性测量。
3. **原位实验**：阅读 [原位 TEM](../techniques/in_situ) 专题，理解加热/力学杆的操作要点与数据解释陷阱。
4. **地质专项**：掌握 FIB lift-out 制样与 TEM/APT 联用工作流 [R2-L38]。

---

## 3. 能源与化学（Batteries / Catalysis / Photovoltaics）

### 核心问题

电池 SEI/CEI 界面的化学与结构决定循环寿命；催化剂活性位点的原子结构；光伏（含钙钛矿）退化路径。这些对象多为**束流敏感/空气敏感**，驱动 Cryo-TEM 与原位技术进入该领域 [R2-L10][R2-L11]。

### 常用技术组合

| 技术 | 在该场景中的作用 | 站内技术页 |
|------|------------------|------------|
| **Cryo-TEM** | 保真 SEI/CEI 纳米结构（避免电子束/空气破坏） | [Cryo-EM](../techniques/cryo_em) |
| **Operando STEM** | 质量衬度观察 SEI 演化（充放电过程中） | [STEM 成像](../techniques/stem) |
| **原位电化学 TEM** | 实时观察负极锂化/脱锂、枝晶生长 | [原位 TEM](../techniques/in_situ) |
| **STEM-EELS/EDS** | 元素与价态 Mapping（如 Fe2+/Fe3+） | [EELS](../techniques/eels)、[EDS](../techniques/eds) |
| **EFTEM** | 快速元素分布图 | [EFTEM](../techniques/eftem) |
| **原位液相/气相 TEM** | 催化反应实时观测、电池电解液行为 | [环境 TEM](../techniques/etem) |

### 硬件需求

- **冷冻样品杆 / Cryo-TEM 系统**：快速冷冻保持界面真实结构 [R2-L10]。
- **液相/电化学原位 Cell**：MEMS 芯片封闭液体池，实现电化学微电池 [R1-L31][R1-L32]。
- **低剂量采集系统**：电子计数 DED + 低剂量成像方案，降低束流损伤。
- **单色器 EELS**：用于价态精细结构分析 [R1-L13]。

### 典型案例

1. **锂电池 SEI 结构 Cryo-TEM** —— Zhang 等 2021 年利用 Cryo-TEM 揭示 SEI 多层纳米结构（294 引） [R2-L10]。
2. **原位 TEM 电化学锂化** —— Liu & Huang 2011 年原位观察负极材料锂化机制（621 引） [R2-L12]。
3. **LiFePO4/FePO4 化学相分布** —— EFTEM-SI 结合 MLLS 拟合映射 Fe2+/Fe3+ 分布，化学位移约 2 eV [G3]。
4. **钙钛矿退化原位观测** —— 原位 TEM 揭示热/束流耦合退化机制 [R2-L13][R2-L14]。

### 学习路径建议

1. **入门**：先掌握 [EELS](../techniques/eels) 化学态分析（ELNES 指纹）与 [EDS](../techniques/eds) 元素 Mapping。
2. **进阶**：学习 [Cryo-EM](../techniques/cryo_em) 样品制备与低剂量采集策略；理解 SEI 等界面结构的束流敏感性。
3. **原位实验**：阅读 [原位 TEM](../techniques/in_situ) 中液相/电化学 Cell 的设计原理与电子束效应控制。
4. **前沿**：关注 Operando 质量衬度 STEM [R2-L11] 与 Cryo-EM 结合的新工作流。

---

## 4. 低维与量子材料（2D Materials / Magnetism / Ferroelectricity）

### 核心问题

单层 TMDC/石墨烯中的原子缺陷类型与密度决定光电子性能；晶界、层数、转角、异质结界面是核心变量。量子磁性材料中，斯格明子等拓扑自旋结构的三维磁织构、铁电畴壁与涡旋极化、多铁异质结的磁电耦合——需要磁场/电势的纳米定量成像 [R2-L16][R2-L20]。

### 常用技术组合

| 技术 | 在该场景中的作用 | 站内技术页 |
|------|------------------|------------|
| **球差校正 STEM-ADF** | 原子列成像，识别空位/替位/吸附原子 | [STEM 成像](../techniques/stem) |
| **iDPC-STEM** | 轻元素（O, N, B）与重元素同时成像 | [iDPC/DPC](../techniques/idpc_dpc) |
| **低剂量 HRTEM** | 降低电子束对二维材料的敲击损伤 | [高分辨 TEM](../techniques/hrtem) |
| **4D-STEM** | 局域应变、取向 Mapping、虚拟成像 | [4D-STEM](../techniques/4d_stem) |
| **Lorentz TEM** | 磁畴/斯格明子成像（无磁场环境） | [Lorentz TEM](../techniques/lorentz_tem) |
| **离轴电子全息** | 磁感应 B 与电势 V 的定量重建 | [电子全息](../techniques/holography) |
| **DPC/iDPC 场成像** | 内建电场/电荷密度 Mapping | [iDPC/DPC](../techniques/idpc_dpc) |
| **原位低温/电场杆** | 畴翻转动力学、拓扑相变 | [原位 TEM](../techniques/in_situ) |

### 硬件需求

- **Cs 校正器**：实现原子分辨 STEM（<1 A）。
- **低压模式（60-80 kV）**：降低对二维材料的敲击损伤 [R2-L19]。
- **无磁物镜（Lorentz 模式）**：用于磁性材料无场成像。
- **全息双棱镜**：离轴电子全息的专用附件。
- **低温/电场原位杆**：观察畴翻转动力学 [R2-L23]。

### 典型案例

1. **WS2 原子缺陷与光学发射** —— Lin 等 2018 年通过 STEM-ADF 关联原子缺陷类型与光致发光峰位（121 引） [R2-L17]。
2. **斯格明子管束三维磁织构** —— 离轴电子全息与 Lorentz TEM 联用揭示斯格明子管的三维磁结构（171-298 引） [R2-L20][R2-L21]。
3. **铁电畴原位低温 HAADF-STEM** —— Mun 等 2021 年原位观察铁电极化畴转变（20 引） [R2-L23]。
4. **Ptychography 未校正电镜亚埃分辨** —— Nguyen 等 2024 年在未校正电镜中实现亚 0.5 A Ptychography（97 引） [R3]。

### 学习路径建议

1. **入门**：从 [STEM 成像](../techniques/stem) 理解 Z 衬度原理；学习 [球差校正](../techniques/cs_correction) 如何提升分辨率。
2. **进阶**：掌握 [iDPC/DPC](../techniques/idpc_dpc) 轻元素成像与场成像；学习 [4D-STEM](../techniques/4d_stem) 虚拟探测器与应变分析。
3. **磁性专项**：学习 [Lorentz TEM](../techniques/lorentz_tem) 与 [电子全息](../techniques/holography) 的磁定量成像原理。
4. **前沿**：探索 [Ptychography](../techniques/ptychography) 低剂量原子分辨与原子分辨电子断层 [R3]。

---

## 5. 软物质与生物（Polymers / Cryo-EM / Cryo-ET）

### 核心问题

嵌段共聚物相分离形貌、纳米颗粒组装、有机光电活性层多尺度形貌——衬度弱、束流损伤严重是两大难题。生命科学侧则追求近原子分辨的蛋白/病毒结构（Cryo-EM SPA）与细胞内原位三维结构（Cryo-ET）——Cryo-EM 分辨率革命使 TEM 成为结构生物学支柱 [R2-L30][R2-L32]。

### 常用技术组合

| 技术 | 在该场景中的作用 | 站内技术页 |
|------|------------------|------------|
| **Cryo-EM SPA** | 单颗粒分析，近原子分辨蛋白/病毒结构 | [Cryo-EM](../techniques/cryo_em) |
| **Cryo-ET + STA** | 细胞内原位三维结构（子断层平均提升信噪比） | [电子断层](../techniques/tomography) |
| **Cryo-FIB 薄片** | 细胞样品减薄，制备 Cryo-ET 用 Lamella | [样品制备](../techniques/sample_prep) |
| **染色 TEM** | RuO4/OsO4 增强聚合物衬度 | [TEM 成像](../techniques/tem_imaging) |
| **LP-TEM（液相 TEM）** | 观察纳米颗粒组装动力学 | [环境 TEM](../techniques/etem) |
| **电子断层** | 嵌段共聚物三维相分离结构重建 | [电子断层](../techniques/tomography) |
| **室温超薄切片 TEM** | 生物样品常规超微结构观察 | [TEM 成像](../techniques/tem_imaging) |
| **CLEM（光电联用）** | 荧光定位 + EM 高分辨关联 | [CLEM](../techniques/clem) |

### 硬件需求

- **300 kV 冷冻电镜**：高电压穿透厚样品（如细胞），保证分辨率 [R1]。
- **直接电子探测器（DED）**：K3/Falcon 电子计数模式，DQE 接近理论极限，是 Cryo-EM 分辨率革命的核心 [R1-L11]。
- **Cassette 自动上样系统**：一次装载 12 张 Grid，全自动换样 [R1-L37]。
- **Cryo-FIB**：制备细胞内原位 Lamella [R3]。
- **低剂量/飞秒脉冲**：降低软物质辐射损伤 [R2-L28]。

### 典型案例

1. **单颗粒 Cryo-EM 原子分辨** —— Nakane 等 2020 年实现单颗粒 Cryo-EM 原子分辨率（1164 引） [R2-L32]。
2. **SARS-CoV-2 细胞内组装 Cryo-ET** —— Klein 等 2020 年通过 Cryo-ET + Cryo-FIB 观察病毒在细胞内的复制与组装（917 引） [R2-L33]。
3. **嵌段共聚物三维结构** —— 电子断层重建嵌段共聚物相分离三维形貌 [R2-L25]。
4. **LP-TEM 纳米颗粒组装** —— 液相 TEM 实时观察有机纳米材料组装动力学 [R2-L26]。

### 学习路径建议

1. **入门**：理解 [Cryo-EM](../techniques/cryo_em) 基本原理（快速玻璃化、低剂量成像、漂移校正）。
2. **进阶**：学习 Cryo-ET 数据采集（倾转系列）与子断层平均（STA）；掌握 [电子断层](../techniques/tomography) 重建算法。
3. **生物专项**：了解 Cryo-FIB 薄片制备、CLEM 荧光-电镜关联工作流。
4. **软物质专项**：学习低剂量成像策略、染色增强衬度、液相 Cell 设计 [R2-L28]。

---

## 6. 前沿交叉（In-situ / 4D-STEM / AI）

### 核心问题

前沿交叉不是单一"样品类型"驱动的场景，而是一组**横向贯穿所有场景**的技术方向：如何在真实工作条件下（原位/Operando）观测材料动态过程？如何从海量多维数据中提取物理信息（4D-STEM）？如何让 AI 自主设计实验并发现新物理？

### 常用技术组合

| 技术 | 在该场景中的作用 | 站内技术页 |
|------|------------------|------------|
| **4D-STEM** | 会聚束衍射全图记录 -> 虚拟成像/应变/取向/Ptychography | [4D-STEM](../techniques/4d_stem) |
| **Ptychography** | 超越透镜像差限制的计算成像（<20 pm 仪器模糊） | [Ptychography](../techniques/ptychography) |
| **原位 TEM（多物理场）** | 热/电/力/流体耦合，真实条件动态观测 | [原位 TEM](../techniques/in_situ) |
| **环境 TEM（ETEM/NAP）** | 气相/液相可控气氛中的催化反应观测 | [环境 TEM](../techniques/etem) |
| **AI 自动校准/分割** | CNN 自动对准、深度学习图像分析 | [AI 自动化](../techniques/ai_automation) |
| **自主实验（Autonomous EM）** | AI 实时决定下一探测位置，闭环实验 | [AI 自动化](../techniques/ai_automation) |

### 硬件需求

- **像素化直接电子探测器**：EMPAD / Medipix3 / Merlin，用于 4D-STEM 高速衍射图采集 [R1-L14]。
- **MEMS 芯片原位杆**：集成热-电-力-流体多场耦合 [R1-L31]。
- **单色器 + CFEG**：实现 meV 级 EELS，用于振动谱学与带隙测量 [R1-L13]。
- **GPU 集群 / 云端计算**：4D-STEM 与 Ptychography 的 TB 级数据实时处理 [R3]。

### 典型案例

1. **4D-STEM 奠基综述** —— Ophus 2019 年发表 Four-Dimensional STEM 综述（1339 引），定义领域框架 [R3]。
2. **Ptychography 原子分辨极限** —— Chen 等 2021 年在 Science 发表电子 Ptychography 达到原子热振动极限分辨率（707 引） [R3]。
3. **AI 闭环自主 STEM 实验** —— Kalinin 等实现 AI 实时决定探测位置，自主发现纳米等离子体新物理（229-244 引） [R1-L40][R1-L41]。
4. **电池原位电化学 TEM** —— Cheng 等 2025 年 Chem Rev 级综述系统梳理电池原位 TEM（127 引） [R3]。
5. **单色器 EELS 振动谱** —— Krivanek 等 2019 年实现 4.2 meV 能量分辨 EELS，进入声子谱学时代（233 引） [R1-L13]。

### 学习路径建议

1. **入门**：先扎实掌握 [STEM 成像](../techniques/stem) 与 [CBED](../techniques/cbed) 基础，理解 4D-STEM 的数据结构。
2. **进阶**：学习 [4D-STEM](../techniques/4d_stem) 虚拟探测器、应变/取向 Mapping、Ptychography 重建算法。
3. **原位实验**：系统阅读 [原位 TEM](../techniques/in_situ) 专题，理解各类原位 Cell 的设计原理与电子束效应控制。
4. **AI 方向**：了解深度学习在电镜中的应用边界（标注数据稀缺、跨仪器泛化），关注自主实验范式 [R3]。

---

## 场景 x 技术 对应矩阵

以下矩阵汇总六大场景族与主要 TEM 技术的对应关系。符号含义：O 常用；OO 核心；OOO 该场景的定义性技术。

| 技术 \\ 场景族 | 半导体与工业计量 | 硬材料 | 能源与化学 | 低维与量子材料 | 软物质与生物 | 前沿交叉 |
|---|---|---|---|---|---|---|
| BF/DF 衍衬 | O | OO | O | | O | |
| HRTEM | OO | OO | OO | OO | | |
| STEM-HAADF (Z 衬度) | OO | O | OO | OO | | |
| iDPC/DPC | O | | O | OO | O | OO |
| SAED | O | OO | O | O | O | |
| NBD/PED 应变 | OO | O | | O | | |
| CBED 厚度/结构 | O | OO | | | | |
| EDS | OO | OO | OO | O | O | O |
| EELS/EFTEM | OO | O | OO | OO | O | OO |
| 电子全息 | OO (掺杂/电势) | | | OO (磁场) | | |
| 电子断层 | OO (3D 计量) | O | O | O | OO | OO |
| 原位 TEM | O (电学) | OO (力学/加热) | OO (电化学) | O (低温/电场) | OO (液相) | OOO |
| Cryo-TEM/EM | | | OO (SEI/CEI) | O (低温) | OOO | |
| 4D-STEM/Ptychography | O | O | O | OO | | OOO |
| 自动化/AI 计量 | OOO | | | | | OOO |
| Lorentz TEM | | | | OO (磁畴) | | |

> **使用建议**：横向阅读一行，可快速判断某项技术覆盖哪些场景；纵向阅读一列，可获取某一场景的推荐技术组合。同一格子中符号越多，表示该技术在该场景中越不可替代。

---

*本页内容来源：tem_research_R2_applications.md（场景分类与文献）、tem_research_R1_hardware.md（硬件需求）、tem_research_R3_frontier.md（前沿交叉）、tem_digest_G1-G7.md（技术原理基础）。*
