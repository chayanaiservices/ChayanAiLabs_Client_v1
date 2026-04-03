import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";

const DocsSidebar = () => {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  const [openMenus, setOpenMenus] = useState({
    products: true,
    tutorials: false,
  });

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 40);
    return () => clearTimeout(timer);
  }, []);

  const toggleMenu = (key) => {
    setOpenMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const staticLinks = [
    { label: "Overview", to: "/docs" },
    { label: "Getting Started", to: "/docs/getting-started" },
    { label: "Setup Guide", to: "/docs/setup-guide" },
  ];

  const dropdownSections = [
    {
      key: "products",
      title: "Chayan AI Labs Products",
      links: [
        { label: "Business Analytics Dashboard", to: "/docs/business-analytics-dashboard" },
        { label: "AI-Powered Insights", to: "/docs/ai-powered-insights" },
        { label: "Market Trend Intelligence", to: "/docs/market-trend-intelligence" },
        { label: "Customer & Sales Analytics", to: "/docs/customer-sales-analytics" },
        { label: "Reports & Export Hub", to: "/docs/reports-export-hub" },
        { label: "Forecasting & Predictions", to: "/docs/forecasting-predictions" },
      ],
    },
    {
      key: "tutorials",
      title: "Tutorials",
      links: [{ label: "Coming Soon", to: "#" }],
    },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <motion.aside
      key={location.pathname}
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-24 w-full"
    >
      <div className="rounded-3xl border border-slate-200/70 bg-white/75 p-5 shadow-[0_18px_50px_rgba(15,23,42,0.055)] backdrop-blur-sm">
        {/* Heading */}
        <div className="mb-6">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B1123A]">
            Documentation
          </p>
        </div>

        {/* Static Links */}
        <div className="mb-6 space-y-1">
          {staticLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`group flex rounded-2xl px-3 py-2.5 text-sm font-medium transition-[background-color,color,transform,box-shadow,border-color] duration-200 ${isActive(item.to)
                  ? "border border-[#B1123A]/10 bg-[#B1123A]/8 text-[#B1123A] shadow-[0_8px_20px_rgba(177,18,58,0.06)]"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:translate-x-[2px]"
                }`}
            >
              <span className="whitespace-normal break-words leading-relaxed">
                {item.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="mb-5 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

        {/* Dropdown Sections */}
        <div className="space-y-3">
          {dropdownSections.map((section) => {
            const isOpen = openMenus[section.key];

            return (
              <div
                key={section.key}
                className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white/60 transition-[box-shadow,border-color,transform] duration-300 hover:border-slate-300/80 hover:shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
              >
                {/* Dropdown Button */}
                <button
                  onClick={() => toggleMenu(section.key)}
                  className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-[background-color,color] duration-200 hover:bg-slate-50"
                >
                  <span className="whitespace-normal break-words text-sm font-semibold leading-relaxed text-slate-800">
                    {section.title}
                  </span>

                  <ChevronDown
                    size={16}
                    className={`mt-0.5 shrink-0 text-slate-500 transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {/* Dropdown Content */}
                <div
                  className={`grid transition-[grid-template-rows,opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`space-y-1 px-2 pb-3 transition-[transform,opacity] duration-300 ${isOpen ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0"
                        }`}
                    >
                      {section.links.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          className={`group flex rounded-xl px-3 py-2.5 text-sm transition-[background-color,color,transform,box-shadow] duration-200 ${isActive(link.to)
                              ? "bg-[#B1123A]/8 font-medium text-[#B1123A] shadow-[0_8px_20px_rgba(177,18,58,0.05)]"
                              : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 hover:translate-x-[2px]"
                            }`}
                        >
                          <span className="whitespace-normal break-words leading-relaxed">
                            {link.label}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.aside>
  );
};

export default DocsSidebar;