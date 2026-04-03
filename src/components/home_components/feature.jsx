import React from "react";
import { motion } from "framer-motion";

const Feature = () => {
  return (
    <section
      id="features"
      className="relative py-24 px-4 bg-gradient-to-b from-[#09090C] via-[#101015] to-[#16161C] scroll-mt-34 select-none overflow-hidden"
    >
      {/* Premium background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[420px] h-[420px] bg-[#B1123A]/16 blur-[90px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[320px] h-[320px] bg-[#FF2A5A]/10 blur-[90px] rounded-full pointer-events-none" />
      <div className="absolute top-20 left-10 w-[220px] h-[220px] bg-[#D61F4A]/8 blur-[70px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14 max-w-3xl mx-auto"
        >
          <span className="inline-flex items-center rounded-full border border-[#FF4D73]/25 bg-[#B1123A]/12 px-4 py-1.5 text-sm font-medium tracking-[0.2em] uppercase text-[#FF5C7D] shadow-[0_8px_30px_rgba(177,18,58,0.12)]">
            Features
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-white">
            Everything You Need to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F8FAFC] via-[#D7DCE3] to-[#8D96A7]">
              Understand Your Business
            </span>
          </h2>

          <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
            Track performance, uncover market trends, and gain AI-powered
            intelligence designed to help startups and growing businesses move
            faster with confidence.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="flex flex-col gap-6">
          {/* Row 1 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col md:flex-row gap-6"
          >
            {/* Card 1 */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group md:w-[60%] md:h-64 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.03] p-6 flex flex-col md:flex-row gap-5 hover:border-[#FF4D73]/35 hover:shadow-[0_22px_60px_rgba(177,18,58,0.10)] cursor-pointer"
            >
              <div className="w-full h-52 md:h-full md:w-[45%] rounded-2xl border border-white/10 overflow-hidden shrink-0 bg-black/20">
                <img
                  src="https://assets.prebuiltui.com/images/components/feature-sections/feature-workspace-img.png"
                  alt="Smart dashboards"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="eager"
                  draggable="false"
                />
              </div>

              <div className="flex flex-col justify-center">
                <div className="size-12 bg-gradient-to-br from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] rounded-2xl flex items-center justify-center mb-5 shadow-[0_10px_30px_rgba(177,18,58,0.25)]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 3H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1m11 0h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1m0 11h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1M9 14H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1"
                      stroke="#ffffff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug group-hover:text-[#FFD8E2] transition-colors duration-300">
                  Smart Dashboards
                </h3>

                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed max-w-xl">
                  Visualize revenue, KPIs, customer activity, and operational
                  performance through clean dashboards built for faster business
                  decisions.
                </p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group md:w-[40%] rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.03] px-6 py-7 hover:border-[#FF4D73]/35 hover:shadow-[0_22px_60px_rgba(177,18,58,0.10)] cursor-pointer"
            >
              <div className="size-12 bg-gradient-to-br from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] rounded-2xl flex items-center justify-center mb-5 shadow-[0_10px_30px_rgba(177,18,58,0.25)]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="m9 12 2 2 4-4"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug group-hover:text-[#FFD8E2] transition-colors duration-300">
                AI-Powered Insights
              </h3>

              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                Turn raw business data into patterns, signals, and
                recommendations that help your team move with more confidence.
              </p>
            </motion.div>
          </motion.div>

          {/* Row 2 */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{
              duration: 0.55,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col md:flex-row gap-6"
          >
            {/* Card 3 */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group md:w-[40%] rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.03] px-6 py-7 hover:border-[#FF4D73]/35 hover:shadow-[0_22px_60px_rgba(177,18,58,0.10)] cursor-pointer"
            >
              <div className="size-12 bg-gradient-to-br from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] rounded-2xl flex items-center justify-center mb-5 shadow-[0_10px_30px_rgba(177,18,58,0.25)]">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9.671 4.134a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.83A2.34 2.34 0 0 1 6.35 6.048a2.34 2.34 0 0 0 3.319-1.915"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6"
                    stroke="#ffffff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug group-hover:text-[#FFD8E2] transition-colors duration-300">
                Market Trend Analysis
              </h3>

              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                Identify shifts in demand, customer behavior, and emerging
                opportunities before they impact your growth.
              </p>
            </motion.div>

            {/* Card 4 */}
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="group md:w-[60%] md:h-64 rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.03] p-6 flex flex-col md:flex-row gap-5 hover:border-[#FF4D73]/35 hover:shadow-[0_22px_60px_rgba(177,18,58,0.10)] cursor-pointer"
            >
              <div className="w-full h-52 md:h-full md:w-[45%] rounded-2xl border border-white/10 overflow-hidden shrink-0 bg-black/20">
                <img
                  src="https://assets.prebuiltui.com/images/components/feature-sections/feature-minimal-office-img.png"
                  alt="Growing business analytics"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  loading="eager"
                  draggable="false"
                />
              </div>

              <div className="flex flex-col justify-center">
                <div className="size-12 bg-gradient-to-br from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] rounded-2xl flex items-center justify-center mb-5 shadow-[0_10px_30px_rgba(177,18,58,0.25)]">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M9 3H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2m-2 8v4a2 2 0 0 0 2 2h4m6-4h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2"
                      stroke="#ffffff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-white leading-snug group-hover:text-[#FFD8E2] transition-colors duration-300">
                  Built for Growing Businesses
                </h3>

                <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed max-w-xl">
                  Designed for startups and small businesses that need faster
                  reporting, cleaner visibility, and smarter decision support.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Feature;