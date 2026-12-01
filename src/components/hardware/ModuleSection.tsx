import { useEffect, useRef, useState } from "react";
import { modulesData } from "./data";
import type { ModuleData, ModuleSection as MS } from "./data";

function ModuleTable({ table }: { table: { headers: string[]; rows: string[][] } }) {
  return (
    <div className="overflow-x-auto mt-4">
      <table className="w-full text-sm border-collapse" style={{ minWidth: "600px" }}>
        <thead>
          <tr style={{ background: "#F5F1EB" }}>
            {table.headers.map((h, i) => (
              <th
                key={i}
                className="text-left px-4 py-3 font-semibold border"
                style={{
                  borderColor: "#E5E0D8",
                  color: "#1A1816",
                  fontSize: "0.875rem",
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, ri) => (
            <tr
              key={ri}
              style={{ background: ri % 2 === 0 ? "#FAF8F5" : "#F5F1EB" }}
              className="transition-colors duration-150 hover:bg-[#F5ECD8]"
            >
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className="px-4 py-3 border"
                  style={{
                    borderColor: "#E5E0D8",
                    color: "#1A1816",
                    lineHeight: 1.6,
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ModuleFigureCards({ figures }: { figures: { name: string; institution: string; contribution: string }[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
      {figures.map((f, i) => (
        <div
          key={i}
          className="rounded-lg p-4 border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
          style={{ background: "#F5F1EB", borderColor: "#E5E0D8" }}
        >
          <div className="font-semibold text-sm" style={{ color: "#1A1816" }}>
            {f.name}
          </div>
          <div className="text-xs mt-1" style={{ color: "#9A9389" }}>
            {f.institution}
          </div>
          <div className="text-xs mt-2" style={{ color: "#5C5650", lineHeight: 1.6 }}>
            {f.contribution}
          </div>
        </div>
      ))}
    </div>
  );
}

function ModuleProductList({ products }: { products: string[] }) {
  return (
    <div className="flex flex-wrap gap-2 mt-3">
      {products.map((p, i) => (
        <span
          key={i}
          className="inline-block px-3 py-1.5 rounded-md text-xs font-medium"
          style={{
            background: "#E8D5C4",
            color: "#5C5650",
          }}
        >
          {p}
        </span>
      ))}
    </div>
  );
}

function ModuleContentSection({ section }: { section: MS }) {
  switch (section.type) {
    case "heading":
      return (
        <h4
          className="font-semibold mt-8 mb-3"
          style={{
            fontSize: "1.125rem",
            color: "#1A1816",
            fontFamily: '"Noto Sans SC", sans-serif',
          }}
        >
          {section.content}
        </h4>
      );
    case "paragraph":
      return (
        <p
          className="mt-3"
          style={{
            fontSize: "1rem",
            color: "#1A1816",
            lineHeight: 1.75,
            letterSpacing: "0.01em",
          }}
        >
          {section.content}
        </p>
      );
    case "table":
      return section.table ? <ModuleTable table={section.table} /> : null;
    case "figures":
      return section.figures ? <ModuleFigureCards figures={section.figures} /> : null;
    case "products":
      return section.products ? <ModuleProductList products={section.products} /> : null;
    case "trend":
      return section.content ? (
        <div
          className="mt-6 pt-4 border-t border-dashed italic"
          style={{ borderColor: "#E5E0D8", color: "#5C5650", lineHeight: 1.75 }}
        >
          {section.content}
        </div>
      ) : null;
    default:
      return null;
  }
}

function SingleModule({ module, index }: { module: ModuleData; index: number }) {
  const modRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = modRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll(".hw-module-animate").forEach((child, i) => {
            const c = child as HTMLElement;
            c.style.transition = `opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.1}s, transform 0.7s cubic-bezier(0.4, 0, 0.2, 1) ${i * 0.1}s`;
            c.style.opacity = "1";
            c.style.transform = "translateY(0) translateX(0)";
          });
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={modRef}
      id={module.id}
      className="py-16 scroll-mt-24"
      style={{ borderBottom: index < modulesData.length - 1 ? "1px solid #E5E0D8" : "none" }}
    >
      {/* Module Header */}
      <div className="hw-module-animate flex items-start gap-4 mb-8" style={{ opacity: 0, transform: "translateY(30px)" }}>
        <div
          className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ background: "rgba(42, 90, 82, 0.08)" }}
        >
          <img
            src={module.icon}
            alt=""
            className="w-8 h-8 object-contain"
            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <div
            className="text-xs font-medium uppercase tracking-widest mb-1"
            style={{ color: "#9A9389", fontFamily: "Inter, sans-serif" }}
          >
            Module {module.number}
          </div>
          <h2
            className="font-semibold"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontFamily: '"Noto Serif SC", "Source Han Serif SC", serif',
              color: "#1A1816",
              lineHeight: 1.2,
            }}
          >
            {module.titleCn}
          </h2>
          <p
            className="mt-1 font-normal"
            style={{
              fontSize: "clamp(1.1rem, 1.8vw, 1.5rem)",
              color: "#5C5650",
              fontFamily: '"Inter", sans-serif',
            }}
          >
            {module.titleEn}
          </p>
        </div>
      </div>

      {/* Status Conclusion Block */}
      <div
        className="hw-module-animate rounded-xl p-6 mb-8"
        style={{
          background: "#F5F1EB",
          borderLeft: "4px solid #2A5A52",
          opacity: 0,
          transform: "translateX(-20px)",
        }}
      >
        <div
          className="text-xs font-medium uppercase tracking-widest mb-2"
          style={{ color: "#2A5A52", fontFamily: "Inter, sans-serif" }}
        >
          现状结论
        </div>
        <p
          style={{
            fontSize: "1rem",
            color: "#1A1816",
            lineHeight: 1.75,
            letterSpacing: "0.01em",
          }}
        >
          {module.statusConclusion}
        </p>
      </div>

      {/* Sections */}
      {module.sections.map((section, si) => (
        <div
          key={si}
          className="hw-module-animate"
          style={{ opacity: 0, transform: "translateY(20px)" }}
        >
          <ModuleContentSection section={section} />
        </div>
      ))}
    </div>
  );
}

export default function ModuleSection() {
  const [activeModule, setActiveModule] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    modulesData.forEach((mod, i) => {
      const el = document.getElementById(mod.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveModule(i);
          }
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollToModule = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section ref={containerRef} className="py-16" style={{ background: "#FAF8F5" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex gap-12">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {modulesData.map((mod, i) => (
              <SingleModule key={mod.id} module={mod} index={i} />
            ))}
          </div>

          {/* Sticky Sidebar */}
          <div className="hidden lg:block w-[220px] flex-shrink-0">
            <div className="sticky top-[100px]">
              <div
                className="text-xs font-medium uppercase tracking-widest mb-4"
                style={{ color: "#9A9389", fontFamily: "Inter, sans-serif" }}
              >
                模块导航
              </div>
              <nav className="space-y-1">
                {modulesData.map((mod, i) => (
                  <button
                    key={mod.id}
                    onClick={() => scrollToModule(mod.id)}
                    className="block w-full text-left px-3 py-2 rounded-md text-sm transition-all duration-200"
                    style={{
                      color: activeModule === i ? "#2A5A52" : "#9A9389",
                      borderLeft:
                        activeModule === i
                          ? "2px solid #2A5A52"
                          : "2px solid transparent",
                      background:
                        activeModule === i
                          ? "rgba(42, 90, 82, 0.04)"
                          : "transparent",
                      fontFamily: '"Noto Sans SC", sans-serif',
                    }}
                  >
                    <span className="mr-2 text-xs" style={{ color: "#9A9389" }}>
                      {mod.number}
                    </span>
                    {mod.titleCn}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
