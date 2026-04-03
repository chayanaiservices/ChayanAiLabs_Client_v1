import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const Pricing = () => {
    const plans = [
        {
            name: "Starter",
            subtitle: "Perfect for solo founders and early-stage startups",
            price: "₹1,499",
            period: "/month",
            featured: false,
            cta: "Get Started",
            features: [
                "1 Workspace",
                "3 Connected Data Sources",
                "AI Insight Summaries",
                "Core Business Dashboards",
                "Weekly Performance Reports",
                "Email Support",
            ],
        },
        {
            name: "Growth",
            subtitle: "Best for growing teams that need smarter visibility",
            price: "₹3,999",
            period: "/month",
            featured: true,
            badge: "Most Popular",
            cta: "Get Started",
            features: [
                "5 Workspaces",
                "Unlimited Data Connections",
                "Advanced AI Insights",
                "Market Trend Intelligence",
                "Forecasting & Predictions",
                "Priority Support",
            ],
        },
        {
            name: "Scale",
            subtitle: "Built for businesses scaling decisions and operations",
            price: "₹8,999",
            period: "/month",
            featured: false,
            cta: "Get Started",
            features: [
                "Unlimited Workspaces",
                "Executive Analytics Dashboard",
                "Custom Reporting",
                "Team Collaboration Access",
                "Export & Presentation Reports",
                "Dedicated Success Support",
            ],
        },
    ];

    const container = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.08,
            },
        },
    };

    const cardVariant = {
        hidden: { opacity: 0, y: 14 },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
            },
        },
    };

    return (
        <section
            id="pricing"
            className="relative py-24 bg-gradient-to-b from-white via-[#fafafa] to-[#f5f5f7] overflow-hidden scroll-mt-34 select-none"
        >
            {/* subtle background glow */}
            <div className="absolute top-16 left-10 w-64 h-64 bg-[#B1123A]/6 blur-[90px] rounded-full pointer-events-none" />
            <div className="absolute bottom-12 right-10 w-72 h-72 bg-[#FF2A5A]/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
                {/* Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center max-w-3xl mx-auto mb-14"
                >
                    <span className="inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/5 px-4 py-1.5 text-sm font-medium tracking-[0.2em] uppercase text-[#B1123A]">
                        Pricing
                    </span>

                    <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] leading-tight">
                        Plans Built for{" "}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A]">
                            Smarter Business Growth
                        </span>
                    </h2>

                    <p className="mt-4 text-slate-600 text-base sm:text-lg leading-relaxed">
                        Flexible plans for startups, small businesses, and growth teams
                        that want cleaner analytics, faster insights, and more confident
                        decision-making.
                    </p>
                </motion.div>

                {/* Cards */}
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.18 }}
                    className="grid gap-8 lg:grid-cols-3 max-w-6xl mx-auto"
                >
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariant}
                            className={`group relative rounded-3xl border p-7 sm:p-8 transition-all duration-300 cursor-pointer ${plan.featured
                                    ? "border-[#B1123A]/25 bg-white shadow-[0_20px_60px_rgba(177,18,58,0.08)]"
                                    : "border-slate-200 bg-white shadow-[0_16px_45px_rgba(15,23,42,0.05)] hover:-translate-y-[4px] hover:shadow-[0_20px_55px_rgba(177,18,58,0.08)]"
                                }`}
                        >
                            {/* featured top glow */}
                            {plan.featured && (
                                <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A]" />
                            )}

                            <div className="relative z-10">
                                {/* Plan Header */}
                                <div className="flex items-start justify-between gap-3">
                                    <div>
                                        <h3 className="text-2xl font-semibold text-slate-900">
                                            {plan.name}
                                        </h3>
                                        <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                                            {plan.subtitle}
                                        </p>
                                    </div>

                                    {plan.featured && (
                                        <span className="inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/6 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B1123A] whitespace-nowrap">
                                            {plan.badge}
                                        </span>
                                    )}
                                </div>

                                {/* Price */}
                                <div className="mt-8 flex items-end gap-2">
                                    <span className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
                                        {plan.price}
                                    </span>
                                    <span className="text-slate-500 text-base mb-1">
                                        {plan.period}
                                    </span>
                                </div>

                                <p className="mt-2 text-sm text-slate-500">
                                    Includes a 7-day free trial
                                </p>

                                {/* CTA */}
                                <button
                                    type="button"
                                    className={`mt-8 w-full rounded-2xl px-5 py-3.5 text-sm sm:text-[15px] font-semibold transition-all duration-300 cursor-pointer ${plan.featured
                                            ? "bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#D61F4A] text-white hover:shadow-[0_12px_28px_rgba(177,18,58,0.18)]"
                                            : "border border-slate-200 bg-white text-slate-900 hover:border-[#B1123A]/20 hover:text-[#B1123A] hover:bg-[#B1123A]/[0.02]"
                                        }`}
                                >
                                    {plan.cta}
                                </button>

                                {/* Features */}
                                <div className="mt-8">
                                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                                        Included Features
                                    </p>

                                    <ul className="mt-6 space-y-4">
                                        {plan.features.map((feature, i) => (
                                            <li
                                                key={i}
                                                className="flex items-start gap-3 text-[15px] text-slate-600 leading-relaxed"
                                            >
                                                <div
                                                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${plan.featured
                                                            ? "bg-[#B1123A]/10 text-[#B1123A]"
                                                            : "bg-slate-100 text-[#B1123A]"
                                                        }`}
                                                >
                                                    <Check size={13} strokeWidth={3} />
                                                </div>
                                                <span>{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {/* subtle hover border */}
                            <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none border border-[#B1123A]/15" />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Supporting line */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.45 }}
                    className="mt-10 text-center text-sm sm:text-base text-slate-500 leading-relaxed max-w-3xl mx-auto"
                >
                    No complicated setup. Upgrade only when your team needs deeper
                    visibility, better forecasting, and more advanced business
                    intelligence.
                </motion.p>
            </div>
        </section>
    );
};

export default Pricing;