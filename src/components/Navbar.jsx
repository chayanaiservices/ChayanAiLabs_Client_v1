import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const productLinks = [
  { title: "Business Analytics Dashboard", href: "/docs/business-analytics-dashboard" },
  { title: "AI-Powered Insights", href: "/docs/ai-powered-insights" },
  { title: "Market Trend Intelligence", href: "/docs/market-trend-intelligence" },
  { title: "Customer & Sales Analytics", href: "/docs/customer-sales-analytics" },
  { title: "Reports & Export Hub", href: "/docs/reports-export-hub" },
  { title: "Forecasting & Predictions", href: "/docs/forecasting-predictions" },
];

const smoothEase = [0.22, 1, 0.36, 1];

const Navbar = () => {
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  return (
    <motion.nav
      key={location.pathname}
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl"
    >
      <div className="relative mx-auto flex h-[78px] max-w-[1600px] items-center px-4 sm:px-6 lg:px-10 xl:px-16">

        {/* LEFT - LOGO */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: smoothEase }}
          className="z-20 flex w-full lg:w-1/4 items-center"
        >
          <a href="/" className="inline-flex items-center">
            <img
              src="/logo.png"
              alt="Chayan AI Labs"
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 hover:scale-[1.01]"
            />
          </a>
        </motion.div>

        {/* CENTER - DESKTOP NAV */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14, ease: smoothEase }}
          className="hidden lg:flex absolute left-1/2 -translate-x-1/2 items-center"
        >
          <ul className="flex items-center gap-2 rounded-full border border-slate-200/70 bg-white/75 px-2 py-2 shadow-[0_10px_30px_rgba(15,23,42,0.05)] backdrop-blur-md">

            {/* Home */}
            <li>
              <a
                href="/"
                className="rounded-full px-5 py-2.5 text-[15px] font-medium text-slate-700 transition-all duration-300 hover:bg-[#B1123A]/6 hover:text-[#B1123A]"
              >
                Home
              </a>
            </li>

            {/* Documentation */}
            <li>
              <a
                href="/docs"
                className="rounded-full px-5 py-2.5 text-[15px] font-medium text-slate-700 transition-all duration-300 hover:bg-[#B1123A]/6 hover:text-[#B1123A]"
              >
                Documentation
              </a>
            </li>

            {/* Products Dropdown */}
            <li className="relative">
              <button
                onClick={() => setProductsOpen(!productsOpen)}
                className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-medium text-slate-700 transition-all duration-300 hover:bg-[#B1123A]/6 hover:text-[#B1123A]"
              >
                Products
                <svg
                  className={`size-4 transition-transform duration-300 ${productsOpen ? "rotate-180" : ""
                    }`}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m6 9 6 6 6-6"
                  />
                </svg>
              </button>

              {/* Dropdown */}
              <div
                className={`absolute left-1/2 top-[calc(100%+14px)] w-[340px] -translate-x-1/2 rounded-3xl border border-slate-200/80 bg-white/95 p-2 shadow-[0_22px_70px_rgba(15,23,42,0.10)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${productsOpen
                    ? "pointer-events-auto visible translate-y-0 opacity-100"
                    : "pointer-events-none invisible -translate-y-2 opacity-0"
                  }`}
              >
                <div className="pointer-events-none absolute left-8 top-0 h-24 w-24 rounded-full bg-[#B1123A]/8 blur-3xl" />
                <div className="pointer-events-none absolute bottom-0 right-8 h-20 w-20 rounded-full bg-[#FF2A5A]/7 blur-3xl" />

                <div className="relative z-10">
                  <p className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                    Chayan AI Products
                  </p>

                  <div className="space-y-1">
                    {productLinks.map((item) => (
                      <a
                        key={item.title}
                        href={item.href}
                        className="group flex items-start justify-between rounded-2xl px-4 py-3 text-sm text-slate-700 transition-all duration-200 hover:bg-[#B1123A]/5 hover:text-[#B1123A]"
                      >
                        <span className="whitespace-normal break-words leading-relaxed">
                          {item.title}
                        </span>

                        <svg
                          className="mt-0.5 size-4 shrink-0 opacity-50 transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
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
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </li>

            {/* Contact */}
            <li>
              <a
                href="/contactus"
                className="rounded-full px-5 py-2.5 text-[15px] font-medium text-slate-700 transition-all duration-300 hover:bg-[#B1123A]/6 hover:text-[#B1123A]"
              >
                Contact us
              </a>
            </li>
          </ul>
        </motion.div>

        {/* RIGHT - CTA + MOBILE BUTTON */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.2, ease: smoothEase }}
          className="z-20 ml-auto flex w-full lg:w-1/4 items-center justify-end gap-3"
        >
          {/* Desktop CTA */}
          <a
            href="/docs"
            className="hidden lg:inline-flex items-center rounded-full bg-gradient-to-r from-[#8F0D2F] to-[#B1123A] px-6 py-3 text-sm font-medium text-white shadow-[0_14px_35px_rgba(177,18,58,0.20)] transition-all duration-300 hover:-translate-y-[1px] hover:from-[#7A0B28] hover:to-[#D61F4A] hover:shadow-[0_18px_45px_rgba(177,18,58,0.28)]"
          >
            Get Started
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white/90 p-2.5 text-slate-700 shadow-sm transition-all duration-300 hover:border-[#B1123A]/20 hover:bg-[#B1123A]/5 hover:text-[#B1123A] hover:shadow-md lg:hidden"
            aria-label="Open menu"
          >
            <svg
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </motion.div>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`overflow-hidden border-t border-slate-200/70 bg-white/95 backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${open ? "max-h-[700px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="space-y-3 px-5 pb-6 pt-4">
          <a
            href="/"
            className="block rounded-2xl px-4 py-3 text-[15px] font-medium text-slate-700 transition-all duration-300 hover:bg-[#B1123A]/5 hover:text-[#B1123A]"
          >
            Home
          </a>

          <a
            href="/docs"
            className="block rounded-2xl px-4 py-3 text-[15px] font-medium text-slate-700 transition-all duration-300 hover:bg-[#B1123A]/5 hover:text-[#B1123A]"
          >
            Documentation
          </a>

          {/* Mobile Products */}
          <div className="overflow-hidden rounded-2xl border border-slate-200/70 bg-slate-50/70">
            <button
              onClick={() => setProductsOpen(!productsOpen)}
              className="flex w-full items-center justify-between px-4 py-3 text-left text-[15px] font-medium text-slate-700 transition-all duration-300 hover:bg-[#B1123A]/5 hover:text-[#B1123A]"
            >
              <span>Products</span>
              <svg
                className={`size-4 transition-transform duration-300 ${productsOpen ? "rotate-180" : ""
                  }`}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m6 9 6 6 6-6"
                />
              </svg>
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ${productsOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
                }`}
            >
              <div className="overflow-hidden">
                <div className="space-y-1 px-2 pb-3">
                  {productLinks.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      className="block rounded-xl px-3 py-2.5 text-sm text-slate-600 transition-all duration-200 hover:bg-white hover:text-[#B1123A] whitespace-normal break-words leading-relaxed"
                    >
                      {item.title}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <a
            href="/docs"
            className="mt-3 block rounded-full bg-gradient-to-r from-[#8F0D2F] to-[#B1123A] px-6 py-3.5 text-center text-sm font-medium text-white shadow-[0_14px_35px_rgba(177,18,58,0.20)] transition-all duration-300 hover:from-[#7A0B28] hover:to-[#D61F4A]"
          >
            Get Started
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;