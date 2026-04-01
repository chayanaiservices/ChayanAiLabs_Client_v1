import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Hero = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const smoothEase = [0.22, 1, 0.36, 1];

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[url('https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/hero/bg-with-grid.png')] bg-cover bg-center bg-no-repeat text-slate-800 select-none"
    >
      {/* Static Background Glow */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-[#B1123A]/8 blur-[95px] rounded-full pointer-events-none" />
      <div className="absolute top-28 right-10 w-72 h-72 bg-[#FF2A5A]/6 blur-[105px] rounded-full pointer-events-none" />

      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: smoothEase }}
        className={`relative z-50 flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 py-4 border-b transition-colors duration-300 ${
          isMenuOpen
            ? "border-slate-200/60 bg-white/95"
            : "border-slate-200/70 bg-white/90"
        }`}
      >
        {/* Logo */}
        <a href="#home" className="shrink-0">
          <img
            className="h-9 sm:h-10 w-auto object-contain"
            src="/logo.png"
            alt="logo"
            draggable="false"
          />
        </a>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex items-center gap-8 font-medium text-[15px] text-slate-700">
          <li>
            <a
              href="#home"
              className="hover:text-[#B1123A] transition-colors duration-300"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#features"
              className="hover:text-[#B1123A] transition-colors duration-300"
            >
              Features
            </a>
          </li>
          <li>
            <a
              href="#products"
              className="hover:text-[#B1123A] transition-colors duration-300"
            >
              Products
            </a>
          </li>
          <li>
            <a
              href="#how-it-works"
              className="hover:text-[#B1123A] transition-colors duration-300"
            >
              How It Works
            </a>
          </li>
          <li>
            <a
              href="#trust"
              className="hover:text-[#B1123A] transition-colors duration-300"
            >
              Why Choose Us
            </a>
          </li>
          <li>
            <a
              href="#pricing"
              className="hover:text-[#B1123A] transition-colors duration-300"
            >
              Pricing
            </a>
          </li>
          <li>
            <a
              href="#faqs"
              className="hover:text-[#B1123A] transition-colors duration-300"
            >
              FAQs
            </a>
          </li>
        </ul>

        {/* Desktop CTA */}
        <button className="hidden lg:inline-flex px-6 py-3 text-white bg-gradient-to-r from-[#8F0D2F] to-[#B1123A] hover:from-[#7A0B28] hover:to-[#D61F4A] transition-all duration-300 rounded-full shadow-[0_12px_30px_rgba(177,18,58,0.22)] hover:shadow-[0_16px_40px_rgba(177,18,58,0.30)] font-medium">
          Get Started
        </button>

        {/* Mobile / Tablet Hamburger */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="lg:hidden inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm hover:shadow-md transition"
          aria-label="Open menu"
        >
          <svg
            className="size-6 text-slate-700"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </motion.nav>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[100] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <div
              className="absolute inset-0 bg-white/70"
              onClick={() => setIsMenuOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: smoothEase }}
              className="absolute top-0 right-0 h-full w-[84%] max-w-[360px] bg-white border-l border-[#B1123A]/10 shadow-[0_25px_70px_rgba(15,23,42,0.10)]"
            >
              <div className="absolute top-10 right-0 w-36 h-36 bg-[#B1123A]/8 blur-[80px] rounded-full pointer-events-none" />
              <div className="absolute bottom-16 left-0 w-28 h-28 bg-[#FF2A5A]/6 blur-[70px] rounded-full pointer-events-none" />

              <div className="relative z-10 flex items-center justify-between px-5 py-5 border-b border-slate-200 bg-white">
                <img
                  className="h-8 w-auto object-contain"
                  src="/logo.png"
                  alt="logo"
                  draggable="false"
                />
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-xl p-2 hover:bg-slate-100 transition"
                  aria-label="Close menu"
                >
                  <svg
                    className="size-6 text-slate-700"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <div className="relative z-10 flex flex-col justify-between h-[calc(100%-73px)] px-6 py-8">
                <ul className="flex flex-col gap-5 text-slate-700 font-medium text-[16px]">
                  <li>
                    <a
                      href="#home"
                      onClick={() => setIsMenuOpen(false)}
                      className="block hover:text-[#B1123A] transition"
                    >
                      Home
                    </a>
                  </li>
                  <li>
                    <a
                      href="#features"
                      onClick={() => setIsMenuOpen(false)}
                      className="block hover:text-[#B1123A] transition"
                    >
                      Features
                    </a>
                  </li>
                  <li>
                    <a
                      href="#products"
                      onClick={() => setIsMenuOpen(false)}
                      className="block hover:text-[#B1123A] transition"
                    >
                      Products
                    </a>
                  </li>
                  <li>
                    <a
                      href="#how-it-works"
                      onClick={() => setIsMenuOpen(false)}
                      className="block hover:text-[#B1123A] transition"
                    >
                      How It Works
                    </a>
                  </li>
                  <li>
                    <a
                      href="#pricing"
                      onClick={() => setIsMenuOpen(false)}
                      className="block hover:text-[#B1123A] transition"
                    >
                      Pricing
                    </a>
                  </li>
                  <li>
                    <a
                      href="#faqs"
                      onClick={() => setIsMenuOpen(false)}
                      className="block hover:text-[#B1123A] transition"
                    >
                      FAQs
                    </a>
                  </li>
                </ul>

                <div className="pt-10">
                  <button className="w-full px-6 py-3.5 text-white bg-gradient-to-r from-[#8F0D2F] to-[#B1123A] hover:from-[#7A0B28] hover:to-[#D61F4A] transition-all duration-300 rounded-full shadow-[0_12px_30px_rgba(177,18,58,0.22)] font-medium">
                    Get Started
                  </button>

                  <p className="mt-4 text-sm text-slate-500 text-center leading-relaxed">
                    AI-powered analytics for startups and growing businesses.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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