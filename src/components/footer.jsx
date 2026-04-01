import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const Footer = () => {
    const footerLinks = {
        Products: [
            { name: "Business Analytics Dashboard", href: "/products/business-analytics" },
            { name: "AI-Powered Insights", href: "/products/ai-insights" },
            { name: "Market Trend Intelligence", href: "/products/market-trends" },
            { name: "Customer & Sales Analytics", href: "/products/customer-sales" },
            { name: "Reports & Export Hub", href: "/products/reports-export" },
            { name: "Forecasting & Predictions", href: "/products/forecasting" },
        ],
        Docs: [
            { name: "Documentation", href: "/docs" },
            { name: "API Docs", href: "/docs/api" },
            { name: "Integration Guides", href: "/docs/integrations" },
            { name: "Getting Started", href: "/docs/getting-started" },
            { name: "FAQs", href: "/#faqs" },
        ],
        Company: [
            { name: "About Us", href: "/about" },
            { name: "Features", href: "/#features" },
            { name: "Pricing", href: "/#pricing" },
            { name: "Contact", href: "/contact" },
            { name: "Support", href: "/support" },
        ],
        Legal: [
            { name: "Privacy Policy", href: "/privacy-policy" },
            { name: "Terms of Service", href: "/terms-of-service" },
            { name: "Security", href: "/security" },
            { name: "Cookies", href: "/cookies" },
            { name: "Status", href: "/status" },
        ],
    };

    const socialLinks = [
        {
            label: "Facebook",
            href: "#",
            icon: (
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M22 12.06C22 6.504 17.523 2 12 2S2 6.504 2 12.06c0 5.022 3.657 9.186 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.52 1.492-3.913 3.777-3.913 1.095 0 2.24.198 2.24.198v2.475h-1.262c-1.243 0-1.63.776-1.63 1.57v1.885h2.773l-.443 2.91h-2.33V22c4.78-.754 8.437-4.918 8.437-9.94z" />
                </svg>
            ),
        },
        {
            label: "LinkedIn",
            href: "#",
            icon: (
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M19 0h-14c-2.8 0-5 2.2-5 5v14c0 2.8 2.2 5 5 5h14c2.8 0 5-2.2 5-5v-14c0-2.8-2.2-5-5-5zm-11.5 19h-3v-10h3v10zm-1.5-11.3c-1 0-1.7-.7-1.7-1.7s.7-1.7 1.7-1.7 1.7.7 1.7 1.7-.7 1.7-1.7 1.7zm13 11.3h-3v-5.5c0-1.3-.5-2.2-1.8-2.2-1 0-1.5.7-1.8 1.3-.1.3-.1.7-.1 1.1v5.3h-3v-10h3v1.4c.4-.7 1.2-1.7 2.9-1.7 2.1 0 3.8 1.4 3.8 4.4v5.9z" />
                </svg>
            ),
        },
        {
            label: "Instagram",
            href: "#",
            icon: (
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M7.75 2h8.5c3.18 0 5.75 2.57 5.75 5.75v8.5c0 3.18-2.57 5.75-5.75 5.75h-8.5c-3.18 0-5.75-2.57-5.75-5.75v-8.5c0-3.18 2.57-5.75 5.75-5.75zm4.25 5a5 5 0 100 10 5 5 0 000-10zm6.25-.88a1.12 1.12 0 11-2.25 0 1.12 1.12 0 012.25 0z" />
                </svg>
            ),
        },
        {
            label: "Twitter",
            href: "#",
            icon: (
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                    <path d="M22 5.92c-.77.34-1.6.57-2.46.67a4.3 4.3 0 001.88-2.37 8.59 8.59 0 01-2.72 1.04 4.28 4.28 0 00-7.3 3.9 12.13 12.13 0 01-8.8-4.46 4.28 4.28 0 001.33 5.72 4.25 4.25 0 01-1.94-.54v.05a4.28 4.28 0 003.44 4.2 4.28 4.28 0 01-1.93.07 4.29 4.29 0 004 2.97A8.6 8.6 0 012 19.54 12.13 12.13 0 008.56 21c7.86 0 12.16-6.51 12.16-12.16 0-.19 0-.38-.01-.57A8.68 8.68 0 0022 5.92z" />
                </svg>
            ),
        },
    ];

    const fadeUp = {
        hidden: { opacity: 0, y: 18 },
        visible: (delay = 0) => ({
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.7,
                delay,
                ease: [0.22, 1, 0.36, 1],
            },
        }),
    };

    return (
        <footer className="relative overflow-hidden border-t border-white/10 bg-gradient-to-b from-[#121217] via-[#17141D] to-[#1C151D] text-white">
            {/* Background Premium Glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-[-10%] h-[420px] w-[420px] rounded-full bg-[#B1123A]/10 blur-[120px]" />
                <div className="absolute bottom-[-80px] right-[-80px] h-[360px] w-[360px] rounded-full bg-[#FF2A5A]/10 blur-[130px]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.03),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(177,18,58,0.08),transparent_30%)]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 pt-20 pb-10">
                {/* Top Section */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.25fr_2fr] gap-14 lg:gap-16">
                    {/* Brand Section */}
                    <motion.div
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        custom={0.05}
                        className="max-w-md"
                    >
                        {/* Better visible logo wrapper */}
                        {/* Footer Logo */}
                        <div className="relative inline-flex items-center">
                            <div className="absolute inset-0 blur-2xl bg-[#B1123A]/10 rounded-full scale-110 pointer-events-none" />
                            <img
                                src="/footerlogo.png"
                                alt="Chayan AI Labs Logo"
                                className="relative z-10 w-[220px] sm:w-[270px] md:w-[310px] h-auto object-contain opacity-95 hover:opacity-100 transition-opacity duration-300 drop-shadow-[0_10px_40px_rgba(255,42,90,0.14)]"
                            />
                        </div>

                        <p className="mt-7 text-[17px] leading-9 text-slate-300">
                            Chayan AI Labs helps startups and growing businesses unlock
                            smarter decisions with AI-powered analytics, market intelligence,
                            and performance visibility.
                        </p>

                        {/* Social Icons */}
                        <div className="mt-8 flex items-center gap-4">
                            {socialLinks.map((item, index) => (
                                <a
                                    key={index}
                                    href={item.href}
                                    aria-label={item.label}
                                    className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-300 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#B1123A]/40 hover:bg-[#B1123A]/10 hover:text-white hover:shadow-[0_12px_35px_rgba(177,18,58,0.25)]"
                                >
                                    {item.icon}
                                </a>
                            ))}
                        </div>

                        {/* Premium badge */}
                        <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-300 backdrop-blur-md">
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]" />
                            Built for startups, teams, and modern businesses
                        </div>
                    </motion.div>

                    {/* Link Sections */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
                        {Object.entries(footerLinks).map(([title, links], index) => (
                            <motion.div
                                key={title}
                                variants={fadeUp}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.2 }}
                                custom={0.1 + index * 0.08}
                            >
                                <h3 className="text-lg font-semibold text-white mb-6">
                                    {title}
                                </h3>
                                <ul className="space-y-4">
                                    {links.map((link, idx) => (
                                        <li key={idx}>
                                            <a
                                                href={link.href}
                                                className="group inline-flex items-start gap-2 text-slate-300 transition-all duration-300 hover:text-white"
                                            >
                                                <span className="leading-7">{link.name}</span>
                                                <ArrowUpRight className="mt-1 h-4 w-4 opacity-0 -translate-x-1 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 text-[#FF4D73]" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <motion.div
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    custom={0.35}
                    className="mt-16 border-t border-white/10 pt-7"
                >
                    <div className="flex flex-col md:flex-row items-center justify-between gap-5">
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-sm text-slate-400">
                            <a href="/terms-of-service" className="hover:text-white transition">
                                Terms of Service
                            </a>
                            <a href="/privacy-policy" className="hover:text-white transition">
                                Privacy Policy
                            </a>
                            <a href="/security" className="hover:text-white transition">
                                Security
                            </a>
                            <a href="/docs" className="hover:text-white transition">
                                Docs
                            </a>
                        </div>

                        <p className="text-sm text-slate-400 text-center md:text-right">
                            © 2026 Chayan AI Labs. All rights reserved.
                        </p>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;