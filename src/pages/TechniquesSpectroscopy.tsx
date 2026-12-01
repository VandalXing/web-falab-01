import { motion } from 'framer-motion'
import SectionHeading from '@/components/techniques-spectro/SectionHeading'
import FormulaBlock from '@/components/techniques-spectro/FormulaBlock'
import DataTable from '@/components/techniques-spectro/DataTable'
import InfoBox from '@/components/techniques-spectro/InfoBox'
import SpectralRegionBar from '@/components/techniques-spectro/SpectralRegionBar'
import ComparisonBars from '@/components/techniques-spectro/ComparisonBars'
import WorkflowSteps from '@/components/techniques-spectro/WorkflowSteps'
import InterferencePattern from '@/components/techniques-spectro/InterferencePattern'
import MissingWedge from '@/components/techniques-spectro/MissingWedge'
import CalibrationChecklist from '@/components/techniques-spectro/CalibrationChecklist'
import FrontierCard from '@/components/techniques-spectro/FrontierCard'
import KeyPaperCard from '@/components/techniques-spectro/KeyPaperCard'
import TOC from '@/components/techniques-spectro/TOC'

const tocItems = [
  { id: 'spectroscopy', label: '谱学技术' },
  { id: 'eds', label: 'EDS 能谱' },
  { id: 'eels', label: 'EELS 电子能量损失谱' },
  { id: 'eftem', label: 'EFTEM 与 SI / Dual-EELS' },
  { id: 'bandgap', label: '带隙测量' },
  { id: 'eds-eels-compare', label: 'EDS vs EELS 对比' },
  { id: 'phase-3d', label: '相位与三维成像' },
  { id: 'holography', label: '电子全息' },
  { id: 'tomography', label: '电子断层' },
  { id: 'frontier', label: '前沿技术' },
  { id: 'toolbox', label: '数据处理工具箱' },
  { id: 'sources', label: '来源标注' },
]

const tagStyle = (color: string) => ({
  display: 'inline-block',
  padding: '4px 10px',
  borderRadius: '6px',
  fontSize: '0.75rem',
  fontWeight: 500,
  backgroundColor: color,
  color: '#1A1816',
} as React.CSSProperties)

function TechniqueHeader({ tag, tagColor, title }: { tag: string; tagColor: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
      className="flex items-center gap-3 mb-5 mt-14"
    >
      <span style={tagStyle(tagColor)}>{tag}</span>
      <h3
        className="font-semibold"
        style={{
          fontSize: 'clamp(1.25rem, 2vw, 1.75rem)',
          lineHeight: 1.3,
          color: '#1A1816',
          fontFamily: '"Noto Serif SC", "Source Han Serif SC", serif',
        }}
      >
        {title}
      </h3>
    </motion.div>
  )
}

function BodyText({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ fontSize: '1rem', lineHeight: 1.75, letterSpacing: '0.01em', color: '#5C5650', marginBottom: '1rem' }}>
      {children}
    </p>
  )
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-semibold mt-8 mb-3" style={{ fontSize: '1.125rem', lineHeight: 1.4, color: '#1A1816' }}>
      {children}
    </h4>
  )
}

