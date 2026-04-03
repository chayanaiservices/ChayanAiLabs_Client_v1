import React from "react";
import { motion } from "framer-motion";

const TrustMarquee = () => {
  const topRow = [
    {
      label: "AI Visibility",
      title: "Turn Scattered Data Into Clear Business Insight",
      description:
        "Bring reporting, trends, and performance signals into one clear decision-making layer.",
    },
    {
      label: "Growth Teams",
      title: "Built for Startups and Fast-Moving Businesses",
      description:
        "Designed for lean teams that need clarity, speed, and smarter operational visibility.",
    },
    {
      label: "Analytics",
      title: "Spot Performance Gaps Before They Slow Growth",
      description:
        "Identify underperformance, hidden inefficiencies, and opportunities faster with AI.",
    },
    {
      label: "Market Intelligence",
      title: "Understand Trends Earlier and React Smarter",
      description:
        "Stay ahead of shifts in customer behavior, demand, and competitive movement.",
    },
    {
      label: "Dashboards",
      title: "Clean Visual Reporting Without the Complexity",
      description:
        "Get dashboards that help teams act faster instead of wasting time reading clutter.",
    },
    {
      label: "Forecasting",
      title: "Make Forward-Looking Decisions With More Confidence",
      description:
        "Use predictive intelligence to plan smarter and reduce guesswork across the business.",
    },
  ];

  const bottomRow = [
    {
      label: "Operations",
      title: "Reduce Manual Reporting and Save Team Time",
      description:
        "Automate repetitive reporting workflows so teams can focus on strategy and execution.",
    },
    {
      label: "Decision Intelligence",
      title: "Move From Data to Action Without Delays",
      description:
        "Turn insights into clearer next steps for performance, planning, and growth.",
    },
    {
      label: "Business Clarity",
      title: "See What Actually Matters Across Your Business",
      description:
        "Filter out noise and focus on the metrics, patterns, and shifts that drive decisions.",
    },
    {
      label: "Sales & Customer",
      title: "Understand Customers, Revenue, and Momentum Better",
      description:
        "Track customer behavior, performance signals, and revenue patterns in one place.",
    },
    {
      label: "AI Workflow",
      title: "Analytics That Feel Powerful, Not Overwhelming",
      description:
        "Built to simplify business intelligence for teams without large technical resources.",
    },
    {
      label: "Execution",
      title: "Built to Help Teams Move Faster With Confidence",
      description:
        "Support smarter business execution with insights teams can actually use day to day.",
    },
  ];

  const duplicatedTop = [...topRow, ...topRow];
  const duplicatedBottom = [...bottomRow, ...bottomRow];

  return (
    <section
      id="trust"
      className="relative py-24 bg-gradient-to-b from-[#f7f7f8] via-white to-[#f8f8fa] overflow-hidden scroll-mt-34 select-none"
    >
      {/* background glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#B1123A]/7 blur-[85px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#FF2A5A]/5 blur-[95px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/5 px-4 py-1.5 text-sm font-medium tracking-[0.2em] uppercase text-[#B1123A]">
            Why Choose Us
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] leading-tight">
            Why Teams Choose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A]">
              Chayan AI Labs
            </span>
          </h2>

          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Built to help modern businesses move faster with cleaner insights,
            smarter analytics, and more confident decision-making.
          </p>
        </motion.div>

        {/* Row 1 */}
        <div className="relative mb-6 overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 h-full w-16 sm:w-24 bg-gradient-to-r from-white via-white/85 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-16 sm:w-24 bg-gradient-to-l from-white via-white/85 to-transparent z-10" />

          <div className="flex w-max gap-5 marquee-left will-change-transform">
            {duplicatedTop.map((item, index) => (
              <div
                key={index}
                className="group w-[300px] sm:w-[340px] rounded-[28px] border border-slate-200/80 bg-white/95 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.045)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(177,18,58,0.10)] cursor-pointer select-none"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-[#B1123A]/15 bg-[#B1123A]/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B1123A]">
                    {item.label}
                  </span>
                </div>

                <h3 className="mt-5 text-[18px] font-semibold leading-snug text-slate-900 group-hover:text-[#B1123A] transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 */}
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute left-0 top-0 h-full w-16 sm:w-24 bg-gradient-to-r from-white via-white/85 to-transparent z-10" />
          <div className="pointer-events-none absolute right-0 top-0 h-full w-16 sm:w-24 bg-gradient-to-l from-white via-white/85 to-transparent z-10" />

          <div className="flex w-max gap-5 marquee-right will-change-transform">
            {duplicatedBottom.map((item, index) => (
              <div
                key={index}
                className="group w-[300px] sm:w-[340px] rounded-[28px] border border-slate-200/80 bg-white/95 p-6 shadow-[0_14px_40px_rgba(15,23,42,0.045)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(177,18,58,0.10)] cursor-pointer select-none"
              >
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center rounded-full border border-[#B1123A]/15 bg-[#B1123A]/5 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B1123A]">
                    {item.label}
                  </span>
                </div>

                <h3 className="mt-5 text-[18px] font-semibold leading-snug text-slate-900 group-hover:text-[#B1123A] transition-colors duration-300">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Supporting line */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="mt-10 text-center text-sm sm:text-base text-slate-500 leading-relaxed max-w-3xl mx-auto"
        >
          Purpose-built for teams that need faster visibility, cleaner
          reporting, and smarter business decisions — without unnecessary
          complexity.
        </motion.p>
      </div>
    </section>
  );
};

export default TrustMarquee;