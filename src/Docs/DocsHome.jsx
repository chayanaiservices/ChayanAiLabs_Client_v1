import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";

const coreDocs = [
    {
        title: "Getting Started",
        description:
            "Learn how to begin using Chayan AI Labs and understand the platform structure quickly.",
        href: "/docs/getting-started",
    },
    {
        title: "Setup Guide",
        description:
            "Follow the initial setup process to configure your workspace and get your tools running smoothly.",
        href: "/docs/setup-guide",
    },
    {
        title: "Integration Guide",
        description:
            "Connect Chayan AI Labs with your workflows, business tools, and external systems.",
        href: "/docs/integration-guide",
    },
    {
        title: "API Access",
        description:
            "Understand authentication, endpoints, and how to work with the Chayan AI Labs API.",
        href: "/docs/api-access",
    },
    {
        title: "FAQs",
        description:
            "Find quick answers to common questions about setup, usage, features, and platform behavior.",
        href: "/docs/faqs",
    },
];

const productDocs = [
    {
        title: "Business Analytics Dashboard",
        description:
            "Track KPIs, monitor business performance, and visualize growth with a unified analytics dashboard.",
        href: "/docs/business-analytics-dashboard",
    },
    {
        title: "AI-Powered Insights",
        description:
            "Turn raw business data into smart recommendations and decision-ready intelligence using AI.",
        href: "/docs/ai-powered-insights",
    },
    {
        title: "Market Trend Intelligence",
        description:
            "Discover market shifts, customer behavior patterns, and competitive opportunities in real time.",
        href: "/docs/market-trend-intelligence",
    },
    {
        title: "Customer & Sales Analytics",
        description:
            "Understand customer journeys, sales performance, and revenue-driving behaviors across your business.",
        href: "/docs/customer-sales-analytics",
    },
    {
        title: "Reports & Export Hub",
        description:
            "Generate polished reports, export business data, and share insights with teams and stakeholders.",
        href: "/docs/reports-export-hub",
    },
    {
        title: "Forecasting & Predictions",
        description:
            "Predict revenue, demand, and growth patterns with forward-looking business forecasting tools.",
        href: "/docs/forecasting-predictions",
    },
];

const smoothEase = [0.22, 1, 0.36, 1];

const fadeUp = {
    hidden: { opacity: 0, y: 18 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.55, ease: smoothEase },
    },
};

const staggerGroup = {
    hidden: {},
    show: {
        transition: {
            staggerChildren: 0.06,
            delayChildren: 0.08,
        },
    },
};

const DocsCard = ({ title, description, href }) => {
    return (
        <motion.a
            variants={fadeUp}
            href={href}
            className="group block w-full rounded-[26px] border border-slate-200/70 bg-white px-6 py-6 sm:px-8 sm:py-7
      transition-[transform,box-shadow,border-color] duration-300
      hover:-translate-y-[1.5px]
      hover:border-[#B1123A]/25
      hover:shadow-[0_14px_40px_rgba(177,18,58,0.08)]"
        >
            <div className="flex items-start justify-between gap-5">
                <div className="min-w-0">
                    <h2 className="text-lg sm:text-xl font-semibold text-slate-900 transition-colors duration-300 group-hover:text-[#B1123A]">
                        {title}
                    </h2>

                    <p className="mt-2 text-sm sm:text-[15px] leading-7 text-slate-600">
                        {description}
                    </p>
                </div>

                <div
                    className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 p-3
          transition-[transform,color,background] duration-300
          group-hover:bg-[#B1123A]/5 group-hover:border-[#B1123A]/20"
                >
                    <svg
                        className="size-5 text-slate-500 transition-transform duration-300 group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:text-[#B1123A]"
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
    );
};

const DocsHome = () => {
    const location = useLocation();
    return (
        <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
        >
            {/* Background Glow */}
            <div className="pointer-events-none absolute left-0 top-10 h-32 w-32 rounded-full bg-[#B1123A]/6 blur-[70px]" />
            <div className="pointer-events-none absolute right-0 top-20 h-40 w-40 rounded-full bg-[#FF2A5A]/5 blur-[80px]" />

            <div className="relative z-10">
                {/* Header */}
                <motion.div variants={fadeUp} className="mb-10">
                    <span className="inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/5 px-4 py-2 text-[11px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#B1123A]">
                        Documentation
                    </span>

                    <h1 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
                        Explore Chayan AI Labs Docs
                    </h1>

                    <p className="mt-4 max-w-3xl text-base sm:text-lg leading-8 text-slate-600">
                        Browse platform guides, setup resources, and product documentation
                        in one place.
                    </p>
                </motion.div>

                {/* Core Docs */}
                <motion.div variants={staggerGroup} className="space-y-4">
                    {coreDocs.map((page) => (
                        <DocsCard key={page.title} {...page} />
                    ))}
                </motion.div>

                {/* Section Divider */}
                <motion.div variants={fadeUp} className="my-12">
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                        Product Documentation
                    </p>

                    <h3 className="mt-2 text-xl sm:text-2xl font-semibold text-slate-900">
                        Explore product modules and capabilities
                    </h3>
                </motion.div>

                {/* Product Docs */}
                <motion.div variants={staggerGroup} className="space-y-4">
                    {productDocs.map((page) => (
                        <DocsCard key={page.title} {...page} />
                    ))}
                </motion.div>
            </div>
        </motion.div>
    );
};

export default DocsHome;