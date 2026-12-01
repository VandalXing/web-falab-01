# 技术详解（下）：谱学 · 相位与三维 · 前沿

> 本板块聚焦 TEM 中谱学分析、相位/三维成像及前沿技术。每节遵循"概述 → 原理（公式）→ 硬件要求 → 操作要点 → 典型应用 → 对比表 → 来源标注"结构。术语中英对照，事实标注来源。

---

## 一、EDS 能谱（Energy Dispersive X-ray Spectroscopy, EDS）

### 1.1 概述

EDS 通过检测样品受电子束激发后发出的特征 X 射线，实现微区元素定性与定量分析。TEM 模式下，薄区样品中电子散射弱，特征 X 射线信号可直接用于定量，无需复杂的体材料 ZAF 校正。现代对称四探测器系统（如 Super-X）将收集立体角提升至 ~0.9 sr，显著提高了轻元素检测灵敏度。EDS 在半导体失效分析（FA）中约占 70% 的工作负载，主要用于元素组成与缺陷分析、掺杂检测及残余元素（F、Cl、Ar 等）筛查。

### 1.2 原理

**特征 X 射线产生**：入射电子将内壳层电子电离，外层电子跃迁填补空位时释放特征 X 射线，能量由 Moseley 定律决定，与原子序数相关。能级跃迁遵循选择定则：$\Delta l = \pm 1$，$\Delta j = 0, \pm 1$。K 壳层荧光产额 $\omega$ 随原子序数增大而增大——轻元素（Be–O）的 $\omega$ 极低，Auger 电子产额占主导。

**电离截面与过压比**：电离截面在过压比 $U = E_0 / E_c \approx 2\text{–}3$ 时最大，其中 $E_0$ 为入射电子能量，$E_c$ 为临界激发能。TEM 常用 100 keV 以上高压，可激发几乎所有元素的 K 线系。

**TEM-EDS 定量——Cliff-Lorimer 模型**：当样品足够薄时，基体效应可忽略，元素浓度比简化为：

$$
\frac{C_a}{C_b} = K_{ab} \cdot \frac{I_a}{I_b}
$$

其中 $K_{ab} = \frac{A_a}{A_b} \cdot \frac{Q_b}{Q_a} \cdot \frac{\omega_b}{\omega_a} \cdot \frac{\varepsilon_b}{\varepsilon_a}$，$A$ 为原子量，$Q$ 为电离截面，$\omega$ 为荧光产额，$\varepsilon$ 为探测器效率（含窗口吸收）。$K_{ab}$ 可通过标样实验、文献值或 Zaluzec 理论模型确定，理论估算误差约 20%。

**体材料/厚样定量**：若样品不满足薄样条件，需矩阵校正。ZAF 法（原子序数 Z、吸收 A、荧光 F 校正）适合金属/氧化物，Na–U 相对误差 ~2%；XPP 法（扩展 $\phi(\rho z)$ 法）对吸收严重样品和轻元素优于 ZAF，可校正倾斜试样。

### 1.3 硬件要求

| 组件 | 要求与参数 |
|------|-----------|
| **探测器类型** | SDD（硅漂移探测器）为主流，可在高计数率下工作；Mn K$\alpha$ 能量分辨率 ~129 eV（PT6 模式）；传统 Si(Li) 需液氮或电制冷，已逐步淘汰 |
| **探测器窗口** | 超薄聚合物窗口（AP3.3, HT2.2）可透 B/C/N/O；无窗/超轻元素窗口用于超轻元素分析；传统 8 μm Be 窗口对低能 X 射线不透明 |
| **对称四探测器** | Super-X / Dual-X：四探测器对称环绕极靴布局，有效立体角 0.7–0.9 sr，低背景、高通量，适用于层析成像 |
| **几何参数** | 取出角（Take-off angle）受 TEM 极靴限制；TEM 中探测器常为水平端口，需倾斜样品；工作距离影响探测效率 |

### 1.4 操作要点

1. **采集模式选择**：Optimized（推荐，平衡分辨率与计数率）、High throughput（高计数率，定量不推荐）、High resolution（最佳能量分辨率，死时间大）。
2. **死时间控制**：死时间 = 输入计数率 – 输出计数率；高计数率下易产生和峰（Sum peaks），确认方法为降低死时间重新采集。
3. **谱图假象识别**：
   - **逃逸峰**：Si 探测器被高能 X 射线激发产生 Si K$\alpha$（1.74 keV），逃逸后形成 $E_{\text{escape}} = E_A - 1.74$ keV 的假象峰；
   - **和峰**：两个光子同时进入探测器，被记录为能量叠加的单一脉冲；
   - **重峰**：低能区（<1 keV）O K、Cr L、Fe L 等严重重叠，需高斯峰拟合分离。
4. **样品要求**：分析面平且垂直入射电子束；不导电试样镀 ~20 nm 碳膜；避免支撑网（如碳镀铜）干扰。
5. **TEM 特殊考虑**：薄区韧致辐射呈各向异性，常规体材料公式失效；低束流下需优化探测器定位；吸收校正需考虑样品杆倾转对探头遮挡的阴影变化。

### 1.5 典型应用与案例

