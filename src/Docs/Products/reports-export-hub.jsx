import React from "react";
import { motion } from "framer-motion";

const ReportsExportHub = () => {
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
      title: "Executive-Ready Reports",
      description:
        "Generate clean, presentation-quality reports designed for founders, teams, leadership, and stakeholders.",
    },
    {
      title: "One-Click Data Exports",
      description:
        "Export structured business data, charts, summaries, and insights into shareable formats with ease.",
    },
    {
      title: "Custom Report Views",
      description:
        "Build reports around the metrics, teams, products, or timeframes that matter most to your business.",
    },
    {
      title: "Automated Reporting Workflows",
      description:
        "Reduce repetitive reporting work with recurring summaries and faster reporting processes.",
    },
    {
      title: "Visual Snapshot Sharing",
      description:
        "Turn dashboards and analytics into polished visual snapshots for internal and external communication.",
    },
    {
      title: "Cross-Team Reporting Clarity",
      description:
        "Make it easier for marketing, sales, operations, and leadership teams to align around the same data.",
    },
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Select Metrics & Views",
      description:
        "Choose the KPIs, charts, time ranges, and business views you want to include in your report.",
    },
    {
      step: "02",
      title: "Generate Structured Reports",
      description:
        "The system transforms your selected analytics into clear summaries, visual breakdowns, and decision-ready formats.",
    },
    {
      step: "03",
      title: "Export & Share Instantly",
      description:
        "Download or share polished reports across your team, clients, leadership, or stakeholders with confidence.",
    },
  ];

  const benefits = [
    {
      title: "Save Time on Reporting",
      description:
        "Eliminate manual slide-building and spreadsheet formatting with faster, cleaner reporting workflows.",
    },
    {
      title: "Improve Decision Communication",
      description:
        "Present business performance clearly so stakeholders can understand insights without extra explanation.",
    },
    {
      title: "Create More Professional Deliverables",
      description:
        "Turn raw metrics into polished reports that feel aligned with a modern, premium business operation.",
    },
    {
      title: "Keep Teams Aligned",
      description:
        "Share consistent, structured reporting across departments so everyone works from the same source of truth.",
    },
  ];

  const useCases = [
    {
      title: "For Founders & Leadership",
      description:
        "Prepare clean performance summaries for board reviews, strategic planning, and investor conversations.",
    },
    {
      title: "For Agencies & Consultants",
      description:
        "Deliver more polished, professional reports to clients without spending hours formatting decks manually.",
    },
    {
      title: "For Marketing & Sales Teams",
      description:
        "Share campaign performance, funnel movement, and business impact in a format teams can act on quickly.",
    },
    {
      title: "For Operations & Internal Teams",
      description:
        "Standardize internal reporting so progress, blockers, and opportunities are easier to communicate and track.",
    },
  ];

  return (
    <section className="w-full text-slate-900">
      {/* HERO */}
      <section id="overview" className="w-full pb-6 md:pb-8 scroll-mt-24">
        <div className={sectionCard}>
          <div className={subtleGlow} />
          <div className="relative z-10 text-center">
            <motion.div variants={fadeUp} initial="hidden" animate="show" custom={1}>
              <span className={pillClass}>Reporting & Delivery Layer</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-5 text-4xl md:text-6xl font-semibold leading-[1.02]"
            >
              Reports & Export{" "}
              <span className="bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] bg-clip-text text-transparent">
                Hub
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mx-auto mt-5 max-w-3xl text-base md:text-lg text-slate-600 leading-8"
            >
              Turn raw analytics into polished, shareable reporting that helps
              teams, stakeholders, and decision-makers move faster with clarity.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={4}
              className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button className="bg-[#B1123A] text-white px-7 py-3 rounded-xl shadow-[0_12px_35px_rgba(177,18,58,0.25)] hover:bg-[#94102f] transition">
                Get Started
              </button>
              <button className="border border-[#B1123A]/20 text-[#B1123A] px-7 py-3 rounded-xl hover:bg-[#B1123A]/5 transition">
                Book Demo
              </button>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={5}
              className="mt-10"
            >
              <div className="rounded-[28px] overflow-hidden border border-slate-200 shadow-[0_30px_90px_rgba(15,23,42,0.08)]">
                <img
                  src="/hero-dashImage2.png"
                  className="w-full"
                  alt="Reports and export hub preview"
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
          <div className="relative z-10 text-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              custom={1}
            >
              <span className={pillClass}>What This Product Solves</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-semibold">
                Transform analytics into reporting people can actually use
              </h2>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              custom={2}
              className="mx-auto mt-6 max-w-5xl space-y-5 text-base md:text-lg text-slate-600 leading-8 md:leading-9"
            >
              <p>
                Reports & Export Hub helps teams convert live analytics into
                structured, presentation-ready reports without relying on manual
                spreadsheets, decks, or disconnected tools.
              </p>
              <p>
                Instead of spending time formatting data for leadership, clients,
                or internal reviews, your team can generate clean, consistent
                reporting in far less time.
              </p>
              <p>
                It brings clarity, professionalism, and speed to the way modern
                teams communicate business performance.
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
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              custom={1}
              className="text-center"
            >
              <span className={pillClass}>Product Preview</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-semibold">
                Build cleaner, faster, and more shareable reporting workflows
              </h2>
              <p className="mx-auto mt-4 max-w-4xl text-base md:text-lg text-slate-600 leading-8">
                Create polished business summaries, export-ready reports, and
                structured stakeholder updates without extra reporting friction.
              </p>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
              <motion.div
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.15 }}
                custom={2}
                className="lg:col-span-2 rounded-[28px] border border-slate-200 bg-white p-3 shadow-[0_20px_60px_rgba(15,23,42,0.06)]"
              >
                <img
                  className="w-full rounded-2xl"
                  src="/hero-dashImage2.png"
                  alt="Reports dashboard"
                />
              </motion.div>

              <div className="space-y-4">
                {[
                  {
                    label: "Report Generation",
                    value: "1-click export",
                    sub: "Build polished summaries instantly",
                    subClass: "text-green-600",
                  },
                  {
                    label: "Executive Snapshot",
                    value: "Leadership-ready summaries",
                    sub: "Designed for faster decision communication",
                    subClass: "text-slate-600",
                    compact: true,
                  },
                  {
                    label: "Export Workflow",
                    value: "Faster reporting across teams",
                    sub: "Reduce repetitive formatting and manual prep",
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
                    <h3
                      className={`mt-2 font-semibold ${
                        item.compact ? "text-xl leading-snug" : "text-3xl"
                      }`}
                    >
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
            <div className="text-center">
              <span className={pillClass}>Key Capabilities</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-semibold">
                Built to make reporting faster, cleaner, and more professional
              </h2>
            </div>

            <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {keyFeatures.map((feature, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  custom={i + 1}
                  className="rounded-2xl border border-slate-200 p-6 hover:shadow-lg transition"
                >
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="mt-3 text-slate-600 leading-7">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="w-full py-8 md:py-10">
        <div className={sectionCard}>
          <div className={subtleGlow} />
          <div className="relative z-10 text-center">
            <span className={pillClass}>How It Works</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold">
              From live data to polished reporting in three steps
            </h2>

            <div className="mt-10 grid md:grid-cols-3 gap-6">
              {howItWorks.map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  custom={i + 1}
                  className="border rounded-2xl p-6"
                >
                  <span className="text-[#B1123A] font-semibold">{item.step}</span>
                  <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-slate-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="w-full py-8 md:py-10">
        <div className={sectionCard}>
          <div className={subtleGlow} />
          <div className="text-center">
            <span className={pillClass}>Benefits</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold">
              Better reporting means better communication and faster decisions
            </h2>
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {benefits.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                custom={i + 1}
                className="border rounded-2xl p-6"
              >
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-slate-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section id="use-cases" className="w-full py-8 md:py-10">
        <div className={sectionCard}>
          <div className={subtleGlow} />
          <div className="text-center">
            <span className={pillClass}>Use Cases</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold">
              Built for teams that need to present business performance clearly
            </h2>
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {useCases.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                custom={i + 1}
                className="border rounded-2xl p-6"
              >
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-slate-600">{item.description}</p>
              </motion.div>
            ))}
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

            <h2 className="mt-5 text-3xl md:text-5xl font-semibold leading-tight">
              Create reporting your team actually{" "}
              <span className="bg-gradient-to-r from-white via-[#F7D8E0] to-[#FFB3C5] bg-clip-text text-transparent">
                wants to use
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              Turn business performance into clean, structured, and shareable
              reporting built for teams, stakeholders, and smarter execution.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="bg-[#B1123A] text-white px-7 py-3 rounded-xl shadow-[0_12px_35px_rgba(177,18,58,0.28)] hover:bg-[#94102f] transition">
                Get Started
              </button>
              <button className="border border-white/12 bg-white/5 text-white px-7 py-3 rounded-xl hover:border-white/20 hover:bg-white/8 transition">
                Book Demo
              </button>
            </div>

            <p className="mt-5 text-sm text-slate-400">
              No credit card required • Faster reporting • Built for modern teams
            </p>
          </div>
        </motion.div>
      </section>
    </section>
  );
};

export default ReportsExportHub;