import React from "react";
import { motion } from "framer-motion";

const AiPoweredInsights = () => {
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
      title: "AI-Generated Business Insights",
      description:
        "Automatically turn raw business data into clear, useful observations your team can actually act on.",
    },
    {
      title: "Anomaly Detection",
      description:
        "Identify unusual spikes, drops, and unexpected performance changes before they become larger business issues.",
    },
    {
      title: "Smart Opportunity Suggestions",
      description:
        "Highlight growth opportunities, underperforming segments, and patterns that deserve immediate attention.",
    },
    {
      title: "Natural Language Summaries",
      description:
        "Get executive-friendly summaries of your business performance without manually interpreting dashboards.",
    },
    {
      title: "Trend Interpretation",
      description:
        "Understand not just what changed, but why it matters and what it could mean for future decisions.",
    },
    {
      title: "Action-Oriented Recommendations",
      description:
        "Receive practical AI-led recommendations designed to help teams prioritize the next best move faster.",
    },
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Feed in Your Data",
      description:
        "Connect your reports, spreadsheets, dashboards, or internal metrics so the system can understand your business context.",
    },
    {
      step: "02",
      title: "AI Interprets Performance",
      description:
        "The platform analyzes trends, patterns, changes, and anomalies to generate contextual business intelligence.",
    },
    {
      step: "03",
      title: "Get Insights You Can Use",
      description:
        "Receive structured recommendations, summaries, and performance signals that help you make better decisions faster.",
    },
  ];

  const benefits = [
    {
      title: "Less Guesswork",
      description:
        "Replace intuition-heavy decisions with AI-backed insight that helps your team move with more confidence.",
    },
    {
      title: "Faster Strategic Thinking",
      description:
        "Skip hours of manual analysis and get directly to the insights that matter most for growth and performance.",
    },
    {
      title: "Better Team Alignment",
      description:
        "Give founders, operators, and decision-makers the same clear view of what’s happening and why it matters.",
    },
    {
      title: "Smarter Prioritization",
      description:
        "Know where to focus first by surfacing the signals, opportunities, and risks with the highest business impact.",
    },
  ];

  const useCases = [
    {
      title: "For Founders & Operators",
      description:
        "Get quick AI-generated business summaries that help you move faster without digging through reports manually.",
    },
    {
      title: "For Growth Teams",
      description:
        "Spot campaign shifts, performance changes, and emerging opportunities before they affect results at scale.",
    },
    {
      title: "For Sales & Revenue Teams",
      description:
        "Understand where conversion patterns, customer behavior, or deal movement may need attention or optimization.",
    },
    {
      title: "For Leadership & Strategy Teams",
      description:
        "Use intelligent summaries and recommendations to make planning, forecasting, and business reviews more informed.",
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
              <span className={pillClass}>AI Intelligence Layer</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-5 text-4xl font-semibold leading-[1.02] tracking-tight md:text-6xl"
            >
              AI-Powered{" "}
              <span className="bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] bg-clip-text text-transparent">
                Insights
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-600 md:text-lg"
            >
              Turn raw business performance into intelligent recommendations,
              opportunity signals, and executive-ready insights powered by AI.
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
              Built for founders, growth teams, and decision-makers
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
                  alt="AI Powered Insights Preview"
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
                Go beyond dashboards and understand what your data is really saying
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
                AI-Powered Insights helps teams move beyond static reporting by
                automatically interpreting trends, signals, and business changes
                hidden inside their data.
              </p>
              <p>
                Instead of manually reviewing dashboards and trying to figure
                out what matters, your team gets intelligent summaries,
                opportunity alerts, and contextual recommendations instantly.
              </p>
              <p>
                It acts like an always-on strategic analyst for your business —
                helping you see what changed, why it matters, and where to act next.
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
                Let AI explain what changed and what to do next
              </h2>
              <p className="mx-auto mt-4 max-w-4xl text-base leading-8 text-slate-600 md:text-lg">
                View business performance alongside AI-generated summaries,
                opportunity signals, and actionable recommendations in one place.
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
                  alt="AI insights dashboard"
                />
              </motion.div>

              <div className="space-y-4">
                {[
                  {
                    label: "AI Summary",
                    value: "Revenue increased due to stronger returning customer behavior",
                    sub: "Generated from recent performance patterns",
                    subClass: "text-slate-600",
                    compact: true,
                  },
                  {
                    label: "Opportunity Signal",
                    value: "3 high-impact areas",
                    sub: "Recommended for immediate optimization",
                    subClass: "text-green-600",
                  },
                  {
                    label: "Risk Alert",
                    value: "Customer churn trend detected",
                    sub: "Retention performance needs attention",
                    subClass: "text-amber-600",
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
                Built to surface meaning, not just metrics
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
                From raw data to AI-assisted business clarity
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
                Why teams use AI to accelerate decision-making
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
                Built for teams that need more than just reporting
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
              Let AI surface what your business{" "}
              <span className="bg-gradient-to-r from-white via-[#F7D8E0] to-[#FFB3C5] bg-clip-text text-transparent">
                should act on next
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              Replace manual interpretation with faster, clearer, and more
              actionable business intelligence powered by AI.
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
              No credit card required • Fast setup • Built for modern teams
            </p>
          </div>
        </motion.div>
      </section>
    </section>
  );
};

export default AiPoweredInsights;