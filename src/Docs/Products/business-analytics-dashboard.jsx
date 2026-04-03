import React from "react";
import { motion } from "framer-motion";

const BusinessAnalyticsDashboard = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.07,
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const pillClass =
    "inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/5 px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#B1123A] shadow-[0_6px_20px_rgba(177,18,58,0.05)]";

  const sectionCard =
    "relative overflow-hidden w-full rounded-[30px] border border-slate-200/70 bg-white/95 px-6 py-10 md:px-10 md:py-12 shadow-[0_20px_60px_rgba(15,23,42,0.06)] transition-all duration-500 hover:shadow-[0_28px_80px_rgba(177,18,58,0.08)]";

  const subtleGlow =
    "pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(177,18,58,0.04),transparent_40%)]";

  const keyFeatures = [
    {
      title: "Live KPI Monitoring",
      description:
        "Track revenue, growth, orders, customer activity, and overall business health from one unified dashboard.",
    },
    {
      title: "Interactive Visual Reporting",
      description:
        "Turn complex business numbers into clean charts, visual summaries, and easy-to-read performance views.",
    },
    {
      title: "Performance Signal Detection",
      description:
        "Spot what’s accelerating, what’s slowing down, and where your business needs attention before issues grow.",
    },
    {
      title: "Custom Business Views",
      description:
        "Organize and filter data by products, categories, teams, business units, or strategic priorities.",
    },
    {
      title: "Trend & Pattern Tracking",
      description:
        "Monitor movement over time and uncover performance patterns that influence growth and decision-making.",
    },
    {
      title: "Export-Ready Reports",
      description:
        "Create clean reports and dashboard snapshots for internal reviews, investor updates, and leadership meetings.",
    },
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Connect or Upload Data",
      description:
        "Bring in spreadsheets, reports, or business data sources to create a centralized performance layer.",
    },
    {
      step: "02",
      title: "Generate Your Dashboard",
      description:
        "Your data is transformed into KPI cards, visual summaries, and business intelligence views automatically.",
    },
    {
      step: "03",
      title: "Analyze and Take Action",
      description:
        "Use live trends, insights, and business signals to make faster and more confident strategic decisions.",
    },
  ];

  const benefits = [
    {
      title: "Faster Strategic Decisions",
      description:
        "Move from scattered reporting to instant visibility so you can respond to opportunities and issues faster.",
    },
    {
      title: "Less Manual Reporting Work",
      description:
        "Reduce repetitive spreadsheet analysis and save time with automated visual reporting workflows.",
    },
    {
      title: "Clearer Business Visibility",
      description:
        "Understand where growth is happening, where bottlenecks exist, and where your team should focus next.",
    },
    {
      title: "More Proactive Control",
      description:
        "Catch weak signals, shifts, and anomalies early before they turn into larger operational problems.",
    },
  ];

  const useCases = [
    {
      title: "For Startup Founders",
      description:
        "Get a high-level pulse on growth, performance, and operational health without needing a full analytics team.",
    },
    {
      title: "For Small Businesses",
      description:
        "Track sales, performance, and customer movement through one clean dashboard built for faster decisions.",
    },
    {
      title: "For Ecommerce Brands",
      description:
        "Understand product movement, revenue trends, and customer buying behavior with more clarity and speed.",
    },
    {
      title: "For Agencies & Teams",
      description:
        "Present cleaner reports, monitor KPIs, and make client or internal strategy conversations more data-driven.",
    },
  ];

  return (
    <section className="w-full text-slate-900">
      {/* HERO */}
      <section id="overview" className="w-full pb-6 md:pb-8 scroll-mt-24">
        <div className={sectionCard}>
          <div className={subtleGlow} />
          <div className="relative z-10 w-full text-center">
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={1}>
              <span className={pillClass}>Core Intelligence Solution</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-5 text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl"
            >
              Business Analytics{" "}
              <span className="bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] bg-clip-text text-transparent">
                Dashboard
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-600 md:text-lg"
            >
              A premium business intelligence workspace that helps founders and
              teams track performance, uncover trends, and make faster,
              data-backed decisions with confidence.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-7 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            >
              <button className="cursor-pointer rounded-xl bg-[#B1123A] px-7 py-3 font-medium text-white shadow-[0_12px_35px_rgba(177,18,58,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#94102f]">
                Get Started
              </button>
              <button className="cursor-pointer rounded-xl border border-[#B1123A]/15 bg-white px-7 py-3 font-medium text-[#B1123A] shadow-[0_8px_25px_rgba(15,23,42,0.04)] transition-all duration-300 hover:bg-[#B1123A]/5 hover:shadow-[0_12px_30px_rgba(177,18,58,0.08)]">
                Book Demo
              </button>
            </motion.div>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={5}
              className="mt-4 text-sm text-slate-500"
            >
              Built for startups, growth teams, and modern operators
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={6}
              className="mt-10"
            >
              <div className="group overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_30px_90px_rgba(15,23,42,0.08)]">
                <img
                  className="w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                  src="/hero-dashImage2.png"
                  alt="Business Analytics Dashboard Preview"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section id="capabilities" className="w-full py-8 md:py-10 scroll-mt-24">
        <div className={sectionCard}>
          <div className={subtleGlow} />
          <div className="relative z-10 w-full text-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} custom={1}>
              <span className={pillClass}>What This Product Solves</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                Turn scattered business data into structured decision clarity
              </h2>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              custom={2}
              className="mx-auto mt-6 max-w-5xl space-y-5 text-base leading-8 text-slate-600 md:text-lg md:leading-9"
            >
              <p>
                The Business Analytics Dashboard transforms raw operational data
                into a clean, centralized intelligence layer for smarter
                day-to-day and strategic decision-making.
              </p>
              <p>
                Instead of checking multiple spreadsheets, reports, and
                disconnected tools, your team gets one live view of revenue,
                customer performance, business momentum, and operational health.
              </p>
              <p>
                It gives growing companies the clarity of modern business
                intelligence — without the complexity of enterprise analytics
                systems.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PRODUCT PREVIEW */}
      <section className="w-full py-8 md:py-10">
        <div className={sectionCard}>
          <div className={subtleGlow} />
          <div className="relative z-10">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} custom={1} className="text-center">
              <span className={pillClass}>Product Preview</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                See performance, trends, and signals in one view
              </h2>
              <p className="mx-auto mt-4 max-w-4xl text-base leading-8 text-slate-600 md:text-lg">
                Get a real-time visual understanding of the numbers that matter
                most — from revenue and growth to customer retention and emerging
                performance patterns.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                custom={2}
                className="group lg:col-span-2 rounded-[28px] border border-slate-200 bg-white p-3 shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
              >
                <img
                  className="w-full rounded-2xl transition-transform duration-700 group-hover:scale-[1.01]"
                  src="/hero-dashImage2.png"
                  alt="Analytics dashboard"
                />
              </motion.div>

              <div className="space-y-4">
                {[
                  {
                    label: "Revenue Overview",
                    value: "₹8.4L",
                    sub: "+18.4% this month",
                    subClass: "text-green-600",
                  },
                  {
                    label: "Customer Retention",
                    value: "72%",
                    sub: "Improved repeat engagement",
                    subClass: "text-slate-600",
                  },
                  {
                    label: "Top Signal",
                    value: "Premium segment demand rising",
                    sub: "Detected from recent performance movement",
                    subClass: "text-slate-600",
                    compact: true,
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.15 }}
                    custom={index + 3}
                    className="rounded-[24px] border border-slate-200 bg-white p-5 shadow-[0_18px_50px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(177,18,58,0.08)]"
                  >
                    <p className="text-sm text-slate-500">{item.label}</p>
                    <h3 className={`mt-2 font-semibold ${item.compact ? "text-xl leading-snug" : "text-3xl"}`}>
                      {item.value}
                    </h3>
                    <p className={`mt-2 text-sm ${item.subClass}`}>{item.sub}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="w-full py-8 md:py-10 scroll-mt-24">
        <div className={sectionCard}>
          <div className={subtleGlow} />
          <div className="relative z-10">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} custom={1} className="text-center">
              <span className={pillClass}>Key Capabilities</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                Designed to help teams move from data to action faster
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {keyFeatures.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.15 }}
                  custom={index + 2}
                  className="group rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(177,18,58,0.08)]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B1123A]/10 text-lg font-semibold text-[#B1123A] transition-all duration-300 group-hover:bg-[#B1123A] group-hover:text-white">
                    {index + 1}
                  </div>
                  <h3 className="text-xl font-semibold leading-snug">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="w-full py-8 md:py-10 scroll-mt-24">
        <div className={sectionCard}>
          <div className={subtleGlow} />
          <div className="relative z-10">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} custom={1} className="text-center">
              <span className={pillClass}>How It Works</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                From raw data to sharper business decisions
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {howItWorks.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.15 }}
                  custom={index + 2}
                  className="group rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(177,18,58,0.08)]"
                >
                  <span className="text-sm font-semibold tracking-[0.2em] uppercase text-[#B1123A]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-2xl font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-3 leading-8 text-slate-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="w-full py-8 md:py-10 scroll-mt-24">
        <div className={sectionCard}>
          <div className={subtleGlow} />
          <div className="relative z-10">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} custom={1} className="text-center">
              <span className={pillClass}>Benefits & Outcomes</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                Why this dashboard becomes a growth advantage
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {benefits.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.15 }}
                  custom={index + 2}
                  className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(177,18,58,0.08)]"
                >
                  <h3 className="text-2xl font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-3 leading-8 text-slate-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section id="use-cases" className="w-full py-8 md:py-10 scroll-mt-24">
        <div className={sectionCard}>
          <div className={subtleGlow} />
          <div className="relative z-10">
            <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} custom={1} className="text-center">
              <span className={pillClass}>Ideal Use Cases</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
                Built for modern teams that need clarity at speed
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
              {useCases.map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.15 }}
                  custom={index + 2}
                  className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_18px_50px_rgba(15,23,42,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(177,18,58,0.08)]"
                >
                  <h3 className="text-2xl font-semibold leading-snug">{item.title}</h3>
                  <p className="mt-3 leading-8 text-slate-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="w-full py-8 md:py-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          custom={1}
          className="relative overflow-hidden rounded-[32px] border border-white/8 bg-gradient-to-br from-[#0F0F14] via-[#17141D] to-[#1E151C] px-6 py-12 text-center text-white shadow-[0_30px_90px_rgba(15,23,42,0.14)] md:px-10 md:py-14"
        >
          <div className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#B1123A]/18 blur-[100px]" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[#FF2A5A]/10 blur-[100px]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_45%)]" />

          <div className="relative z-10">
            <span className="inline-flex items-center rounded-full border border-[#B1123A]/30 bg-[#B1123A]/15 px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#F5DCE3]">
              Ready to Explore?
            </span>

            <h2 className="mt-5 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              Start tracking what actually{" "}
              <span className="bg-gradient-to-r from-white via-[#F7D8E0] to-[#FFB3C5] bg-clip-text text-transparent">
                drives growth
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              Replace scattered reporting with a cleaner, smarter, and more actionable
              view of your business performance — built for teams that want clarity,
              speed, and confidence.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button className="cursor-pointer rounded-xl bg-[#B1123A] px-7 py-3 font-medium text-white shadow-[0_12px_35px_rgba(177,18,58,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#94102f]">
                Get Started
              </button>

              <button className="cursor-pointer rounded-xl border border-white/12 bg-white/5 px-7 py-3 font-medium text-white backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/8">
                Book Demo
              </button>
            </div>

            <p className="mt-5 text-sm text-slate-400">
              No credit card required • Fast setup • Built for growth teams
            </p>
          </div>
        </motion.div>
      </section>
    </section>
  );
};

export default BusinessAnalyticsDashboard;