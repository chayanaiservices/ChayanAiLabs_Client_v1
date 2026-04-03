import React from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const smoothEase = [0.22, 1, 0.36, 1];

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
};

const steps = [
  {
    number: "01",
    title: "Understand your business goals",
    description:
      "Start by identifying the outcomes you want to improve — revenue visibility, customer insights, sales performance, forecasting, or reporting efficiency.",
  },
  {
    number: "02",
    title: "Choose the right product module",
    description:
      "Explore the Chayan AI Labs product suite and begin with the module that best matches your current business needs and growth stage.",
  },
  {
    number: "03",
    title: "Connect your workflow",
    description:
      "Set up your internal processes, reporting flow, and business inputs so your analytics and AI insights are aligned with real decision-making.",
  },
  {
    number: "04",
    title: "Turn insights into action",
    description:
      "Use dashboards, trends, customer analytics, and forecasting outputs to make smarter operational, marketing, and growth decisions.",
  },
];

const modules = [
  {
    title: "Business Analytics Dashboard",
    description:
      "Get a centralized view of KPIs, performance metrics, and business health.",
    href: "/docs/business-analytics-dashboard",
  },
  {
    title: "AI-Powered Insights",
    description:
      "Turn raw data into actionable recommendations and decision-ready intelligence.",
    href: "/docs/ai-powered-insights",
  },
  {
    title: "Customer & Sales Analytics",
    description:
      "Understand customer behavior, revenue patterns, and sales performance.",
    href: "/docs/customer-sales-analytics",
  },
  {
    title: "Forecasting & Predictions",
    description:
      "Plan ahead with forward-looking business projections and growth forecasting.",
    href: "/docs/forecasting-predictions",
  },
];

const bestPractices = [
  "Start with one primary business objective instead of trying to analyze everything at once.",
  "Use dashboards and reports regularly so your data becomes part of your decision workflow.",
  "Prioritize insights that affect revenue, customer retention, and operational efficiency first.",
  "Expand into additional modules as your team becomes comfortable with the platform.",
];

