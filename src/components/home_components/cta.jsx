import React from "react";
import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section
      id="cta"
      className="relative overflow-hidden bg-gradient-to-b from-[#f8f8fa] via-white to-[#fff6f8] py-24 scroll-mt-34 select-none"
    >
      {/* Softer premium glow */}
      <div className="pointer-events-none absolute left-[-60px] top-10 h-64 w-64 rounded-full bg-[#B1123A]/8 blur-[90px]" />
      <div className="pointer-events-none absolute right-[-50px] bottom-0 h-72 w-72 rounded-full bg-[#FF2A5A]/6 blur-[95px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left Visual */}
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center"
        >
          <div className="relative w-full max-w-[620px]">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/70 bg-white p-4 shadow-[0_25px_70px_rgba(15,23,42,0.07)]">
              <img
                src="https://flowbite.s3.amazonaws.com/blocks/marketing-ui/cta/cta-dashboard-mockup.svg"
                alt="Chayan AI Labs dashboard preview"
                className="w-full rounded-[1.5rem] border border-slate-200/70 object-cover"
                draggable="false"
              />

              {/* Floating metric cards - static for performance */}
              <div className="absolute left-5 top-5 hidden rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-md sm:block">
                <p className="text-xs font-medium text-slate-500">
                  Business Visibility
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  +84% Insight Accuracy
                </p>
              </div>

              <div className="absolute bottom-5 right-5 hidden rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-md sm:block">
                <p className="text-xs font-medium text-slate-500">
                  Forecast Confidence
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900">
                  92.4% Confidence
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:text-left"
        >
          <span className="inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/5 px-4 py-1.5 text-sm font-medium uppercase tracking-[0.2em] text-[#B1123A]">
            Ready to Scale Smarter
          </span>

          <h2 className="mt-5 text-3xl font-bold leading-tight text-[#111827] sm:text-4xl lg:text-5xl">
            Turn Your Data Into{" "}
            <span className="bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] bg-clip-text text-transparent">
              Better Business Decisions
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg lg:mx-0">
            Get clearer reporting, uncover growth opportunities faster, and
            make smarter decisions with AI-powered business intelligence built
            for startups and modern teams.
          </p>

          {/* Cleaner premium benefit list */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "AI-powered business insights",
              "Clean dashboards and reporting",
              "Faster decision-making for teams",
              "Built for startups and growing businesses",
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-4 shadow-sm"
              >
                <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#8F0D2F] to-[#FF2A5A] shadow-[0_8px_18px_rgba(177,18,58,0.18)]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-3.5 w-3.5 text-white"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <p className="text-sm font-medium leading-6 text-slate-700">
                  {item}
                </p>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:items-start">
            <a
              href="#pricing"
              className="group inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_16px_38px_rgba(177,18,58,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_rgba(177,18,58,0.28)]"
            >
              Get Started
              <svg
                className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                />
              </svg>
            </a>

            <a
              href=""
              className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B1123A]/25 hover:text-[#B1123A] hover:shadow-md"
            >
              Learn More
            </a>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-slate-500">
            No complicated setup. No unnecessary dashboards. Just smarter
            business clarity built to help teams move faster.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;