- **半导体器件分析**：~70% 工作需要 EDS，主要用于元素组成与缺陷分析、残余元素筛查、关键尺寸量测（来源：G2-文件三 P.23）。
- **Mapping 与线扫**：HyperMap 逐像素存储全谱，支持离线提取线扫、对象谱、相分析；ColorScan 自动用 X 射线信息给图像着色，快速识别不均匀区域（来源：G2-文件一 P.14–15）。
- **层析成像（EDS Tomography）**：全自动无人值守 S/TEM 和 EDS 层析成像，利用 Super-X 高立体角优势（来源：G2-文件三 P.27）。
- **Time-Resolved EDS**：每张 STEM 图像和 EDS 谱图分别记录于单个文件，可通过修改帧数提高数据质量（来源：G2-文件三 P.21）。

### 1.6 误差与注意事项

| 参数 | 数值 |
|------|------|
| 痕量检测限 | ~0.1–0.5 wt%（10⁻¹⁴ g） |
| 无标样定量误差 | 主元素（Z>11, >20 wt%）相对误差 ≤5% |
| 有标样定量误差 | 相对误差 2–3% |
| 国家标准 | GB/T 17359-2012 / ISO 22309:2006（适用于质量分数 >1% 元素） |
| 活时间建议 | 总积分计数约 250,000（相对统计误差 ~0.2%，$\sigma = \sqrt{N}$） |

---

## 二、EELS 电子能量损失谱（Electron Energy Loss Spectroscopy）

### 2.1 概述

EELS 通过分析透过样品后电子的能量损失 $\Delta E$，获取元素组成、化学态、介电性质及厚度信息。EELS 收集效率高达 80–90%（前向散射），对轻元素（N、O、Si）的信噪比显著优于 EDS。谱结构可分为零损峰（ZLP）、低损区（Plasmon，0–50 eV）和芯损区（Core-loss，>50 eV），分别对应厚度/带结构、价电子密度/介电函数、元素种类/化学态/近邻结构等信息。

### 2.2 原理

**谱结构分区**：

| 能量区间 | 物理信息 | 典型应用 |
|---------|---------|---------|
| 零损峰 ZLP（~0 eV） | 弹性散射，强度/能量参考 | 厚度测量、能量漂移校正、束流监测 |
| 低损区（0–50 eV） | 等离子体激发、价电子集体振荡 | 价电子密度、介电函数、带隙、带间跃迁 |
| 芯损边（>50 eV） | 内壳层电离 | 元素种类、定量成分 |
| ELNES（边前~50 eV） | 未占据态密度、成键/反键轨道 | 化学态指纹、氧化价态 |
| EXELFS（边后振荡） | 出射电子波与近邻原子背散射干涉 | 近邻原子径向分布函数（RDF） |

**厚度测量**：

$$
\frac{t}{\lambda} = -\ln\left(\frac{I_0}{I_t}\right)
$$

其中 $I_0$ 为零损峰强度，$I_t$ 为全谱总强度，$\lambda$ 为非弹性散射平均自由程（MFP）。推荐厚度范围：0.5–15 mfp（芯损边 >1 keV 时取 0.5–2.0 mfp）。

**MFP 计算（Malis 公式）**：

$$
\lambda = 106F \cdot \frac{E_0 / E_m}{\ln(2\beta E_0 / E_m)} \quad (\lambda\ \text{nm},\ \beta\ \text{mrad},\ E\ \text{keV})
$$

其中 $F = 1 + \frac{E_0/1022}{\left(1 + E_0/511\right)^2} \approx 1.04$ @ 200 keV，$\beta$ 为收集半角，$E_m$ 为平均能量损失。

**芯损定量**：

$$
\frac{N_A}{N_B} = \frac{I_A(\beta, \Delta)}{I_B(\beta, \Delta)} \cdot \frac{\sigma_B(\beta, \Delta)}{\sigma_A(\beta, \Delta)}
$$

其中 $I$ 为边后信号积分强度，$\sigma$ 为部分电离截面，$\beta$ 为收集角，$\Delta$ 为信号积分窗宽。

**多重散射校正**：Poisson 分布描述经历 $n$ 次非弹性散射的概率：

$$
P_n = \frac{(t/\lambda)^n \cdot \exp(-t/\lambda)}{n!}
$$

当 $t/\lambda > 1$ 时，多重散射导致芯损边形状改变、强度重分布、信背比降低，定量明显偏离真值。

**背景扣除**：幂律模型 $J(E) = A \cdot E^{-r}$（$r$ 通常 2–5），背景窗规则：$E_{be}/E_{bs} < 1.5$，窗宽为边能量的 10–30%，且应大于信号窗。

### 2.3 硬件要求

| 组件 | 要求与参数 |
|------|-----------|
| **Post-column 谱仪** | 电子枪 → 样品 → 磁棱镜（90°偏转）→ 能量选择狭缝 → 四极/六极透镜组 → CCD/直接电子探测器 |
| **工作模式** | Spectroscopy 模式（CCD 直接记录色散谱）；EFTEM 模式（色散面插入狭缝，形成能量过滤像） |
| **单色器（Monochromator）** | X-CFEG 或专用单色器，能量分辨率可达 0.26–0.28 eV（常规 FEG ~0.7–1.0 eV） |
| **Dual-EELS** | 静电快门 + DualEELS deflector，低损（0–500 eV，0.01 ms）与芯损（如 220–720 eV，10 ms）同步采集 |
| **像差校正** | Imaging Filter Mode 需校正 Non-isochromaticity；Spectrum mode 需优化 Spectral Energy Resolution |

### 2.4 操作要点

