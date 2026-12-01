import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timelineData } from "./data";

gsap.registerPlugin(ScrollTrigger);

export default function TimelineSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading animation
      gsap.fromTo(
        ".hw-timeline-heading",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".hw-timeline-heading",
            start: "top 85%",
          },
        }
      );

      // Timeline line scale animation
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: {
              trigger: lineRef.current,
              start: "top 85%",
            },
          }
        );
      }

      // Node animations
      gsap.fromTo(
        ".hw-timeline-node",
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.4,
          stagger: 0.05,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: ".hw-timeline-track",
            start: "top 85%",
          },
        }
      );

      // Card animations
      gsap.fromTo(
        ".hw-timeline-card",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".hw-timeline-track",
            start: "top 85%",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32"
      style={{ background: "#FAF8F5" }}
    >
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="hw-timeline-heading mb-16">
          <div
            className="text-xs font-medium uppercase tracking-[0.1em] mb-3"
            style={{ color: "#2A5A52", fontFamily: "Inter, sans-serif" }}
          >
            HISTORY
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
            发展时间线
          </h2>
          <div className="w-10 h-px mt-4 mb-4" style={{ background: "#D5CFC6" }} />
          <p
            className="max-w-[640px]"
            style={{
              fontSize: "0.9375rem",
              color: "#5C5650",
              lineHeight: 1.7,
            }}
          >
            22 个关键里程碑，从电子显微学诞生到 AI 自主实验时代。
          </p>
        </div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden md:block">
          <div className="hw-timeline-track relative pb-4 overflow-x-auto" style={{ scrollbarWidth: "thin", scrollbarColor: "#2A5A52 #E5E0D8" }}>
            <div className="flex items-start gap-0 min-w-max px-2">
              {/* Timeline line */}
              <div
                ref={lineRef}
                className="absolute top-[10px] left-0 right-0 h-[2px] origin-left"
                style={{ background: "#D5CFC6" }}
              />
              {timelineData.map((entry, i) => (
                <div key={i} className="relative flex-shrink-0 w-[260px] px-3">
                  {/* Node */}
                  <div className="flex justify-center mb-4 relative z-10">
                    <div
                      className={`hw-timeline-node w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 hover:scale-[1.4] cursor-pointer ${
                        entry.starred
                          ? "border-[#C4793A]"
                          : "border-[#D5CFC6]"
                      }`}
                      style={{
                        background: entry.starred
                          ? "rgba(196, 121, 58, 0.12)"
                          : "#FAF8F5",
                      }}
                      title={entry.title}
                    >
                      {entry.starred && (
                        <span
                          className="text-[10px] font-bold"
                          style={{ color: "#C4793A" }}
                        >
                          ★
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Card */}
                  <div
                    className="hw-timeline-card rounded-xl p-4 border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                    style={{
                      background: "#F5F1EB",
                      borderColor: "#E5E0D8",
                    }}
                  >
                    <div
                      className="text-xs font-bold mb-1"
                      style={{ color: "#C4793A", fontFamily: "Inter, sans-serif" }}
                    >
                      {entry.year}
                    </div>
                    <div
                      className="text-sm font-semibold mb-1"
                      style={{ color: "#1A1816" }}
                    >
                      {entry.title}
                    </div>
                    <div
                      className="text-xs mb-2"
                      style={{ color: "#9A9389" }}
                    >
                      {entry.person}
                    </div>
                    <div
                      className="text-xs leading-relaxed"
                      style={{ color: "#5C5650" }}
                    >
                      {entry.significance}
                    </div>
                    {entry.citation !== "—" && (
                      <span
                        className="inline-block mt-2 text-[10px] font-medium px-2 py-0.5 rounded"
                        style={{
                          background: "#D8D0C8",
                          color: "#5C5650",
                        }}
                      >
                        {entry.citation}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="md:hidden">
          <div className="relative pl-8">
            <div
              className="absolute left-[7px] top-0 bottom-0 w-[2px]"
              style={{ background: "#D5CFC6" }}
            />
            {timelineData.map((entry, i) => (
              <div key={i} className="relative mb-6">
                <div
                  className={`absolute left-[-25px] top-1 w-4 h-4 rounded-full border-2 ${
                    entry.starred
                      ? "border-[#C4793A]"
                      : "border-[#D5CFC6]"
                  }`}
                  style={{
                    background: entry.starred
                      ? "rgba(196, 121, 58, 0.12)"
                      : "#FAF8F5",
                  }}
                >
                  {entry.starred && (
                    <span
                      className="absolute inset-0 flex items-center justify-center text-[8px] font-bold"
                      style={{ color: "#C4793A" }}
                    >
                      ★
                    </span>
                  )}
                </div>
                <div
                  className="rounded-xl p-4 border"
                  style={{
                    background: "#F5F1EB",
                    borderColor: "#E5E0D8",
                  }}
                >
                  <div
                    className="text-xs font-bold mb-1"
                    style={{ color: "#C4793A" }}
                  >
                    {entry.year}
                  </div>
                  <div
                    className="text-sm font-semibold mb-1"
                    style={{ color: "#1A1816" }}
                  >
                    {entry.title}
                  </div>
                  <div
                    className="text-xs mb-1"
                    style={{ color: "#9A9389" }}
                  >
                    {entry.person}
                  </div>
                  <div
                    className="text-xs"
                    style={{ color: "#5C5650" }}
                  >
                    {entry.significance}
                  </div>
                  {entry.citation !== "—" && (
                    <span
                      className="inline-block mt-2 text-[10px] font-medium px-2 py-0.5 rounded"
                      style={{
                        background: "#D8D0C8",
                        color: "#5C5650",
                      }}
                    >
                      {entry.citation}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
