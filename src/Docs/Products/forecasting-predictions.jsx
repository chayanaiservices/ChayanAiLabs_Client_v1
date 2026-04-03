import React from "react";
import { motion } from "framer-motion";

const ForecastingPredictions = () => {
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
      title: "Revenue Forecasting",
      description:
        "Estimate future revenue movement based on historical performance, business momentum, and emerging trends.",
    },
    {
      title: "Demand Prediction",
      description:
        "Anticipate shifts in product, customer, or market demand before they become operational challenges.",
    },
    {
      title: "Trend-Based Business Signals",
      description:
        "Use forward-looking trend analysis to identify opportunities, slowdowns, and performance risks early.",
    },
    {
      title: "Scenario Planning",
      description:
        "Compare likely business outcomes across different growth assumptions, market conditions, and performance paths.",
    },
    {
      title: "Operational Planning Insights",
      description:
        "Support smarter planning for sales, inventory, budgeting, hiring, and strategic execution.",
    },
    {
      title: "Predictive Decision Support",
      description:
        "Move beyond reporting what happened and start making decisions based on what is likely to happen next.",
    },
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Analyze Historical Data",
      description:
        "The system evaluates past business performance, growth patterns, and movement across key business metrics.",
    },
    {
      step: "02",
      title: "Generate Predictive Models",
      description:
        "AI-powered forecasting identifies likely future patterns, signals, and performance trajectories.",
    },
    {
      step: "03",
      title: "Plan with More Confidence",
      description:
        "Use predictive outputs to guide smarter decisions across growth, operations, strategy, and execution.",
    },
  ];

  const benefits = [
    {
      title: "Plan Ahead with More Confidence",
      description:
        "Reduce uncertainty by making decisions based on projected movement rather than reacting too late.",
    },
    {
      title: "Spot Opportunities Earlier",
      description:
        "Identify growth patterns, demand shifts, and performance upside before they become obvious.",
    },
    {
      title: "Reduce Business Blind Spots",
      description:
        "Catch future risks, slowdowns, and weak signals before they impact operations or revenue.",
    },
    {
      title: "Improve Strategic Decision-Making",
      description:
        "Support better budgeting, growth planning, and execution with more forward-looking visibility.",
    },
  ];

  const useCases = [
    {
      title: "For Startup Founders",
      description:
        "Forecast growth, revenue movement, and future business performance to make stronger strategic bets.",
    },
    {
      title: "For Ecommerce Brands",
      description:
        "Predict customer demand, revenue patterns, and sales movement to improve planning and inventory readiness.",
    },
    {
      title: "For Sales & Revenue Teams",
      description:
        "Estimate pipeline performance, likely revenue outcomes, and future sales movement more effectively.",
    },
    {
      title: "For Operations & Planning Teams",
      description:
        "Support smarter planning across budgeting, staffing, forecasting cycles, and operational execution.",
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
              <span className={pillClass}>Predictive Intelligence Engine</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-5 text-4xl md:text-6xl font-semibold leading-[1.02]"
            >
              Forecasting &{" "}
              <span className="bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] bg-clip-text text-transparent">
                Predictions
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mx-auto mt-5 max-w-3xl text-base md:text-lg text-slate-600 leading-8"
            >
              Anticipate what’s likely to happen next with predictive insights
              designed to improve planning, reduce uncertainty, and support
              smarter business decisions.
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
                  alt="Forecasting and predictions dashboard preview"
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
                Move from reactive reporting to proactive business planning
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
                Forecasting & Predictions helps businesses move beyond looking at
                what already happened and start planning around what is likely to
                happen next.
              </p>
              <p>
                By combining historical performance with predictive business
                intelligence, teams can estimate future trends, demand movement,
                and likely performance outcomes with greater clarity.
              </p>
              <p>
                It creates a more forward-looking operating model for companies
                that want to plan with speed, confidence, and less uncertainty.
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
                See future business movement before it becomes obvious
              </h2>
              <p className="mx-auto mt-4 max-w-4xl text-base md:text-lg text-slate-600 leading-8">
                Visualize projected outcomes, demand movement, and performance
                direction with predictive clarity designed for better planning.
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
                  alt="Forecasting dashboard"
                />
              </motion.div>

              <div className="space-y-4">
                {[
                  {
                    label: "Projected Revenue",
                    value: "₹12.6L",
                    sub: "Expected next 30 days",
                    subClass: "text-green-600",
                  },
                  {
                    label: "Demand Outlook",
                    value: "High growth segment detected",
                    sub: "Based on recent trend acceleration",
                    subClass: "text-slate-600",
                    compact: true,
                  },
                  {
                    label: "Forecast Confidence",
                    value: "Planning visibility improved",
                    sub: "Stronger forward decision support",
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
                Built to help teams plan smarter and move earlier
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
              From historical performance to predictive business visibility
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
              Better forecasting creates stronger strategic control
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
              Built for teams that need to make smarter future-facing decisions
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
              Start planning with more{" "}
              <span className="bg-gradient-to-r from-white via-[#F7D8E0] to-[#FFB3C5] bg-clip-text text-transparent">
                predictive confidence
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              Replace reactive decision-making with forward-looking visibility
              designed to help your team move earlier, smarter, and with more
              confidence.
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
              No credit card required • Smarter planning • Built for growth teams
            </p>
          </div>
        </motion.div>
      </section>
    </section>
  );
};

export default ForecastingPredictions;