1. **厚度控制**：$t/\lambda < 1$ 为定量准确区；过厚样品芯损边可能被完全掩盖。
2. **信号窗选择**：氢类边（K 及部分 L）从阈值起 ~50 eV；延迟边（部分 L、M、N、O）偏移几十 eV；窗宽一般取边能量的 5–10%。
3. **ZLP 过滤**：去除色差后成像与衍射分辨率显著提升，特别适用于高分辨 CBED 分析。
4. **能量漂移校正**：Dual-EELS 同步采集低损与芯损，低损 ZLP 用于实时校正能量漂移和厚度变化。
5. **White lines 处理**：过渡金属 L$_{2,3}$ 和稀土 M$_{4,5}$ 的白线峰强度随化学态变化，定量时应谨慎纳入积分窗。

### 2.5 典型应用与案例

- **3D NAND 元素分布图**：EELS-SI 实现纳米尺度层状结构元素成像（来源：G3-EELS base P.19）。
- **Ce³⁺/Ce⁴⁺ 氧化态原子级成像**：通过 MLLS 拟合分离 Ce M 边不同价态信号（来源：G3-EELS base P.21）。
- **Si L$_{2,3}$ 化学态映射**：Si、Si₃N₄、SiO₂ 的 ELNES 指纹差异显著，可用 MLLS 拟合进行化学态谱像映射（来源：G3-EELS 101 P.21）。
- **电池材料 LiFePO₄/FePO₄ 化学相分析**：Fe²⁺ 与 Fe³⁺ 的 L₃ 线化学位移约 2 eV，EFTEM-SI 在 680–730 eV 范围以 1 eV 步进采集，总曝光 <4 min（来源：G3-EELS application P.18–19）。
- **碳化合物鉴别**：Diamond（sp³）vs Graphite（sp²）vs Benzene 的 C K-edge ELNES 差异，π* 峰对应 sp² 面内键（来源：G3-EELS advanced P.8）。

---

## 三、EFTEM 与 SI（Spectrum Imaging）、Dual-EELS

### 3.1 概述

EFTEM（Energy-Filtered TEM）在色散面上插入能量选择狭缝，仅让特定能量损失范围的电子参与成像，实现元素分布图。SI（Spectrum Imaging，谱像）在每个像素位置记录完整 EELS 谱，形成三维数据立方体（空间 × 空间 × 能量），支持后续任意能量切片提取。Dual-EELS 通过同步采集低损和芯损区，解决能量漂移校正和厚度归一化问题。

### 3.2 原理

**EFTEM 成像**：能量损失 → 成分 + 键合信息；同时能量损失也导致色差模糊（Chromatic aberration）。插入能量狭缝后，仅保留所需能量窗的电子成像，消除其他能量的色差贡献。

**SI 数据采集**：
- EFTEM-SI：逐能量步进采集二维图像序列（如 3 eV 狭缝，1 eV 步进）；
- STEM-SI：STEM 探针逐点扫描，每点采集完整 EELS 谱。

**Dual-EELS 同步采集**：
- 低损区（0–500 eV）：0.01 ms 曝光，用于 ZLP 能量参考和厚度测量；
- 芯损区（如 220–720 eV）：10 ms 曝光，用于元素定量；
- 两路信号通过静电快门快速切换，实现"单帧内"高低损同步。

### 3.3 硬件要求

| 组件 | 要求 |
|------|------|
| **能量过滤器** | 磁棱镜 → D2–D8 透镜组 → 能量选择狭缝 → CCD；Tecnai F20 + GIF Quantum ER 为典型配置 |
| **狭缝宽度** | EFTEM 元素图常用 3–10 eV；ELNES 精细结构需 1 eV 或更窄 |
| **探测器** | CCD（2k×2k）或混合像素探测器；STEM-SI 需高速谱仪读出 |
| **DualEELS 偏转器** | 静电快门 + DualEELS deflector + CCD 同步控制 |

### 3.4 操作要点

1. **Jump Ratio Mapping vs 减法 Mapping**：Jump ratio 法（边后/边前强度比）噪声低；减法法（边后 – 边前 × 系数）更直观但引入减法噪声。
2. **EFTEM 厚度测量**：利用 ZLP 过滤前后强度比测 $t/\lambda$，可生成厚度分布图。
3. **漂移校正**：长时 SI 采集中，Dual-EELS 的低损 ZLP 位置用于实时追踪和校正能量漂移。
4. **曝光优化**：原子分辨 SI 典型参数：416×104 像素，5 ms/pixel，总曝光 244 s，束流 <200 pA，28 mrad 会聚角，90 mrad 收集角（来源：G3-EELS application P.3–4）。

### 3.5 典型应用

- **商用半导体器件**：EELS-SI + EDS-SI 同时采集，O K 与 Si K 清晰可辨（来源：G3-EELS application P.2）。
- **晶体管 ONO 层（oxide-nitride-oxide）EFTEM 元素图**：纳米尺度层状结构成分分布（来源：G3-EELS 102 P.4）。
- **SrTiO₃/LaFeOₓ/LaCuOₓ 异质结原子分辨元素图**：5 元素（Ti, Sr, O, Cu, La, Fe）EELS 原子列成像（来源：G3-EELS application P.3–4）。

---

## 四、带隙测量：小偏轴角 Nano-beam STEM-TEELS + K-K 分析

### 4.1 概述

