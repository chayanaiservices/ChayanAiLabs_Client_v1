import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  const smoothEase = [0.22, 1, 0.36, 1];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/bg-with-grid.png')] bg-cover bg-center bg-no-repeat text-slate-800 select-none"
    >
      {/* Static Background Glow */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#B1123A]/8 blur-[95px] rounded-full pointer-events-none" />
      <div className="absolute top-28 right-10 w-72 h-72 bg-[#FF2A5A]/6 blur-[105px] rounded-full pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-14 lg:gap-10 px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 pt-14 md:pt-20 lg:pt-24 pb-24 md:pb-28 lg:pb-32">
        {/* Left Content */}
        <motion.div
          className="w-full md:w-1/2 max-md:text-center"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.18, ease: smoothEase }}
        >
          <span className="inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/5 px-4 py-1.5 text-sm font-medium tracking-[0.2em] uppercase text-[#B1123A]">
            AI-Powered Business Intelligence
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-slate-900 max-w-3xl">
            Turn Your Business Data Into{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#D61F4A]">
              Smarter Decisions
            </span>
          </h1>

          <p className="text-base sm:text-lg max-w-xl mt-6 text-slate-600 leading-8 max-md:mx-auto">
            Analyze performance, track KPIs, and uncover market trends with an
            AI-powered analytics platform built for startups and small
            businesses.
          </p>

          <div className="flex items-center gap-4 mt-8 max-md:justify-center flex-wrap">
            <button
              className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#8F0D2F] to-[#D61F4A] hover:from-[#7A0B28] hover:to-[#B1123A] text-white active:scale-95 transition-all duration-300 shadow-[0_12px_30px_rgba(177,18,58,0.20)] hover:shadow-[0_18px_40px_rgba(177,18,58,0.28)] font-medium"
              type="button"
            >
              Get Started
            </button>

            <a
              href="#products"
              className="px-6 py-3.5 rounded-xl bg-white text-[#B1123A] border border-[#B1123A]/15 flex items-center gap-2 hover:bg-[#B1123A]/5 active:scale-95 transition-all duration-300 shadow-sm hover:shadow-md font-medium"
            >
              <span>Our Products</span>
            </a>
          </div>

          <div className="flex items-center mt-10 max-md:justify-center max-md:flex-col max-md:gap-3">
            <div className="flex -space-x-3.5 pr-4 max-md:pr-0">
              <img
                src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200"
                alt="user"
                className="size-10 border-2 border-white rounded-full object-cover shadow-sm"
                draggable="false"
              />
              <img
                src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200"
                alt="user"
                className="size-10 border-2 border-white rounded-full object-cover shadow-sm"
                draggable="false"
              />
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&h=200&auto=format&fit=crop"
                alt="user"
                className="size-10 border-2 border-white rounded-full object-cover shadow-sm"
                draggable="false"
              />
              <img
                src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60"
                alt="user"
                className="size-10 border-2 border-white rounded-full object-cover shadow-sm"
                draggable="false"
              />
              <img
                src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60"
                alt="user"
                className="size-10 border-2 border-white rounded-full object-cover shadow-sm"
                draggable="false"
              />
            </div>

            <p className="text-sm sm:text-base text-slate-500 text-center md:text-left">
              ⭐ <span className="font-semibold text-slate-700">5.0</span> • Used
              by 1,000+ people
            </p>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="w-full md:w-1/2 flex justify-center"
          initial={{ opacity: 0, scale: 0.985, x: 10 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.05, delay: 0.26, ease: smoothEase }}
        >
          <div className="relative w-full max-w-[560px]">
            <div className="absolute inset-0 bg-[#B1123A]/10 blur-[85px] rounded-full pointer-events-none" />
            <img
              className="relative z-10 w-full h-auto object-contain drop-shadow-[0_24px_60px_rgba(15,23,42,0.12)]"
              src="dataservices.png"
              alt="Hero"
              draggable="false"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;