import { useEffect, useRef } from "react";
import gsap from "gsap";

const stats = [
  { label: "演进", value: "1931–2026", sub: "95 年演进" },
  { label: "关键节点", value: "22 个里程碑", sub: "关键节点" },
  { label: "深度解析", value: "8 大模块", sub: "深度解析" },
];

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hw-hero-breadcrumb",
        { opacity: 0 },
        { opacity: 1, duration: 0.4, delay: 0 }
      );
      gsap.fromTo(
        ".hw-hero-title",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7, delay: 0.1, ease: "power2.out" }
      );
      gsap.fromTo(
        ".hw-hero-subtitle",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.2, ease: "power2.out" }
      );
      gsap.fromTo(
        ".hw-hero-desc",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.3, ease: "power2.out" }
      );
      gsap.fromTo(
        ".hw-hero-stat",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, delay: 0.5, ease: "power2.out" }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[50vh] flex items-center"
      style={{ background: "linear-gradient(180deg, #F5F1EB 0%, #FAF8F5 100%)" }}
    >
      <div className="absolute right-0 top-0 h-full w-1/2 opacity-10 pointer-events-none hidden lg:block">
        <img
          src="/hardware-hero.png"
          alt=""
          className="h-full w-full object-cover object-right"
        />
      </div>
      <div className="relative max-w-[1200px] mx-auto px-6 py-16 md:py-24 w-full">
        <div className="hw-hero-breadcrumb opacity-0 text-sm tracking-wide" style={{ color: "#9A9389" }}>
          首页 / 硬件发展
        </div>
        <h1
          className="hw-hero-title opacity-0 mt-4 font-bold"
          style={{
            fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontFamily: '"Noto Serif SC", "Source Han Serif SC", serif',
            color: "#1A1816",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          }}
        >
          硬件发展
        </h1>
        <p
          className="hw-hero-subtitle opacity-0 mt-2 font-normal"
          style={{
            fontSize: "clamp(1.25rem, 2vw, 1.75rem)",
            fontFamily: '"Noto Serif SC", "Source Han Serif SC", serif',
            color: "#5C5650",
            lineHeight: 1.3,
          }}
        >
          Hardware Development
        </p>
        <p
          className="hw-hero-desc opacity-0 mt-6 max-w-[720px]"
          style={{
            fontSize: "1rem",
            fontFamily: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif',
            color: "#5C5650",
            lineHeight: 1.75,
            letterSpacing: "0.01em",
          }}
        >
          TEM 硬件自 1931 年诞生以来，沿着三条主线持续演进：（1）分辨率——从光镜水平突破至亚埃（sub-Å）原子分辨，再到 Cc+Cs 双校正；（2）信息量——从二维胶片影像到四维数据集（4D-STEM），从 eV 级能谱展宽到 meV 级声子谱学；（3）自动化——从专家手动对准到 recipe 驱动的无人值守计量 TEM、AI 实时决策的自主实验（autonomous experiment）。三条主线交汇，使 TEM 从实验室探索工具演化为半导体工厂高通量计量平台和材料科学的"原子尺度实验室"。
        </p>
        <div className="flex flex-wrap gap-8 mt-10">
          {stats.map((s) => (
            <div key={s.label} className="hw-hero-stat opacity-0">
              <div
                className="text-xs font-medium uppercase tracking-widest"
                style={{ color: "#9A9389", fontFamily: "Inter, sans-serif" }}
              >
                {s.label}
              </div>
              <div
                className="mt-1 font-semibold"
                style={{
                  fontSize: "1.125rem",
                  color: "#1A1816",
                  fontFamily: '"Noto Sans SC", sans-serif',
                }}
              >
                {s.value}
              </div>
              <div className="text-sm" style={{ color: "#5C5650" }}>
                {s.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