利用单色化 STEM-EELS 的低损区信号，通过 Kramers-Kronig（K-K）分析从能量损失函数提取介电函数，进而测定半导体和绝缘体的带隙能量。该方法可在纳米尺度上实现局域带隙测量，对半导体器件（如 SiO₂/Si₃N₄/SiON 栅介质层）至关重要。

### 4.2 原理

**K-K 分析流程**：

1. **低损谱采集**：获取包含 ZLP 和 Plasmon 的完整低损谱；
2. **Fourier-log 退卷积**：去除多重散射效应；
3. **归一化**：利用已知介电常数或厚度信息归一化能量损失函数；
4. **K-K 变换**：从能量损失函数 $\text{Im}[-1/\varepsilon(E)]$ 提取介电函数 $\varepsilon_1, \varepsilon_2$；
5. **带隙提取**：从 $\varepsilon_2(E)$ 的阈值确定带隙能量。

K-K 关系：

$$
\text{Im}\left[\frac{1}{\varepsilon(E)}\right] = k \cdot S(E)
$$

其中 $k$ 为归一化常数，与介电常数和厚度相关。

**小偏轴角采集策略**：采用小偏轴角（off-axis）nano-beam STEM-TEELS 可减少带间跃迁的动量转移展宽，提高带边分辨率。

### 4.3 硬件要求

- **单色器**：X-CFEG 或专用单色器，能量分辨率 <0.3 eV（常规 FEG ~0.7–1.0 eV）；
- **单色器应用空间**：Core Loss（1 eV）元素成像 / Core Loss（0.1 eV）氧化态成像 / Low Loss（<0.025 eV）声子成像；
- **STEM 模式**：nano-beam 会聚，小偏轴角采集；
- **低温样品台**：减少热展宽对带边分辨的影响。

### 4.4 操作要点

1. **样品厚度**：带隙测量对厚度敏感，SiO₂ 带隙随厚度 45–167 nm 略有降低；
2. **归一化难点**：介电常数未知样品难以精确归一化，需结合其他测量（如椭偏仪）标定；
3. **能量零点校准**：ZLP 中心定位精度直接影响带边位置判定；
4. **辐射损伤**：绝缘体在电子束下易产生缺陷态，需低剂量采集策略。

### 4.5 典型应用与数据

| 材料 | 带隙能量 | 备注 |
|------|---------|------|
| SiO₂ | ~8.5–8.9 eV | 随厚度 45–167 nm 略有降低（来源：G3-EELS 102 P.8） |
| Si₃N₄ | ~5.0–5.3 eV | 常用栅介质/钝化层 |
| SiON | ~4.5–7.5 eV | 组分依赖，介于 SiO₂ 与 Si₃N₄ 之间 |

- **Co₃O₄ 中 Co²⁺ 肩峰**：仅在单色化 EELS（0.26 eV）下可见，常规 1.0 eV 分辨率下无法分辨（来源：G3-EELS 102 P.9）。
- **Li₄Ti₅O₁₂ 中 Ti L$_{2,3}$ 4 峰分裂**：0.28 eV 能量分辨率下清晰可辨（来源：G3-EELS 102 P.9）。

---

## 五、EDS vs EELS 对比表

| 对比维度 | EDS | EELS |
|---------|-----|------|
| **信号来源** | 特征 X 射线（内壳层电离 → 外层跃迁） | 非弹性散射电子（单电子激发/电离 + 集体激发） |
| **能量分辨率** | ~129 eV（Mn K$\alpha$, SDD） | 0.26–1.0 eV（单色器可达 <0.3 eV） |
| **轻元素灵敏度** | 差（Be–O 荧光产额低，窗口吸收强） | 优（N: SNR 11.6 vs EDS 2.6；O: 16.6 vs 2.3） |
| **重元素灵敏度** | 优（Ta, W 等） | 中等（芯损边能量高，计数率低） |
| **定量精度** | 无标样 ≤5%（Z>11），有标样 2–3% | 取决于厚度（$t/\lambda < 1$ 时较准），需背景扣除和截面校正 |
| **化学态信息** | 无（仅元素种类） | 有（ELNES 指纹、氧化价态、键合态） |
| **厚度/介电信息** | 无 | 有（$t/\lambda$、Plasmon、介电函数、带隙） |
| **信号收集效率** | ~10%（4π 发散，立体角受限） | >90%（前向散射，大收集角） |
| **空间分辨率** | ~1 μm³（块体）/ 纳米级（TEM 薄区） | 原子级（STEM-EELS 可达原子列分辨） |
| **探测限** | ~0.1–0.5 wt%（10⁻¹⁴ g） | ~0.1 at%（取决于边强度和厚度） |
| **谱图假象** | 逃逸峰、和峰、重峰 | 多重散射、ZLP 拖尾、能量漂移 |
| **硬件要求** | SDD 探测器、对称四探测器布局 | 磁棱镜谱仪、单色器（高分辨）、Dual-EELS |
| **典型应用** | 元素定性/定量、Mapping、线扫、层析 | 元素+化学态、介电函数、带隙、厚度、近邻结构 |

> 来源：G2-文件三 P.2（EDS vs EELS 对比定位）；G3-EELS application P.1（SNR 数据）。

---

## 六、电子全息（Electron Holography）

### 6.1 概述