const GettingStarted = () => {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: smoothEase }}
      className="relative"
    >
      {/* Soft Background Glow */}
      <div className="pointer-events-none absolute left-0 top-0 h-40 w-40 rounded-full bg-[#B1123A]/6 blur-[85px]" />
      <div className="pointer-events-none absolute right-0 top-20 h-44 w-44 rounded-full bg-[#FF2A5A]/5 blur-[95px]" />

      <div className="relative z-10 space-y-8 sm:space-y-10">
        {/* HERO */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.55, ease: smoothEase }}
          className="rounded-[30px] border border-slate-200/70 bg-white px-6 py-8 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:px-8 sm:py-10 lg:px-10"
        >
          <span className="inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/5 px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#B1123A]">
            Getting Started
          </span>

          <h1 className="mt-5 max-w-4xl text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
            Start using{" "}
            <span className="bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#D61F4A] bg-clip-text text-transparent">
              Chayan AI Labs
            </span>{" "}
            with clarity and confidence
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
            Chayan AI Labs helps businesses transform raw operational data into
            clear insights, smarter reporting, and more confident decision-making.
            This guide will help you understand where to begin and how to get
            value from the platform quickly.
          </p>
        </motion.section>

        {/* WHAT THIS PLATFORM HELPS YOU DO */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.58, delay: 0.04, ease: smoothEase }}
          className="rounded-[30px] border border-slate-200/70 bg-white px-6 py-8 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:px-8 sm:py-10 lg:px-10"
        >
          <div className="mb-6">
            <span className="inline-flex items-center rounded-full border border-[#B1123A]/15 bg-[#B1123A]/5 px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[#B1123A]">
              Platform Overview
            </span>

            <h2 className="mt-4 text-2xl font-semibold text-slate-900 sm:text-3xl">
              What you can do with Chayan AI Labs
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {[
              "Track KPIs and business performance in one place",
              "Generate AI-powered insights from operational data",
              "Understand customer and sales behavior more clearly",
              "Discover market patterns and growth opportunities",
              "Build reporting workflows that are easier to share and act on",
              "Use forecasting to plan with more confidence",
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/70 bg-slate-50/70 px-5 py-4 text-sm leading-7 text-slate-700 sm:text-[15px]"
              >
                {item}
              </div>
            ))}
          </div>
        </motion.section>

        {/* QUICK START STEPS */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.08, ease: smoothEase }}
          className="rounded-[30px] border border-slate-200/70 bg-white px-6 py-8 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:px-8 sm:py-10 lg:px-10"
        >
          <div className="mb-8">
            <span className="inline-flex items-center rounded-full border border-[#B1123A]/15 bg-[#B1123A]/5 px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[#B1123A]">
              Quick Start
            </span>

            <h2 className="mt-4 text-2xl font-semibold text-slate-900 sm:text-3xl">
              A simple way to begin
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-[15px]">
              You do not need to use every feature at once. The best way to
              start is to focus on one business priority, one workflow, and one
              product area first.
            </p>
          </div>

          <div className="space-y-4">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.1 + index * 0.05,
                  ease: smoothEase,
                }}
                className="group rounded-[26px] border border-slate-200/70 bg-slate-50/70 px-5 py-5 transition-all duration-300 hover:border-[#B1123A]/20 hover:bg-white hover:shadow-[0_10px_30px_rgba(177,18,58,0.06)] sm:px-6"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#B1123A]/15 bg-[#B1123A]/6 text-sm font-semibold text-[#B1123A]">
                    {step.number}
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-[15px]">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* RECOMMENDED MODULES */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.62, delay: 0.12, ease: smoothEase }}
          className="rounded-[30px] border border-slate-200/70 bg-white px-6 py-8 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:px-8 sm:py-10 lg:px-10"
        >
          <div className="mb-8">
            <span className="inline-flex items-center rounded-full border border-[#B1123A]/15 bg-[#B1123A]/5 px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[#B1123A]">
              Recommended Start Points
            </span>

            <h2 className="mt-4 text-2xl font-semibold text-slate-900 sm:text-3xl">
              Best modules to explore first
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-[15px]">
              If you are new to the platform, these are the best areas to begin
              with first for the fastest business value.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {modules.map((item, index) => (
              <motion.a
                key={item.title}
                href={item.href}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.12 + index * 0.04,
                  ease: smoothEase,
                }}
                className="group rounded-[26px] border border-slate-200/70 bg-slate-50/70 px-5 py-5 transition-all duration-300 hover:-translate-y-[1px] hover:border-[#B1123A]/20 hover:bg-white hover:shadow-[0_12px_35px_rgba(177,18,58,0.07)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold text-slate-900 transition-colors duration-300 group-hover:text-[#B1123A]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-slate-600 sm:text-[15px]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-0.5 shrink-0 rounded-xl border border-slate-200 bg-white p-3 transition-all duration-300 group-hover:border-[#B1123A]/20 group-hover:bg-[#B1123A]/5">
                    <svg
                      className="size-5 text-slate-500 transition-all duration-300 group-hover:-translate-y-[2px] group-hover:translate-x-[2px] group-hover:text-[#B1123A]"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 17 17 7M17 7H8m9 0v9"
                      />
                    </svg>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.section>

        {/* BEST PRACTICES */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.64, delay: 0.16, ease: smoothEase }}
          className="rounded-[30px] border border-slate-200/70 bg-white px-6 py-8 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:px-8 sm:py-10 lg:px-10"
        >
          <div className="mb-6">
            <span className="inline-flex items-center rounded-full border border-[#B1123A]/15 bg-[#B1123A]/5 px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-[#B1123A]">
              Best Practices
            </span>

            <h2 className="mt-4 text-2xl font-semibold text-slate-900 sm:text-3xl">
              How to get the most value early
            </h2>
          </div>

          <div className="space-y-3">
            {bestPractices.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/70 bg-slate-50/70 px-5 py-4 text-sm leading-7 text-slate-700 sm:text-[15px]"
              >
                {item}
              </div>
            ))}
          </div>
        </motion.section>

        {/* FINAL CTA */}
        <motion.section
          {...fadeUp}
          transition={{ duration: 0.68, delay: 0.2, ease: smoothEase }}
          className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#0F1117] via-[#17131C] to-[#1D1319] px-6 py-8 text-white shadow-[0_20px_60px_rgba(15,23,42,0.16)] sm:px-8 sm:py-10 lg:px-10"
        >
          <div className="pointer-events-none absolute -left-10 top-0 h-40 w-40 rounded-full bg-[#B1123A]/20 blur-[90px]" />
          <div className="pointer-events-none absolute right-0 top-10 h-44 w-44 rounded-full bg-[#FF2A5A]/15 blur-[100px]" />

          <div className="relative z-10">
            <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase text-white/75">
              Start Exploring
            </span>

            <h2 className="mt-5 max-w-3xl text-2xl font-semibold sm:text-3xl lg:text-[2rem]">
              Ready to explore the platform in more detail?
            </h2>

            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-[15px]">
              Continue into the product documentation to understand each module,
              capability, and workflow more deeply.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="/docs"
                className="inline-flex items-center rounded-xl bg-gradient-to-r from-[#8F0D2F] to-[#B1123A] px-6 py-3.5 text-sm font-medium text-white shadow-[0_12px_30px_rgba(177,18,58,0.20)] transition-all duration-300 hover:-translate-y-[1px] hover:from-[#7A0B28] hover:to-[#D61F4A]"
              >
                Explore Documentation
              </a>

              <a
                href="/docs/business-analytics-dashboard"
                className="inline-flex items-center rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-medium text-white/90 transition-all duration-300 hover:bg-white/10"
              >
                View Product Docs
              </a>
            </div>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default GettingStarted;