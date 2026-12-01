import { useEffect, useRef } from "react";
import { crossRefData } from "./data";

export default function CrossRefSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll(".hw-cross-animate").forEach((child, i) => {
            const c = child as HTMLElement;
            c.style.transition = `opacity 0.6s ease-out ${i * 0.08}s, transform 0.6s ease-out ${i * 0.08}s`;
            c.style.opacity = "1";
            c.style.transform = "translateY(0)";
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
    <section ref={sectionRef} className="py-16 md:py-24" style={{ background: "#F5F1EB" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="hw-cross-animate mb-10" style={{ opacity: 0, transform: "translateY(30px)" }}>
          <div
            className="text-xs font-medium uppercase tracking-[0.1em] mb-3"
            style={{ color: "#2A5A52", fontFamily: "Inter, sans-serif" }}
          >
            CROSS-REFERENCE
          </div>
          <h2
            className="font-semibold"
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontFamily: '"Noto Serif SC", "Source Han Serif SC", serif',
              color: "#1A1816",
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
            }}
          >
            与用户上传资料的关联
          </h2>
          <div className="w-10 h-px mt-4" style={{ background: "#D5CFC6" }} />
        </div>

        <div className="overflow-x-auto hw-cross-animate" style={{ opacity: 0, transform: "translateY(20px)" }}>
          <table className="w-full text-sm border-collapse" style={{ minWidth: "600px" }}>
            <thead>
              <tr style={{ background: "#EDE8E0" }}>
                {["硬件模块", "相关上传资料", "对应技术页"].map((h, i) => (
                  <th
                    key={i}
                    className="text-left px-4 py-3 font-semibold border"
                    style={{
                      borderColor: "#D5CFC6",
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
              {crossRefData.map((row, ri) => (
                <tr
                  key={ri}
                  style={{ background: ri % 2 === 0 ? "#FAF8F5" : "#F5F1EB" }}
                  className="transition-colors duration-150 hover:bg-[#F5ECD8]"
                >
                  <td
                    className="px-4 py-3 border font-medium"
                    style={{ borderColor: "#D5CFC6", color: "#1A1816" }}
                  >
                    {row.module}
                  </td>
                  <td
                    className="px-4 py-3 border"
                    style={{ borderColor: "#D5CFC6", color: "#5C5650" }}
                  >
                    {row.docs}
                  </td>
                  <td
                    className="px-4 py-3 border"
                    style={{ borderColor: "#D5CFC6", color: "#5C5650" }}
                  >
                    {row.technique}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