电子全息术通过记录物波与参考波的干涉图样，同时获取振幅和相位信息，克服常规 TEM 只能记录强度（$I = A^2$）而丢失相位的根本限制。可分为同轴全息（Inline）和离轴全息（Off-axis）两类，后者利用双棱镜（Biprism）将参考波与物波分开一定角度，无孪生像问题，重建数学更简单。应用领域涵盖半导体掺杂剖面、压电场、磁场成像、应变场映射及生物样品相位对比成像。

### 6.2 原理

**物波函数**：$\Psi(x,y) = A(x,y) \cdot e^{i\Delta\varphi(x,y)}$

**投影静电势**：

$$
V_{\text{proj}}(x,y) = \frac{\Delta\varphi(x,y)}{\sigma \cdot t(x,y)}
$$

其中 $\sigma$ 为相互作用常数，$t$ 为样品厚度。

**离轴全息强度记录**：

$$
I_H(x,y) = |R(x,y) + O(x,y)|^2 = RR^* + OO^* + OR^* + O^*R
$$

其中 $R$ 为参考波，$O$ 为物波。通过傅里叶变换提取边带（Sideband），再逆变换重建相位和振幅。

**TIE（Transport of Intensity Equation）**：非干涉测量方法，利用不同离焦面的强度变化重建相位：

$$
I(r, \Delta f) = \left|\text{FT}^{-1}\left\{\Psi_0(\bar{q}) \exp\left[-i\chi(\bar{q})\right]\right\} \otimes \text{FT}^{-1}\left[E_s(\Delta f, \alpha, \bar{q})\right]\right|^2
$$

其中 $\chi(q) = \pi\lambda\Delta f q^2 + 0.5\pi\lambda^3 C_s q^4$，$E_s(\Delta f, \alpha, q) = \exp\left[-(\pi\alpha\Delta f q)^2\right]$。

**TIE + FRWR 组合**：相比纯 TIE 或纯 FRWR（200 次迭代），组合方法在 0–20 μm 离焦范围内相位精度稳定在 ~0.01 rad。

### 6.3 硬件要求

| 组件 | 要求与参数 |
|------|-----------|
| **电子源** | CFEG（冷场发射枪）为理想源，相干长度最长；X-FEG、S-FEG 依次递减 |
| **双棱镜（Biprism）** | 薄金属丝或石英纤维（<1 μm），安装在专用 biprism holder 中；电压 $U_F$ 控制偏转角度 |
| **双棱镜系统** | 单棱镜：同时控制条纹间距和干涉宽度；双棱镜：可独立控制 fringe spacing 和 FOV，消除边界 Fresnel 条纹 |
| **Lorentz 透镜** | 正常物镜全息视场：20–75 nm；Lorentz-Holography 视场：0.4–1.5 mm；适用于无场（field-free）磁场研究 |
| **探测器** | Gatan UltraScan 1000XP（CCD）；Gatan K2 Summit（DDC，直接电子探测，量子效率更高） |
| **样品台** | 压电增强 CompuStage（高精度定位）；漂移校正：DCFI、AutoHotkey + DM script |
| **软件** | HoloWork 5/6（Gauss-line filter / Fresnel filter 去除 Fresnel 条纹；相位展开；等相位线绘制） |

### 6.4 操作要点

1. **双棱镜电压优化**：增加 $U_F$ → 增加干涉宽度 $w_{\text{hol}}$，但降低条纹对比度（受限于空间相干度）；减小条纹距离 $s_{\text{hol}}$ → 提高横向分辨率，但需更高放大率正确采样。
2. **离轴 vs 同轴**：离轴放大率需为同轴的 2 倍；离轴视场面积比同轴小 4 倍。
3. **漂移校正**：长时采集需多帧叠加；DCFI（Drift Corrected Frame Integration）或 piezo CompuStage 自动化采集。
4. **噪声处理**：校正全息图 = 物全息图 – 空全息图（噪声放大 $\sqrt{2}$）。
5. **样品制备**：要求极薄、相干照明，且需要参考波通过真空区域；避免三维厚特征。

### 6.5 典型应用与案例

| 应用领域 | 典型案例 | 性能指标 |
|---------|---------|---------|
| **掺杂分析** | p-n 结电势成像；低掺杂硅（磷注入 Si）掺杂深度剖面 | 横向分辨率数纳米；与 SIMS/SCM/SSRM 互补 |
| **压电场** | InGaN 量子阱 / GaN LED 结构中的压电势 | 实验与模拟直接对比 |
| **应变场映射** | 暗场电子全息（Dark-field electron holography） | 空间分辨率 1–10 nm，灵敏度 ±0.06% |
| **磁场成像** | 斯格明子（Magnetic Skyrmions）相位重建；MRAM 器件 | 单个晶面磁场观测（Tanigaki 2024 Nature） |
| **生物样品** | 未染色噬菌体 T4 低温离轴全息；精胺-DNA 中性化电势变化 | 相位对比优于常规 BF-TEM |
| **分辨率增强** | 超越信息极限的分辨率增强 | ~1 Å（Titan Themis 300，Lindner et al. 2024） |

### 6.6 电子全息 vs 电子断层对比

