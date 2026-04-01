import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Products = () => {
  const products = [
    {
      title: "Business Analytics Dashboard",
      tag: "Analytics",
      link: "/products/business-analytics-dashboard",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&auto=format&fit=crop&q=60",
    },
    {
      title: "AI-Powered Insights",
      tag: "AI Insights",
      link: "/products/ai-powered-insights",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&auto=format&fit=crop&q=60",
    },
    {
      title: "Market Trend Intelligence",
      tag: "Market Trends",
      link: "/products/market-trend-intelligence",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&auto=format&fit=crop&q=60",
    },
    {
      title: "Customer & Sales Analytics",
      tag: "Customer Intelligence",
      link: "/products/customer-sales-analytics",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&h=800&auto=format&fit=crop&q=60",
    },
    {
      title: "Reports & Export Hub",
      tag: "Reporting",
      link: "/products/reports-export-hub",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&auto=format&fit=crop&q=60",
    },
    {
      title: "Forecasting & Predictions",
      tag: "Forecasting",
      link: "/products/forecasting-predictions",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&auto=format&fit=crop&q=60",
    },
  ];

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 18,
    },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section
      id="products"
      className="relative py-24 bg-gradient-to-b from-white via-[#fafafa] to-[#f5f5f7] scroll-mt-24 select-none overflow-hidden"
    >
      {/* subtle glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#B1123A]/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#FF2A5A]/10 blur-[110px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span className="inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/5 px-4 py-1.5 text-sm font-medium tracking-[0.2em] uppercase text-[#B1123A]">
            Products
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] leading-tight">
            Explore Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A]">
              Intelligence Tools
            </span>
          </h2>

          <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
            Discover powerful modules designed to help startups and small
            businesses analyze performance, understand market trends, and make
            smarter data-driven decisions.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {products.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Link
                to={item.link}
                className="group relative block rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)] hover:shadow-[0_30px_80px_rgba(177,18,58,0.15)] transition-all duration-500 hover:-translate-y-1 cursor-pointer select-none will-change-transform"
              >
                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[220px] object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    draggable="false"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col gap-3">
                  <span className="text-xs font-semibold tracking-wider text-[#B1123A] uppercase">
                    {item.tag}
                  </span>

                  <h3 className="text-lg font-semibold text-slate-900 leading-snug group-hover:text-[#B1123A] transition-colors duration-300">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-500 leading-relaxed">
                    Explore how this module helps you unlock insights, optimize
                    performance, and make smarter business decisions.
                  </p>

                  {/* CTA */}
                  <div className="mt-2 flex items-center gap-2 text-sm font-medium text-[#B1123A]">
                    <span>Explore Product</span>
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>

                {/* hover glow border */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none border border-[#B1123A]/30" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Products;