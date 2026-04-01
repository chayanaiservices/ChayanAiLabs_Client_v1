import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";

const HowItWorks = () => {
    const steps = [
        {
            step: "01",
            title: "Connect Your Data",
            description:
                "Bring all your business data into one place by uploading spreadsheets, connecting databases, or integrating the tools you already use.",
        },
        {
            step: "02",
            title: "Analyze with AI",
            description:
                "Let AI uncover patterns, trends, inefficiencies, and growth opportunities hidden inside your data — without manual complexity.",
        },
        {
            step: "03",
            title: "Visualize What Matters",
            description:
                "Access clean dashboards and meaningful business insights designed to help you understand performance at a glance.",
        },
        {
            step: "04",
            title: "Act with Confidence",
            description:
                "Use data-backed recommendations to make smarter decisions, optimize operations, and respond faster to market changes.",
        },
    ];

    return (
        <section
            id="howitworks"
            className="relative py-24 bg-gradient-to-b from-white via-[#f8f8fa] to-[#f4f4f6] overflow-hidden scroll-mt-24 select-none"
        >
            {/* subtle background glow */}
            <div className="absolute top-16 left-10 w-64 h-64 bg-[#B1123A]/8 blur-[95px] rounded-full pointer-events-none" />
            <div className="absolute bottom-10 right-10 w-72 h-72 bg-[#FF2A5A]/6 blur-[105px] rounded-full pointer-events-none" />

            <div className="w-full max-w-7xl px-4 md:px-6 lg:px-8 mx-auto relative z-10">
                <div className="flex flex-col items-center gap-14">
                    {/* Heading */}
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col items-center gap-4 text-center max-w-3xl"
                    >
                        <span className="inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/5 px-4 py-1.5 text-sm font-medium tracking-[0.2em] uppercase text-[#B1123A]">
                            How It Works
                        </span>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#111827]">
                            From Raw Data to{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A]">
                                Business Clarity
                            </span>{" "}
                            — In Just a Few Steps
                        </h2>

                        <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                            Bring your business data into one place, let AI uncover what
                            matters, and turn insights into smarter decisions — without
                            complexity or guesswork.
                        </p>
                    </motion.div>

                    {/* Content */}
                    <div className="w-full flex flex-col lg:flex-row items-center lg:items-center gap-10 lg:gap-16">
                        {/* Left Visual */}
                        <motion.div
                            initial={{ opacity: 0, x: -24 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                            className="w-full lg:w-[45%] flex justify-center"
                        >
                            <div className="relative w-full max-w-[520px] rounded-3xl border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] p-4 sm:p-6">
                                <img
                                    className="w-full h-auto object-cover rounded-2xl border border-slate-200"
                                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop"
                                    alt="Business analytics dashboard"
                                    draggable="false"
                                />

                                {/* Floating stat 1 */}
                                <motion.div
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: 0.25,
                                        duration: 0.55,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="absolute top-6 left-6 hidden sm:flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 backdrop-blur-xl px-4 py-3 shadow-lg"
                                >
                                    <div className="w-2.5 h-2.5 rounded-full bg-[#FF2A5A]" />
                                    <div>
                                        <p className="text-xs text-slate-500">AI Insight Score</p>
                                        <p className="text-sm font-semibold text-slate-900">+84%</p>
                                    </div>
                                </motion.div>

                                {/* Floating stat 2 */}
                                <motion.div
                                    initial={{ opacity: 0, y: 12 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        delay: 0.4,
                                        duration: 0.55,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    className="absolute bottom-6 right-6 hidden sm:flex items-center gap-2 rounded-2xl border border-slate-200 bg-white/90 backdrop-blur-xl px-4 py-3 shadow-lg"
                                >
                                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                                    <div>
                                        <p className="text-xs text-slate-500">Forecast Accuracy</p>
                                        <p className="text-sm font-semibold text-slate-900">
                                            92.4%
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>

                        {/* Right Slider */}
                        <motion.div
                            initial={{ opacity: 0, x: 24 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                            className="w-full lg:w-[55%]"
                        >
                            <Swiper
                                modules={[Pagination, Autoplay]}
                                slidesPerView={1}
                                spaceBetween={32}
                                loop={true}
                                speed={800}
                                autoplay={{
                                    delay: 2200,
                                    disableOnInteraction: false,
                                }}
                                pagination={{
                                    clickable: true,
                                    renderBullet: function (index, className) {
                                        return `<span class="${className}">${index + 1}</span>`;
                                    },
                                }}
                                className="howItWorksSwiper w-full"
                            >
                                {steps.map((item, index) => (
                                    <SwiperSlide key={index}>
                                        <div className="pb-24">
                                            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_20px_60px_rgba(15,23,42,0.06)] transition-all duration-500 hover:shadow-[0_25px_70px_rgba(177,18,58,0.10)]">
                                                <span className="inline-flex items-center rounded-full border border-[#B1123A]/20 bg-[#B1123A]/5 px-4 py-1.5 text-sm font-semibold tracking-wider text-[#B1123A]">
                                                    STEP {item.step}
                                                </span>

                                                <div className="mt-6 flex flex-col gap-4">
                                                    <h4 className="text-2xl sm:text-3xl font-semibold text-slate-900 leading-snug">
                                                        {item.title}
                                                    </h4>

                                                    <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            {/* Supporting line */}
                            <p className="mt-6 text-sm sm:text-base text-slate-500 leading-relaxed">
                                No data team required. No complicated setup. Just clear insights
                                built for fast-moving businesses.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;