| 对比维度 | 电子全息（Holography） | 电子断层（Tomography） |
|---------|----------------------|----------------------|
| **测量目标** | 相位/电势/磁场/应变 | 三维形貌/元素分布 |
| **信息维度** | 2D 投影（相位 + 振幅） | 3D 重构（多投影） |
| **核心硬件** | 双棱镜、CFEG、Lorentz 透镜 | 倾转样品杆、CCD、Tracking 系统 |
| **空间分辨率** | ~1 Å（分辨率增强模式） | ~1 nm（取决于投影数量和 missing wedge） |
| **视场** | 20–75 nm（正常）/ 0.4–1.5 mm（Lorentz） | 由放大率和 CCD 尺寸决定 |
| **样品要求** | 极薄、相干照明、需真空参考区 | 避免厚三维特征、需倾转全范围 |
| **数据量** | 单幅/少量全息图 | 数十至数百幅投影图像 |
| **后处理** | TIE / FRWR / 傅里叶重建 | SIRT / WBP / ART 重构 |

> 来源：G6-文件三（Electron Holography 101-Shunyu）。

---

## 七、电子断层（Electron Tomography）

### 7.1 概述

电子断层通过采集样品在不同倾转角下的系列投影图像（Tilt Series），利用三维重构算法（如 SIRT、WBP）重建样品内部三维结构。STEM Tomography 以 STEM 探针逐点扫描成像，对重元素/ Z 衬度敏感；TEM Tomography 以平行束成像，对相位/轻元素敏感。倾转范围通常 ±70°，仍留有 ~20° 的 Missing Wedge，是限制各向同性分辨率的主要因素。

### 7.2 原理

**倾转系列采集**：沿单轴倾转样品，线性步进采集多幅图像。常用方案：从 0° 开始，1° 步长，±70° 范围。

**Missing Wedge**：180° 全范围倾转为理想情况，实际受样品杆几何限制仅能达 ±70°（140°），剩余 40° 的 Missing Wedge 导致重构分辨率在特定方向上降低，重元素纳米颗粒可能出现"拉伸"伪影。

**Cross-correlation 对齐**：所有 shift 测量依赖互相关算法；MCF（Multi-Correlation Function）选项在图像有重复结构时特别有用。

**Dynamic STEM Focus**：在倾转过程中动态调整聚焦，补偿倾转引入的 defocus 变化。

### 7.3 硬件要求

| 组件 | 要求与参数 |
|------|-----------|
| **倾转样品杆** | 倾转范围 ±70°；需定期做 holder calibration（–70° 到 +70°，5° 步长，倾转弛豫时间 1–3 s） |
| **相机/探测器** | CCD 中心 1k×1k（binning 1）或 512×512（宽角）；平均计数 ≥2000 counts/pixel；GIF CCD 需移除能量狭缝 |
| **STEM 模式** | 相机长度 80–100 mm；束斑对中放大倍数 550kx；最终 pixel size 需检查调整 |
| **TEM 模式** | 标样：cross-grating（2160 lines/mm）；碳膜 + 15 nm 金颗粒（用于 holder calibration） |

### 7.4 操作要点与校准流程

**基础校准（断层扫描前必做，共 5 项）**：

1. **放大率校准（Magnification Calibration）**：自动选择正确放大率，通过 cross-grating（2160 lines/mm）标定；
2. **图像偏移校准（Image Shift Calibration）**：使用 MCF 选项，从最低放大率逐级做到最高放大率；必须在 magnification calibration 的放大率处也做一遍；
3. **样品台偏移校准（Stage Shift Calibration）**：选择 pixel size >1–2 nm（视场 >1–2 μm）的放大率，使用 MCF；
4. **束倾斜校准（Beam Tilt Calibration）**：pixel size <0.5 nm，仔细校正像散；束倾斜振幅推荐 4–5 mrad；
5. **聚焦校准（Focus Calibration）**：pixel size <0.5 nm，避免三维特征，仔细校正像散；验证步骤测得的 defocus 与 3 μm 的差异应 <100–150 nm。

**自动功能验证**：
- Auto eucentric height：可重复到 100–200 nm；
- Auto focus：可重复到 100–200 nm（高放大率下）。

**断层专用校准**：
- **Optimized Position Calibration**：pixel size ~0.5 nm；结果应在 1–2 μm 内，重复性 200–500 nm；可通过从 –15° 到 +15°、5° 步长的 holder calibration 交叉验证（z-calibration 曲线在小倾角处斜率应为零）；
- **倾转范围检查**：可倾转至 ±70°；若视野被遮挡需换区域；
- **Holder Calibration**：生成 X/Y ImageShift 和 Defocus 随 TiltAngle 变化的校准曲线。

**STEM Tomography 操作流程**：
1. 加载 FEG 寄存器 → 衍射模式 → Eucentric Focus → 束斑对中（550kx）；
2. 检查 beam pp x,y → 搜索 ROI → z 轴聚焦 → 调整放大倍数与相机长度（80–100 mm）；
3. 选择 STEM Tomo component → 检查 optimized position & holder calibration；
4. Adjust Filtering → 倾转 2° → 调整滤波器使 cross-correlation 显示尖锐唯一峰值；
5. Eucentric height 自动/手动调整；
6. Focus 自动调整（coarse/fine search cycle 30.55）；
7. Acquire tilt series：线性倾转方案，1° 步长，从 0° 开始，启用 dynamic STEM Focus。

### 7.5 典型应用

- **纳米颗粒三维形貌**：贵金属催化剂、量子点的空间分布与连通性分析；
- **多孔材料孔道结构**：沸石、MOF 的三维孔道网络重构；
- **电池材料三维界面**：正极/电解质界面的三维形貌演化；
- **生物样品三维超微结构**：结合 cryo-ET 实现细胞原位 3D 结构解析；
- **原子分辨电子断层（AET）**：通过 Ptychography + 多角度采集，实现原子级 3D 坐标重建（pm 级精度）。

