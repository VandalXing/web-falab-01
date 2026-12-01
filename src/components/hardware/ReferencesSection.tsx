import { useEffect, useRef } from "react";
import { referencesData } from "./data";

export default function ReferencesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll(".hw-ref-animate").forEach((child, i) => {
            const c = child as HTMLElement;
            c.style.transition = `opacity 0.6s ease-out ${i * 0.05}s, transform 0.6s ease-out ${i * 0.05}s`;
            c.style.opacity = "1";
            c.style.transform = "translateY(0)";
          });
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-16 md:py-24" style={{ background: "#FAF8F5" }}>
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="hw-ref-animate mb-10" style={{ opacity: 0, transform: "translateY(30px)" }}>
          <div
            className="text-xs font-medium uppercase tracking-[0.1em] mb-3"
            style={{ color: "#2A5A52", fontFamily: "Inter, sans-serif" }}
          >
            REFERENCES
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
            参考文献
          </h2>
          <div className="w-10 h-px mt-4" style={{ background: "#D5CFC6" }} />
        </div>

        <div className="overflow-x-auto hw-ref-animate" style={{ opacity: 0, transform: "translateY(20px)" }}>
          <table className="w-full text-sm border-collapse" style={{ minWidth: "700px" }}>
            <thead>
              <tr style={{ background: "#F5F1EB" }}>
                {["编号", "标题", "作者", "年份", "期刊", "引用数"].map((h, i) => (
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
              {referencesData.map((ref) => (
                <tr
                  key={ref.id}
                  style={{
                    background: "#FAF8F5",
                    borderLeft: ref.starred ? "3px solid #C4793A" : "3px solid transparent",
                  }}
                  className="transition-colors duration-150 hover:bg-[#F5ECD8]"
                >
                  <td
                    className="px-4 py-3 border font-medium whitespace-nowrap"
                    style={{ borderColor: "#E5E0D8", color: "#1A1816" }}
                  >
                    {ref.id}
                    {ref.starred && (
                      <span className="ml-1" style={{ color: "#C4793A" }}>
                        ★
                      </span>
                    )}
                  </td>
                  <td
                    className="px-4 py-3 border"
                    style={{ borderColor: "#E5E0D8", color: "#1A1816", lineHeight: 1.5 }}
                  >
                    <span className="italic">{ref.title}</span>
                  </td>
                  <td
                    className="px-4 py-3 border whitespace-nowrap"
                    style={{ borderColor: "#E5E0D8", color: "#5C5650" }}
                  >
                    {ref.author}
                  </td>
                  <td
                    className="px-4 py-3 border whitespace-nowrap"
                    style={{ borderColor: "#E5E0D8", color: "#5C5650" }}
                  >
                    {ref.year}
                  </td>
                  <td
                    className="px-4 py-3 border whitespace-nowrap"
                    style={{ borderColor: "#E5E0D8", color: "#5C5650" }}
                  >
                    {ref.journal}
                  </td>
                  <td
                    className="px-4 py-3 border whitespace-nowrap text-right"
                    style={{ borderColor: "#E5E0D8", color: "#5C5650" }}
                  >
                    {ref.citations}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p
          className="mt-6 text-xs"
          style={{ color: "#9A9389", lineHeight: 1.5 }}
        >
          ★ = 高被引里程碑论文（&gt;100 次引用或领域内公认开创性工作）
          <br />
          G7 = Thermo Scientific Metrios TEM Training Guide (PN 1305658 Revision A, March 2019)
        </p>
      </div>
    </section>
  );
}
