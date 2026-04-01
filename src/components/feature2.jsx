import React from 'react';

const feature = () => {
    const features = [
        {
            title: "Track Business Performance",
            description:
                "Monitor revenue, KPIs, growth metrics, and operational performance through clear and interactive dashboards.",
            image:
                "https://assets.prebuiltui.com/images/components/feature-sections/features-graphs-image.png",
            alt: "business analytics dashboard",
            hasTrending: true,
            imageClass: "max-w-56",
        },
        {
            title: "Smart Data Insights",
            description:
                "Transform raw business data into meaningful insights with AI-powered analysis and performance summaries.",
            image:
                "https://assets.prebuiltui.com/images/components/feature-sections/features-dash-img.png",
            alt: "ai insights dashboard",
            hasTrending: false,
        },
        {
            title: "Market Trend Analysis",
            description:
                "Identify market shifts, customer behavior patterns, and growth opportunities to stay ahead of the competition.",
            image:
                "https://assets.prebuiltui.com/images/components/feature-sections/features-social-image.png",
            alt: "market trend analytics",
            hasTrending: false,
            imageClass: "max-w-60",
        },
    ];

    return (
        <section className="bg-black py-20 px-4 relative overflow-hidden">
            {/* subtle background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#B1123A]/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="relative flex items-center flex-col justify-center text-center">
                <button className="bg-gradient-to-r from-[#1A1A1D] to-[#2B0E16] border border-[#B1123A]/30 text-[#F5DDE4] text-sm px-6 py-2.5 rounded-full shadow-md">
                    Our Core Features
                </button>

                <h2 className="font-bold text-4xl md:text-[42px] mt-6 max-w-3xl leading-tight text-slate-100">
                    Turn Raw{" "}
                    <span className="bg-gradient-to-r from-slate-300 via-slate-100 to-slate-400 text-transparent bg-clip-text">
                        Business Data
                    </span>{" "}
                    into{" "}
                    <span className="bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#FF2A5A] text-transparent bg-clip-text">
                        Smarter Decisions
                    </span>
                </h2>

                <p className="text-base text-slate-300/80 max-w-2xl mt-3">
                    Powerful, scalable, and beautifully engineered tools designed to help businesses automate, analyze, and grow with confidence.
                </p>

                <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group bg-gradient-to-b from-[#0D0D10] via-[#151519] to-[#1B0B12] border border-[#B1123A]/15 rounded-2xl hover:-translate-y-3 transition-all duration-300 p-6 flex flex-col shadow-md hover:border-[#D61F4A]/60 hover:shadow-[0_0_40px_rgba(177,18,58,0.35)]"
                        >
                            {feature.hasTrending && (
                                <div className="bg-[#1A1A1F] border border-[#B1123A]/20 px-2.5 py-1 rounded-full flex items-center gap-1.5 w-fit ml-auto mb-4 shadow-sm">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#FF2A5A" stroke="#FF2A5A" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M16 7h6v6" />
                                        <path d="m22 7-8.5 8.5-5-5L2 17" />
                                    </svg>
                                    <p className="text-xs text-[#F5DDE4]">45%</p>
                                </div>
                            )}

                            <div className="flex-1 flex items-center justify-center">
                                <div className="rounded-2xl border border-white/5 bg-gradient-to-b from-[#111116] to-[#1B1B22] p-4 w-full flex justify-center group-hover:scale-[1.02] transition-all duration-300">
                                    <img
                                        className={`w-full object-contain ${feature.imageClass || ""}`}
                                        src={feature.image}
                                        alt={feature.alt}
                                    />
                                </div>
                            </div>

                            <h3 className="text-lg font-semibold mt-8 text-left bg-gradient-to-r from-slate-100 via-slate-300 to-slate-500 text-transparent bg-clip-text group-hover:from-white group-hover:to-[#F5DDE4] transition-all duration-300">
                                {feature.title}
                            </h3>

                            <p className="text-sm text-slate-300/70 mt-3 text-left max-w-xs mb-2 leading-6">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default feature;