> 来源：G6-文件一（STEM tomography note）、文件二（TEM Tomography Calibrations Guide）。

---

## 八、前沿技术

### 8.1 Ptychography 叠层成像

Ptychography 通过扫描重叠的相干衍射图样，利用迭代相位恢复算法同时重建样品投影势和探针波函数，可突破传统透镜像差限制。2021 年 Chen 等人在 *Science* 上发表里程碑工作，证明电子 Ptychography 的分辨率极限由原子热振动（~20 pm）而非仪器像差决定，达到亚埃分辨率（<20 pm 仪器模糊）。2024 年 Nguyen 等人进一步在未校正电镜中实现亚 0.5 Å 分辨率。

近年进展包括：低剂量冷冻电子 Ptychography 实现蛋白质亚纳米分辨率（Küçükoğlu 2024）；多切片（multislice）Ptychography 实现 3D 原子定位；与 4D-STEM 深度融合形成统一框架。当前瓶颈在于计算资源需求巨大（重建时间小时到天数）、探针位置漂移敏感，以及厚样品多重散射的精确建模仍具挑战。典型应用包括轻/重元素同时成像、单个掺杂原子 3D 定位、氧空位可视化及厚样品（>60 nm）原子分辨成像。

> 来源：R3（Chen 2021 Science, 707 引；Nguyen 2024 Science, 97 引；Miao 2025 Nature, 152 引）。

### 8.2 原位/环境 TEM（In-situ / Environmental TEM）

原位 TEM 在电镜内构建可控外部场（液相、气相、电化学、加热、力学），实时观察材料在实际工作条件下的结构演变。电池与电化学原位是最大应用分支，Sun 2024 年综述（158 引）系统总结了充放电过程中的结构演变；Cheng 2025 年 *Chem Rev*（127 引）进一步拓展了电池材料的全面原位表征。液相原位利用液体池（Liquid Cell）技术，Yang 2023 年 *Nat Protoc*（141 引）提供了标准化制备方案。气相/催化原位通过 ETEM 或窗口式气体池研究催化剂在工作条件下的真实状态，Chao 2023 年 *Chem Rev*（144 引）和 Hwang 2020 年（177 引）是该领域核心综述。

当前瓶颈包括：电子束诱导效应（辐解、加热）干扰真实反应过程；液体/气体池窗口膜引入额外散射降低分辨率；以及从"看见"到"定量"的跨越困难。近年趋势是向近常压条件（NAP-TEM）和工业相关反应条件延伸。

> 来源：R3（Sun 2024 Adv Energy Mater; Cheng 2025 Chem Rev; Chao 2023 Chem Rev; Yang 2023 Nat Protoc）。

### 8.3 Cryo-EM 与 Cryo-ET

冷冻电镜通过快速冷冻（vitrification）将生物大分子固定在天然状态，单颗粒分析（SPA）实现近原子分辨率（~1.5–3.5 Å），已彻底革新结构生物学。Turk & Baumeister 2020 年综述（462 引）奠定了 Cryo-ET 的方法学基础；Nogales & Mahamid 2024 年 *Nature*（277 引）综述了冷冻电镜连接结构生物学与细胞生物学的最新进展。Berger 2023 年 *Nat Methods*（161 引）展示了 FIB 减薄 lamella 在 Cryo-ET 中的变革性作用。

AI 深度整合是当前最大趋势：CryoDRGN-AI（Levy 2025）通过神经从头重建处理异质数据集；端到端 AI 结构解析（Wang 2025）实现高精度超快速自动化；深度学习颗粒挑选（Dhakal 2025）提升效率和准确性；时间分辨冷冻电镜结合 AI 分析动力学（Mao 2025）。瓶颈在于细胞样品 FIB 减薄损伤和伪影、原位动态过程时间分辨率不足，以及大分子复合体的异质性解析。

> 来源：R3（Turk 2020 FEBS; Nogales 2024 Nature; Berger 2023 Nat Methods; Levy 2025 Nat Methods）。

### 8.4 AI 与自主实验

AI/ML 正从自动图像分析（颗粒检测、缺陷识别）向自主实验（Autonomous Microscopy）演进，重塑 TEM 工作流程。Kalinin 2023 年 *npj Comp Mater*（146 引）系统阐述了 STEM 中的机器学习自动化实验；Botifoll 2022 年 *Nanoscale Horizons*（178 引）综述了电子显微学中的机器学习纳米表征。核心能力包括：实时图像质量评估和参数自动优化、ML 控制 STEM 在 2D 材料中精确制造缺陷结构（Wu 2026）、自主实验发现纳米等离子体系统中的新物理（Roccapriore 2022），以及 Human-in-the-loop 人机协作工作流（Kalinin 2024）。

当前瓶颈在于标注训练数据稀缺、跨仪器泛化困难、不同电镜厂商数据格式差异大，以及模型的物理可解释性和可靠性验证。物理启发的深度学习（Physics-aware neural networks）是重要发展方向，已在原子分辨电子断层（Zhang 2026）中实现低剂量下的鲁棒重构。

> 来源：R3（Kalinin 2023 npj Comp Mater; Botifoll 2022 Nanoscale Horizons; Wu 2026 npj Comp Mater; Zhang 2026 npj Comp Mater）。