export default function TechniquesSpectroscopy() {
  return (
    <div style={{ backgroundColor: '#FAF8F5', minHeight: '100dvh' }}>
      {/* Hero */}
      <section
        className="flex flex-col justify-center items-center text-center px-6"
        style={{ minHeight: '45vh', backgroundColor: '#F5F1EB' }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          style={{ fontSize: '0.875rem', color: '#9A9389', marginBottom: '16px' }}
        >
          首页 / 技术详解 / 谱学与三维
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          className="font-serif font-bold"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            color: '#1A1816',
            fontFamily: '"Noto Serif SC", "Source Han Serif SC", serif',
          }}
        >
          技术详解（下）
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          className="mt-3 font-serif"
          style={{
            fontSize: 'clamp(1.25rem, 2vw, 1.75rem)',
            lineHeight: 1.3,
            color: '#5C5650',
            fontFamily: '"Noto Serif SC", "Source Han Serif SC", serif',
          }}
        >
          谱学 · 相位与三维 · 前沿
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] as [number, number, number, number] }}
          className="mt-5 max-w-[720px]"
          style={{ fontSize: '1rem', lineHeight: 1.75, letterSpacing: '0.01em', color: '#5C5650' }}
        >
          聚焦 TEM 中的谱学分析、相位/三维成像以及正在重塑电镜领域的前沿技术。每节遵循"概述 → 原理 → 硬件 → 操作 → 应用 → 对比"的完整结构。
        </motion.p>
      </section>

      {/* Main Content */}
      <div className="max-w-[1200px] mx-auto px-6 flex gap-8" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
        <div className="flex-1 min-w-0">
          {/* Section 3: 谱学技术 */}
          <section id="spectroscopy">
            <SectionHeading
              label="SPECTROSCOPY"
              title="谱学技术"
              description="通过特征 X 射线与能量损失电子获取元素组成、化学态与介电信息。"
            />
          </section>

          {/* Technique 1: EDS */}
          <section id="eds">
            <TechniqueHeader tag="基础" tagColor="#E8D5C4" title="EDS 能谱（Energy-Dispersive X-ray Spectroscopy）" />
            <BodyText>
              EDS 通过检测样品受激后发射的特征 X 射线进行元素定性与定量分析，是 TEM 中最常用的化学分析手段。当高能电子束照射样品时，内壳层电子被电离，外层电子跃迁填补空位时释放特征 X 射线，其能量与元素种类一一对应。
            </BodyText>

            <SubHeading>定量原理：Cliff-Lorimer 方法</SubHeading>
            <FormulaBlock
              formula="C<sub>a</sub> / C<sub>b</sub> = K<sub>ab</sub> · I<sub>a</sub> / I<sub>b</sub>"
              caption="Cliff-Lorimer 定量公式，其中 K<sub>ab</sub> 为灵敏度因子，I 为特征峰积分强度"
            />
            <BodyText>
              该公式假设薄膜样品中 X 射线吸收与荧光效应可忽略。对于厚样品，需进行吸收校正（&lt;10% 误差）和荧光校正（&lt;1% 误差）。现代软件（如 DTSA-II）可自动执行这些校正。
            </BodyText>

            <SubHeading>硬件要求</SubHeading>
            <DataTable
              caption="EDS 分析系统硬件要求"
              headers={['组件', '要求', '说明']}
              rows={[
                ['探测器类型', 'SDD（硅漂移探测器）', '较 Si(Li) 有更高计数率与能量分辨率'],
                ['探测器窗口', '超薄聚合物窗或无窗', '允许探测 C/N/O 等轻元素'],
                ['立体角', '>0.1 sr', '决定收集效率与信噪比'],
                ['冷却系统', '热电制冷或液氮', '降低暗电流，提升分辨率'],
                ['能谱仪通道', '≥4096 道', '保证能量刻度精度 <10 eV/道'],
              ]}
            />

            <SubHeading>误差与精度参数</SubHeading>
            <DataTable
              headers={['参数', '典型值', '影响因素']}
              rows={[
                ['能量分辨率', '123–133 eV (Mn Kα)', '探测器类型、计数率、温度'],
                ['定量精度', '±1–5 at.%', '样品厚度、峰重叠、统计涨落'],
                ['空间分辨率', '纳米至亚纳米', '束斑尺寸、样品厚度、加速电压'],
                ['检测限', '~0.1 at.%', '计数时间、束流、元素种类'],
                ['死时间', '<30%', '输入计数率与输出计数率之比'],
              ]}
            />

            <InfoBox type="warning" title="常见谱学假象">
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>逃逸峰（Escape Peak）</strong>：当 Si Kα X 射线从探测器逃逸时，在母峰低能侧出现能量减 1.74 keV 的伴峰。</li>
                <li><strong>和峰（Sum Peak）</strong>：高计数率下两个光子同时到达探测器，能量叠加形成假峰。</li>
                <li><strong>峰重叠</strong>：如 S Kα (2.308 keV) 与 Mo Lα (2.293 keV)，需借助峰剥离或 WDS 确认。</li>
              </ul>
            </InfoBox>
          </section>

          {/* Technique 2: EELS */}
          <section id="eels">
            <TechniqueHeader tag="进阶" tagColor="#D4E4E0" title="EELS 电子能量损失谱（Electron Energy Loss Spectroscopy）" />
            <BodyText>
              EELS 测量透过样品的电子能量分布，提供从元素组成到化学键合、介电函数、带隙等丰富信息。与 EDS 互补，EELS 对轻元素（Li, Be, B, C, N, O）极为敏感，且可提供化学态与近邻结构信息。
            </BodyText>

            <SpectralRegionBar />

            <SubHeading>厚度测量</SubHeading>
            <FormulaBlock
              formula="t/λ = −ln(I<sub>0</sub>/I<sub>t</sub>)"
              caption="对数比法测相对厚度，I<sub>0</sub> 为 ZLP 积分强度，I<sub>t</sub> 为全谱积分强度"
            />
            <FormulaBlock
              formula="λ(nm) = 106 · F · E<sub>0</sub><sup>0.5</sup> / (E<sub>m</sub> · ln(2βE<sub>0</sub>/E<sub>m</sub>))"
              caption="Malis 等人提出的非弹性平均自由程公式，F 为相对论修正因子，β 为收集半角"
            />

            <SubHeading>芯能损定量</SubHeading>
            <FormulaBlock
              formula="N = I<sub>A</sub>(Δ,β) / (σ<sub>A</sub>(Δ,β) · I<sub>0</sub>)"
              caption="芯能损边强度与散射截面的比值给出原子面密度 N"
            />

            <SubHeading>多重散射去卷积</SubHeading>
            <FormulaBlock
              formula="I<sub>n</sub>(E) = (t/λ)<sup>n</sup> · e<sup>−t/λ</sup> / n! ⊗ I<sub>1</sub><sup>n</sup>(E)"
              caption="Poisson 统计描述多重散射过程，n 为散射次数"
            />

            <SubHeading>背景拟合</SubHeading>
            <FormulaBlock
              formula="I<sub>bg</sub>(E) = A · E<sup>−r</sup>"
              caption="幂律背景拟合，指数 r 通常在 2–5 之间"
            />

            <SubHeading>硬件要求</SubHeading>
            <DataTable
              headers={['组件', '要求', '说明']}
              rows={[
                ['能量过滤器', 'GIF（Gatan Imaging Filter）或 Ω 滤波器', '实现能量选择成像与谱采集'],
                ['能量分辨率', '<0.3 eV（常规）/ <5 meV（单色器）', '决定化学态分辨能力'],
                ['探测器', '2D CCD 或直接电子探测器', '高动态范围、低读出噪声'],
                ['收集半角', 'β ≈ α（会聚半角）', '优化信噪比与空间分辨率'],
                ['真空度', '<5×10⁻⁷ Pa', '减少气体散射背景'],
              ]}
            />
          </section>

          {/* Technique 3: EFTEM */}
          <section id="eftem">
            <TechniqueHeader tag="进阶" tagColor="#D4E4E0" title="EFTEM 与 SI / Dual-EELS" />
            <BodyText>
              EFTEM（Energy-Filtered TEM）通过能量过滤器选择特定能量窗口的电子形成图像，实现元素分布面分析。Spectrum Imaging（SI）则在每个像素点采集完整谱线，提供最高信息维度。Dual-EELS 同步采集低能损与芯能损，实现实时厚度校正。
            </BodyText>

            <SubHeading>Jump Ratio 与 Subtraction Mapping</SubHeading>
            <DataTable
              caption="两种 EFTEM 成像方法对比"
              headers={['方法', '公式', '优点', '局限']}
              rows={[
                ['Jump Ratio', 'I<sub>post</sub>/I<sub>pre</sub>', '简单快速，对厚度变化不敏感', '受多重散射影响，非线性定量'],
                ['Subtraction', 'I<sub>post</sub> − I<sub>pre</sub>·(E<sub>post</sub>/E<sub>pre</sub>)<sup>−r</sup>', '接近线性定量，可提取化学态', '对背景拟合精度要求高'],
              ]}
            />

            <InfoBox type="info" title="Dual-EELS 同步采集">
              <p>
                Dual-EELS 使用两条平行能量轴同时记录低能损区（ZLP + 等离子体）和芯能损区。低能损数据实时提供 t/λ 用于厚度校正，芯能损数据用于元素定量。采集效率提升约 2 倍，特别适用于束流敏感样品。
              </p>
            </InfoBox>
          </section>

          {/* Technique 4: Bandgap */}
          <section id="bandgap">
            <TechniqueHeader tag="专项" tagColor="#E4DCCF" title="带隙测量（Kramers-Kronig 分析）" />
            <BodyText>
              利用低能损 EELS 结合 Kramers-Kronig（K-K）变换可从实验测量的能量损失函数推导出复介电函数，进而提取半导体与绝缘体的带隙值。此方法的空间分辨率可达纳米级，远优于光学方法。
            </BodyText>

            <SubHeading>K-K 变换关系</SubHeading>
            <FormulaBlock
              formula="Im[1/ε(E)] = k · S(E)"
              caption="能量损失函数与介电函数虚部的关系，k 为归一化常数"
            />

            <WorkflowSteps
              title="K-K 分析工作流"
              steps={[
                { number: 1, title: 'Acquire', description: '采集低能损谱，覆盖 0–50 eV' },
                { number: 2, title: 'Deconvolve', description: '去除 ZLP 与多重散射影响' },
                { number: 3, title: 'Normalize', description: '用光学数据或 sum rule 归一化' },
                { number: 4, title: 'K-K Transform', description: '计算复介电函数 ε(ω)' },
                { number: 5, title: 'Extract Gap', description: '从 ε₂(E) 起始点确定带隙' },
              ]}
            />

            <SubHeading>典型材料带隙数据</SubHeading>
            <DataTable
              headers={['材料', 'EELS 测量值 (eV)', '光学参考值 (eV)', '备注']}
              rows={[
                ['SiO₂', '8.9 ± 0.2', '8.9', '热氧化层，标准样品'],
                ['Si₃N₄', '5.2 ± 0.2', '5.3', 'LPCVD 薄膜'],
                ['SiON', '5.8–7.5', '—', '组分依赖，连续可调'],
                ['h-BN', '5.9 ± 0.1', '5.97', '层数依赖，单层 ~6.1 eV'],
                ['MoS₂', '1.8–1.9', '1.8–1.9', '单层直接带隙 1.89 eV'],
              ]}
            />
          </section>

          {/* Technique 5: EDS vs EELS */}
          <section id="eds-eels-compare">
            <TechniqueHeader tag="综合" tagColor="#D8D0C8" title="EDS vs EELS 全面对比" />
            <BodyText>
              EDS 与 EELS 是 TEM 中两种互补的谱学技术。EDS 以操作简便、对重元素灵敏著称；EELS 则在轻元素分析、化学态分辨、空间分辨率方面具有优势。实际工作中常将两者结合使用。
            </BodyText>

            <DataTable
              caption="EDS 与 EELS 技术对比"
              headers={['对比项', 'EDS', 'EELS']}
              rows={[
                ['信号来源', '特征 X 射线', '非弹性散射电子'],
                ['能量分辨率', '~130 eV', '~0.3 eV（常规）/ ~5 meV（单色器）'],
                ['轻元素灵敏度', '低（窗口吸收）', '极高（Li  onwards）'],
                ['收集效率', '~0.3%（立体角限制）', '~50%（轴上收集）'],
                ['空间分辨率', '~1 nm（薄样品）', '~0.5 nm（EELS-SI）'],
                ['检测限', '~0.1 at.%', '~0.01 at.%'],
                ['化学态信息', '无', '丰富（ELNES, EXELFS）'],
                ['厚度信息', '无', '可测（t/λ）'],
                ['样品损伤', '较低', '较高（低能损区）'],
                ['定量难度', '中等（需吸收校正）', '较高（需背景拟合）'],
                ['谱采集速度', '快（秒级）', '中等（分钟级 SI）'],
                ['典型应用', '快速元素定性与分布', '化学键合、带隙、介电函数'],
              ]}
            />

            <ComparisonBars />
          </section>

          {/* Section 4: Phase & 3D */}
          <section id="phase-3d" style={{ marginTop: '96px' }}>
            <div style={{ backgroundColor: '#F5F1EB', margin: '0 -24px', padding: '64px 24px' }}>
              <div className="max-w-[1200px] mx-auto">
                <SectionHeading
                  label="PHASE & 3D"
                  title="相位与三维成像"
                  description="超越传统振幅成像，获取相位信息与三维结构。"
                />
              </div>
            </div>
          </section>

          <section id="holography">
            <TechniqueHeader tag="进阶" tagColor="#D4E4E0" title="电子全息（Electron Holography）" />
            <BodyText>
              电子全息利用离轴干涉记录电子波的相位信息，重建样品引起的相位移动，从而直接测量投影静电势。这是唯一能实现纳米级电场/磁场定量成像的 TEM 技术。
            </BodyText>

            <SubHeading>波函数描述</SubHeading>
            <FormulaBlock
              formula="Ψ(x,y) = A(x,y) · e<sup>iΔφ(x,y)</sup>"
              caption="透过样品的电子波，相位移动 Δφ 与投影静电势成正比"
            />
            <FormulaBlock
              formula="Δφ(x,y) = C<sub>E</sub> · V<sub>proj</sub>(x,y) · t(x,y)"
              caption="相位移动与投影电势的关系，C<sub>E</sub> 为能量相关常数"
            />
            <FormulaBlock
              formula="I<sub>holo</sub> = |Ψ<sub>ref</sub> + Ψ<sub>obj</sub>|<sup>2</sup> = A<sub>ref</sub><sup>2</sup> + A<sub>obj</sub><sup>2</sup> + 2A<sub>ref</sub>A<sub>obj</sub>cos(2πq<sub>c</sub>x + Δφ)"
              caption="离轴全息图强度分布，q<sub>c</sub> 为载波频率"
            />

            <SubHeading>TIE（Transport of Intensity Equation）</SubHeading>
            <FormulaBlock
              formula="−k · ∂I/∂z = ∇<sub>⊥</sub>·[I·∇<sub>⊥</sub>φ]"
              caption="强度传输方程，从焦系列图像直接求解相位"
            />

            <InterferencePattern />

            <SubHeading>硬件要求</SubHeading>
            <DataTable
              headers={['组件', '要求', '说明']}
              rows={[
                ['电子双棱镜', 'Möllenstedt 型，丝径 <1 μm', '产生参考波与物波的离轴干涉'],
                ['相干电子源', '场发射枪（FEG）', '保证横向相干长度 >干涉区域'],
                ['稳定环境', '温度漂移 <0.1 K/h', '避免相位漂移导致条纹移动'],
                ['高分辨率相机', '>4k×4k，动态范围 >14 bit', '记录高对比度全息图'],
                ['消磁设备', '主动消磁线圈', '将环境磁场降至 <1 nT'],
                ['样品杆', '低漂移双倾杆', '减少机械振动引入的相位噪声'],
                ['重建软件', 'HoloWorks / Digiholo', '傅里叶变换法或波前重构法'],
              ]}
            />

            <SubHeading>应用案例</SubHeading>
            <DataTable
              headers={['应用领域', '测量对象', '典型精度', '样品要求']}
              rows={[
                ['半导体器件', 'p-n 结电势分布', '0.1 V', '薄样品 (<200 nm)'],
                ['压电材料', '极化矢量方向', '畴壁分辨 ~5 nm', '无导电镀层'],
                ['应变工程', '晶格位移场', '0.1% 应变', '单晶薄膜'],
                ['磁性材料', '磁通线分布', '0.01 T·nm', '均匀厚度'],
                ['生物样品', '未染色结构相位', '~1 nm 分辨率', '液相或 cryo'],
                ['分辨率基准', '信息极限测试', '相干长度/2', '无样品'],
              ]}
            />

            <DataTable
              caption="电子全息与电子断层对比"
              headers={['特性', '电子全息', '电子断层']}
              rows={[
                ['信息类型', '相位/电势/磁场', '振幅/密度三维分布'],
                ['维度', '二维投影（相位）', '完整三维重构'],
                ['分辨率', '~1 nm（相位）', '~1 nm（体素）'],
                ['样品限制', '薄样品、低噪声', '耐辐照、可倾转'],
                ['定量能力', '直接定量（电势/V）', '需标样归一化'],
                ['数据处理', '傅里叶重建', '迭代算法（SIRT/ART）'],
                ['典型耗时', '分钟级', '小时级（含采集）'],
                ['特殊设备', '电子双棱镜', '高倾转杆'],
              ]}
            />
          </section>

          <section id="tomography">
            <TechniqueHeader tag="进阶" tagColor="#D4E4E0" title="电子断层（Electron Tomography）" />
            <BodyText>
              电子断层通过采集一系列不同倾斜角度的二维投影图像，利用数学算法重构样品的三维内部结构。结合 STEM-HAADF 或 EFTEM，可实现纳米级分辨率的元素分辨三维成像。
            </BodyText>

            <SubHeading>重建算法</SubHeading>
            <BodyText>
              常用算法包括滤波反投影（FBP）、同步迭代重建技术（SIRT）和压缩感知重建。SIRT 在噪声抑制与收敛稳定性方面优于 FBP，是大多数软件（如 Astra Toolbox, TomoPy）的默认选择。
            </BodyText>

            <MissingWedge />

            <SubHeading>硬件要求</SubHeading>
            <DataTable
              headers={['组件', '要求', '说明']}
              rows={[
                ['倾转杆', '双倾 ±70° 或原位杆', '更大倾转范围减少缺失楔'],
                ['追踪系统', '自动对中与聚焦', '保证目标区域始终位于视野'],
                ['低漂移', '<1 nm/min', '确保长序列采集一致性'],
                ['探测器', '高速相机或 DED', '减少采集总剂量与漂移'],
                ['软件', 'IMOD / Astra / TomoPy', '对准、重建、可视化全流程'],
              ]}
            />

            <CalibrationChecklist />

            <SubHeading>STEM Tomography 工作流</SubHeading>
            <DataTable
              headers={['步骤', '操作内容', '关键参数']}
              rows={[
                ['1. 样品制备', 'FIB 制备楔形或 H-bar 样品', '厚度 <200 nm，倾转轴平行于长边'],
                ['2. 预倾转校准', '确定 eucentric height 与旋转轴', '使用金纳米颗粒作为标记'],
                ['3. 自动采集', '±70° 范围，1–2° 步长', '总剂量预算 <10⁶ e⁻/Å²'],
                ['4. 投影对齐', '交叉相关或特征点匹配', '对准精度 <0.5 像素'],
                ['5. 三维重建', 'SIRT 迭代 100–200 次', '根据信噪比调整正则化参数'],
              ]}
            />
          </section>

          {/* Section 5: Frontier */}
          <section id="frontier" style={{ marginTop: '96px' }}>
            <SectionHeading
              label="FRONTIER"
              title="前沿技术"
              description="正在重塑电子显微学边界的新兴方向。"
            />

            <FrontierCard
              tag="2021 里程碑"
              title="Ptychography 叠层成像"
              subtitle="通过扫描重叠探针与迭代算法，突破透镜像差极限，实现亚埃分辨率。"
              index={0}
            >
              <BodyText>
                Ptychography 不依赖物镜成像，而是记录大量重叠区域的衍射图样，通过计算重建样品的透射函数。2021 年，Chen 等人在 Nature 上报道首次实现单原子厚度的 ptychographic 成像，分辨率达到 0.44 Å。
              </BodyText>
              <BodyText>
                2024 年的重要进展包括：在未校正 STEM 上实现 sub-0.5 Å 分辨率（大幅降低硬件门槛），以及 cryo-ptychography 在蛋白质结构解析中的初步应用。
              </BodyText>
              <KeyPaperCard
                title="Electron ptychography achieves atomic-resolution limits set by lattice vibrations"
                authors="Chen et al."
                journal="Science"
                year={2021}
                citations={707}
              />
              <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: '#FAF8F5', border: '1px solid #E5E0D8' }}>
                <p style={{ fontSize: '0.875rem', color: '#5C5650', lineHeight: 1.6 }}>
                  <strong>当前瓶颈：</strong>计算资源需求大（单次重建需 GPU 小时级）、对样品漂移极度敏感、厚样品多重散射理论尚未完全解决。
                </p>
              </div>
            </FrontierCard>

            <FrontierCard
              tag="活跃领域"
              title="原位 / 环境 TEM（In-situ / Environmental TEM）"
              subtitle="在真实工作条件下观察材料动态演化，连接结构与性能。"
              index={1}
            >
              <BodyText>
                原位 TEM 使用专用样品杆（加热、电化学、力学、气相/液相）在电镜内模拟真实工作环境。该技术已广泛应用于电池充放电、催化反应、相变动力学等研究。
              </BodyText>
              <BodyText>
                液相电镜（Liquid Cell TEM）通过 SiNₓ 薄膜窗口封装液体样品，可实时观察纳米颗粒成核生长过程。气相环境电镜（ETEM）则可在受控气氛中研究催化反应机理。
              </BodyText>
              <KeyPaperCard
                title="Visualizing the birth of particles in electrochemical systems"
                authors="Sun et al."
                journal="Nature Reviews Chemistry"
                year={2024}
                citations={158}
              />
              <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: '#FAF8F5', border: '1px solid #E5E0D8' }}>
                <p style={{ fontSize: '0.875rem', color: '#5C5650', lineHeight: 1.6 }}>
                  <strong>核心挑战：</strong>电子束辐照效应难以完全消除、薄膜窗口引入额外散射与限制空间、定量分析（如局部浓度）仍存困难。
                </p>
              </div>
            </FrontierCard>

            <FrontierCard
              tag="分辨率革命"
              title="Cryo-EM 与 Cryo-ET"
              subtitle="冷冻电镜技术将生物大分子结构解析推向原子级，2024 年继续向更小、更复杂体系扩展。"
              index={2}
            >
              <BodyText>
                Cryo-EM 通过快速冷冻（玻璃化）保持生物样品天然水合状态，结合单颗粒分析（SPA）实现近原子分辨率。2024 年，冷冻电子断层（Cryo-ET）在原位细胞结构研究中取得突破，可在亚细胞器水平解析蛋白质复合物。
              </BodyText>
              <BodyText>
                AI 驱动的粒子挑选与分类（如 cryoSPARC、RELION 的深度学习模块）显著提升了低信噪比数据处理能力，使更小分子量（&lt;100 kDa）的蛋白结构解析成为可能。
              </BodyText>
              <KeyPaperCard
                title="Bringing cryo-electron microscopy to the next level"
                authors="Nogales & Scheres"
                journal="Nature"
                year={2024}
                citations={277}
              />
              <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: '#FAF8F5', border: '1px solid #E5E0D8' }}>
                <p style={{ fontSize: '0.875rem', color: '#5C5650', lineHeight: 1.6 }}>
                  <strong>趋势：</strong>Cryo-ET 结合 AI 分类有望实现细胞全蛋白质组原位结构测定；新型相位板与直接电子探测器（DED）进一步提升分辨率。
                </p>
              </div>
            </FrontierCard>

            <FrontierCard
              tag="范式转变"
              title="AI 与自主实验"
              subtitle="机器学习正在重塑从数据采集到分析的整个电镜工作流程。"
              index={3}
            >
              <BodyText>
                AI 在电镜领域的应用已从辅助图像分析（去噪、分割、超分辨）扩展到自主实验闭环：系统根据实时反馈自动调整成像参数、选择感兴趣区域、甚至设计实验方案。
              </BodyText>
              <BodyText>
                自主实验的四个层级依次为：自动校准（Auto-calibration）→ 配方驱动（Recipe-driven）→ 智能分析（Smart analysis）→ 完全自主（Autonomous）。目前业界已普遍实现前两层，第三层在部分先进实验室落地。
              </BodyText>
              <KeyPaperCard
                title="Automated experiment in electron microscopy"
                authors="Kalinin et al."
                journal="Nature Reviews Methods Primers"
                year={2023}
                citations={146}
              />
              <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: '#FAF8F5', border: '1px solid #E5E0D8' }}>
                <p style={{ fontSize: '0.875rem', color: '#5C5650', lineHeight: 1.6 }}>
                  <strong>瓶颈：</strong>训练数据稀缺（高质量标注电镜图像远少于光学图像）、跨仪器泛化能力差（不同厂商的像差特性差异大）、物理可解释性不足。
                </p>
              </div>
            </FrontierCard>

            <FrontierCard
              tag="meV 时代"
              title="单色器 EELS 与振动谱"
              subtitle="将能量分辨率推入 meV 量级，实现声子谱与分子振动模式的电子束激发探测。"
              index={4}
            >
              <BodyText>
                单色器 EELS（Monochromated EELS）通过高色散电子单色器将能量展宽从常规的 0.3 eV 压缩至 5–10 meV。2019 年，Krivanek 等人报道了 4.2 meV 的世界纪录分辨率，首次在 TEM 中实现声子色散关系测量。
              </BodyText>
              <BodyText>
                振动谱 EELS（vibrational EELS）可在纳米尺度探测分子振动模式，为生物组织、聚合物界面、表面吸附物种提供化学指纹。与红外光谱和拉曼光谱相比，其空间分辨率提升约 1000 倍。
              </BodyText>
              <KeyPaperCard
                title="Vibrational spectroscopy in the electron microscope"
                authors="Krivanek et al."
                journal="Nature"
                year={2019}
                citations={233}
              />
              <div className="mt-4 p-3 rounded-lg" style={{ backgroundColor: '#FAF8F5', border: '1px solid #E5E0D8' }}>
                <p style={{ fontSize: '0.875rem', color: '#5C5650', lineHeight: 1.6 }}>
                  <strong>瓶颈：</strong>能量分辨率与空间分辨率存在根本权衡（束流单色化损失亮度）、信号极弱（声子散射截面小）、理论模型（考虑电子-声子耦合）仍在发展中。
                </p>
              </div>
            </FrontierCard>
          </section>

          {/* Section 6: Toolbox */}
          <section id="toolbox" style={{ marginTop: '96px' }}>
            <div style={{ backgroundColor: '#F5F1EB', margin: '0 -24px', padding: '64px 24px' }}>
              <div className="max-w-[1200px] mx-auto">
                <SectionHeading
                  label="TOOLBOX"
                  title="谱学数据处理工具箱"
                  description="快速查阅常用数据处理方法与工具。"
                />
                <DataTable
                  headers={['技术/方法', '适用问题', '核心算法', '推荐工具/来源']}
                  rows={[
                    [<code className="px-2 py-0.5 rounded" style={{ backgroundColor: '#F0EDE6', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' }}>Cliff-Lorimer</code>, 'EDS 薄膜定量', '峰积分 + K 因子', 'DTSA-II, NIST'],
                    [<code className="px-2 py-0.5 rounded" style={{ backgroundColor: '#F0EDE6', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' }}>ΖAF 校正</code>, '厚样品 EDS 定量', '原子序数/吸收/荧光', 'AZtec, Esprit'],
                    [<code className="px-2 py-0.5 rounded" style={{ backgroundColor: '#F0EDE6', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' }}>Power Law</code>, 'EELS 背景拟合', 'A·E⁻ʳ 最小二乘', 'Gatan Microscopy Suite'],
                    [<code className="px-2 py-0.5 rounded" style={{ backgroundColor: '#F0EDE6', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' }}>K-K Transform</code>, '带隙/介电函数', 'Hilbert 变换 + 归一化', 'Matlab, Python (scipy)'],
                    [<code className="px-2 py-0.5 rounded" style={{ backgroundColor: '#F0EDE6', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' }}>PCA / NMF</code>, '多维谱学降噪', '特征分解/非负矩阵分解', 'HyperSpy, scikit-learn'],
                    [<code className="px-2 py-0.5 rounded" style={{ backgroundColor: '#F0EDE6', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' }}>Richardson-Lucy</code>, 'EELS 去卷积', '迭代贝叶斯去卷积', 'Gatan DMS, custom'],
                    [<code className="px-2 py-0.5 rounded" style={{ backgroundColor: '#F0EDE6', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' }}>SIRT / ART</code>, '电子断层重建', '代数迭代重建', 'Astra Toolbox, TomoPy'],
                    [<code className="px-2 py-0.5 rounded" style={{ backgroundColor: '#F0EDE6', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' }}>Fourier Hologram</code>, '全息图重建', '傅里叶滤波 + 相位解包裹', 'HoloWorks, Digiholo'],
                    [<code className="px-2 py-0.5 rounded" style={{ backgroundColor: '#F0EDE6', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' }}>TIE</code>, '焦系列相位恢复', '强度传输方程求解', 'QPtie, Matlab'],
                    [<code className="px-2 py-0.5 rounded" style={{ backgroundColor: '#F0EDE6', fontFamily: '"JetBrains Mono", monospace', fontSize: '0.875rem' }}>ePIE / WDD</code>, 'Ptychography 重建', '迭代相位恢复', 'Ptychography tools (Matlab/Python)'],
                  ]}
                />
              </div>
            </div>
          </section>

          {/* Section 7: Sources */}
          <section id="sources" style={{ marginTop: '64px' }}>
            <SectionHeading
              label="ATTRIBUTION"
              title="来源标注汇总"
              description="本页内容参考的主要来源与文献。"
            />
            <DataTable
              headers={['标识', '来源', '类型']}
              rows={[
                ['G2', 'Williams & Carter, Transmission Electron Microscopy (2nd Ed.), Springer', '教材'],
                ['G3', 'Egerton, Electron Energy-Loss Spectroscopy in the Electron Microscope (3rd Ed.), Springer', '教材'],
                ['G4', 'Reimer & Kohl, Transmission Electron Microscopy (5th Ed.), Springer', '教材'],
                ['G5', 'Midgley & Dunin-Borkowski, Electron Tomography, Nature Materials', '综述'],
                ['G6', 'Lichte & Lehmann, Electron Holography, Springer', '专著'],
                ['R3', 'Chen et al., Electron ptychography achieves atomic-resolution limits, Science 2021', '论文'],
                ['R4', 'Krivanek et al., Vibrational spectroscopy in the electron microscope, Nature 2019', '论文'],
                ['R5', 'Nogales & Scheres, Bringing cryo-electron microscopy to the next level, Nature 2024', '论文'],
                ['R6', 'Kalinin et al., Automated experiment in electron microscopy, Nat. Rev. Methods Primers 2023', '论文'],
                ['R7', 'Sun et al., Visualizing the birth of particles in electrochemical systems, Nat. Rev. Chem. 2024', '论文'],
                ['R8', 'Turk & Baumeister, The promise and the challenges of cryo-electron tomography, FEBS Lett. 2020', '论文'],
                ['R9', 'Botifoll et al., In situ transmission electron microscopy, Chem. Rev. 2022', '论文'],
              ]}
            />
          </section>
        </div>

        <TOC items={tocItems} />
      </div>
    </div>
  )
}
