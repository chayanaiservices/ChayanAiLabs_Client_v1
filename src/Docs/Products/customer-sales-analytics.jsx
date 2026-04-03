import React from "react";
import { motion } from "framer-motion";

const CustomerSalesAnalytics = () => {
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
      title: "Sales Funnel Visibility",
      description:
        "Track how users move from awareness to purchase with full funnel clarity across every stage.",
    },
    {
      title: "Conversion Rate Insights",
      description:
        "Understand where users drop off, where they convert, and how to optimize every step of the journey.",
    },
    {
      title: "Customer Behavior Tracking",
      description:
        "Analyze how users interact with your product, content, and offers across the entire lifecycle.",
    },
    {
      title: "Revenue Breakdown Analysis",
      description:
        "Break down revenue by channels, products, segments, and customer types for deeper clarity.",
    },
    {
      title: "Retention & Repeat Purchase Insights",
      description:
        "Track returning customers, loyalty patterns, and long-term value drivers across your business.",
    },
    {
      title: "Customer Segmentation",
      description:
        "Group customers based on behavior, value, and engagement to personalize growth strategies.",
    },
  ];

  const howItWorks = [
    {
      step: "01",
      title: "Capture Customer Interactions",
      description:
        "Collect data across touchpoints including traffic, engagement, conversions, and purchase activity.",
    },
    {
      step: "02",
      title: "Map the Customer Journey",
      description:
        "Visualize how users move through your funnel — from discovery to conversion and retention.",
    },
    {
      step: "03",
      title: "Optimize for Growth",
      description:
        "Identify bottlenecks, improve conversion points, and refine strategies to maximize revenue impact.",
    },
  ];

  const benefits = [
    {
      title: "Increase Conversion Rates",
      description:
        "Identify drop-offs and friction points to improve how users move through your sales funnel.",
    },
    {
      title: "Maximize Customer Lifetime Value",
      description:
        "Understand retention patterns and repeat behavior to grow long-term revenue per customer.",
    },
    {
      title: "Make Data-Driven Growth Decisions",
      description:
        "Replace guesswork with clear insights on what drives conversions, engagement, and revenue.",
    },
    {
      title: "Improve Marketing ROI",
      description:
        "Understand which channels, campaigns, and segments are actually driving meaningful results.",
    },
  ];

  const useCases = [
    {
      title: "For Founders & Growth Teams",
      description:
        "Track revenue performance, funnel health, and customer behavior to make faster growth decisions.",
    },
    {
      title: "For Marketing Teams",
      description:
        "Measure campaign performance, optimize conversion paths, and improve acquisition efficiency.",
    },
    {
      title: "For Sales Teams",
      description:
        "Understand lead quality, conversion patterns, and where deals are won or lost.",
    },
    {
      title: "For Ecommerce Businesses",
      description:
        "Track product performance, cart behavior, repeat purchases, and revenue drivers in one place.",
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
              <span className={pillClass}>Revenue Intelligence Layer</span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={2}
              className="mt-5 text-4xl md:text-6xl font-semibold leading-[1.02]"
            >
              Customer & Sales{" "}
              <span className="bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] bg-clip-text text-transparent">
                Analytics
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={3}
              className="mx-auto mt-5 max-w-3xl text-base md:text-lg text-slate-600 leading-8"
            >
              Understand how customers move, convert, and generate revenue across
              your business — from first touch to repeat purchase.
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
                  alt="Customer analytics dashboard"
                />
              </div>
            </motion.div>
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
                Built to optimize every stage of your revenue journey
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
              From customer interaction to revenue optimization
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
              Turn customer data into measurable growth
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
              Built for teams driving revenue growth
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
    </section>
  );
};

export default CustomerSalesAnalytics;