### 8.5 单色器 EELS 与振动谱（Vibrational EELS）

利用单色器将电子束能量展宽降至 meV 级，EELS 可探测声子（phonon）和分子振动，实现纳米尺度的振动光谱学。Lagos 2022 年综述（85 引）系统总结了超高能量分辨率 EELS 在声子、红外等离子体和强耦合模式中的进展；Yan 2022 年 *Trends Chem*（23 引）探讨了单色化电子显微学探测分子振动的前景。Hachtel 2021 年（12 引）展示了同位素分辨振动 EELS 的能力。

近年进展包括：磁子-声子耦合探测（Reifsnyder 2025）、变温 STEM-EELS 研究声子色散（Kikkawa 2026）、低维材料（石墨烯、h-BN）的局域声子模式成像。当前瓶颈在于能量分辨率（~meV）与空间分辨率（~nm）难以同时优化；振动信号极弱，需要高剂量，样品易损伤；以及理论解释复杂（aloof excitation vs impact scattering）。单色器的核心应用空间包括：Core Loss（1 eV）元素成像、Core Loss（0.1 eV）氧化态成像、Low Loss（<0.025 eV）声子成像。

> 来源：R3（Lagos 2022 Microscopy; Yan 2022 Trends Chem; Hachtel 2021 Microsc Microanal）。

---

## 九、谱学数据处理工具箱

| 技术/方法 | 适用问题 | 核心算法/公式 | 来源 |
|----------|---------|-------------|------|
| **Cliff-Lorimer 定量** | TEM-EDS 薄样元素比 | $C_a/C_b = K_{ab} \cdot I_a/I_b$ | G2-文件三 P.10 |
| **ZAF/XPP 校正** | 厚样/块体 EDS 定量 | Z（原子序数）+ A（吸收）+ F（荧光） | G2-文件二 P.86–93 |
| **$t/\lambda$ 测厚** | EELS 样品厚度 | $t/\lambda = -\ln(I_0/I_t)$ | G3-EELS base P.12 |
| **Malis MFP** | 平均自由程计算 | $\lambda = 106F(E_0/E_m)/\ln(2\beta E_0/E_m)$ | G3-EELS 101 P.6 |
| **MLLS 拟合** | 重叠边分离、化学态映射 | $F(E) = A \cdot E^{-r} + B_a S_a(E) + B_b S_b(E)$ | G3-EELS advanced P.10–12 |
| **NLLS 拟合** | 峰位/振幅映射 | 高斯峰模型非线性最小二乘 | G3-EELS advanced P.14 |
| **K-K 分析** | 介电函数、带隙提取 | $\text{Im}[1/\varepsilon(E)] = k \cdot S(E)$ | G3-EELS 102 P.6–7 |
| **背景幂律** | EELS 背底扣除 | $J(E) = A \cdot E^{-r}$（$r = 2\text{–}5$） | G3-EELS advanced P.18–19 |
| **TIE + FRWR** | 电子全息相位重建 | 强度传输方程 + 迭代相位恢复 | G6-文件三 |
| **Cross-correlation** | 断层图像对齐 | 互相关 / MCF | G6-文件一、二 |

---

## 来源标注汇总

| 引用标识 | 来源文件 | 内容描述 |
|---------|---------|---------|
| G2-文件一 | /mnt/agents/output/research/tem_digest_G2.md（Introduction to EDS analysis, Bruker 2011） | EDS 基础原理、P/B-ZAF 定量、探测器效应 |
| G2-文件二 | /mnt/agents/output/research/tem_digest_G2.md（EDS准确定量分析, 李香庭/牛津仪器） | 试样要求、ZAF/XPP/PRZ 定量方法、国家标准 |
| G2-文件三 | /mnt/agents/output/research/tem_digest_G2.md（EDS quantification 2025, Thermo Fisher） | Cliff-Lorimer 模型、Super-X 硬件、半导体应用 |
| G3-EELS base | /mnt/agents/output/research/tem_digest_G3.md（EELS base.pdf） | EELS 基础原理、谱仪结构、四大优势 |
| G3-EELS 101 | /mnt/agents/output/research/tem_digest_G3.md（EELS 101-Shunyu-September.pdf） | MFP 公式、MLLS/NLLS、定量限制 |
| G3-EELS 102 | /mnt/agents/output/research/tem_digest_G3.md（EELS 102_202410.pdf） | KK 分析、带隙测量、高分辨 EELS |
| G3-EELS advanced | /mnt/agents/output/research/tem_digest_G3.md（EELS advanced.pdf） | 谱处理、多重散射、背景建模、ELNES |
| G3-EELS application | /mnt/agents/output/research/tem_digest_G3.md（EELS application training Sep.2021.pdf） | EELS vs EDS 对比、Dual-EELS、半导体/电池案例 |
| G6-文件一 | /mnt/agents/output/research/tem_digest_G6.md（STEM tomography note） | STEM Tomography 操作流程 |
| G6-文件二 | /mnt/agents/output/research/tem_digest_G6.md（TEM Tomography Calibrations Guide） | 断层校准流程、参数标准 |
| G6-文件三 | /mnt/agents/output/research/tem_digest_G6.md（Electron Holography 101-Shunyu） | 电子全息原理、硬件、应用 |
| R3 | /mnt/agents/output/research/tem_research_R3_frontier.md | 前沿技术综述（2020–2026） |
