import React from 'react'

const feature = () => {
    return (
        <section className="bg-black py-20 px-4 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#B1123A]/10 blur-[130px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto relative">
                <div className="text-center mb-12">
                    <span className="text-xs text-[#F4DDE3] bg-gradient-to-r from-[#1A1A1D] to-[#2B0E16] border border-[#B1123A]/30 rounded-full px-6 py-2 shadow-md">
                        FEATURES
                    </span>

                    <h1 className="text-4xl md:text-[42px] font-bold text-slate-100 mt-6 leading-tight">
                        Everything You Need to{" "}
                        <span className="bg-gradient-to-r from-slate-300 via-slate-100 to-slate-400 text-transparent bg-clip-text">
                            Understand Your Business
                        </span>
                    </h1>

                    <p className="text-base text-slate-300/75 max-w-md mx-auto mt-4">
                        Track performance, uncover trends, and gain AI-powered insights designed to help startups and small businesses grow smarter.
                    </p>
                </div>

                <div className="flex flex-col gap-5">
                    {/* Row 1 */}
                    <div className="flex flex-col md:flex-row gap-5">
                        <div className="md:w-[60%] md:h-60 bg-gradient-to-b from-[#0D0D10] via-[#141418] to-[#1A0D14] border border-[#B1123A]/15 rounded-2xl p-5 flex flex-col md:flex-row gap-5 transition-all duration-300 hover:-translate-y-2 hover:border-[#D61F4A]/50 hover:shadow-[0_0_35px_rgba(177,18,58,0.35)]">
                            <img
                                src="https://assets.prebuiltui.com/images/components/feature-sections/feature-workspace-img.png"
                                alt="Feature workspace"
                                className="w-full h-48 md:h-full md:w-[45%] object-cover rounded-2xl border border-white/5"
                            />
                            <div className="flex flex-col mt-2">
                                <div className="size-11 bg-gradient-to-br from-[#8F0D2F] to-[#D61F4A] rounded-lg flex items-center justify-center mb-5 shadow-md">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9 3H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1m11 0h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V4a1 1 0 0 0-1-1m0 11h-5a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1M9 14H4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1" stroke="#fafafa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-base font-semibold bg-gradient-to-r from-slate-100 via-slate-300 to-slate-500 text-transparent bg-clip-text">
                                    Smart Dashboards
                                </h3>
                                <p className="text-sm leading-6 text-slate-300/80 mt-3">
                                    Visualize revenue, KPIs, customer activity, and business performance through clean, interactive dashboards.
                                </p>
                            </div>
                        </div>

                        <div className="md:w-[40%] bg-gradient-to-b from-[#0D0D10] via-[#141418] to-[#1A0D14] border border-[#B1123A]/15 rounded-2xl px-6 py-6 md:pt-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#D61F4A]/50 hover:shadow-[0_0_35px_rgba(177,18,58,0.35)]">
                            <div className="size-11 bg-gradient-to-br from-[#8F0D2F] to-[#D61F4A] rounded-lg flex items-center justify-center mb-5 shadow-md">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" stroke="#fafafa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="m9 12 2 2 4-4" stroke="#fafafa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h3 className="text-base font-semibold bg-gradient-to-r from-slate-100 via-slate-300 to-slate-500 text-transparent bg-clip-text">
                                AI-Powered Insights
                            </h3>
                            <p className="text-sm text-slate-300/80 mt-3 leading-6">
                                Turn raw business data into meaningful insights with intelligent summaries, patterns, and recommendations.
                            </p>
                        </div>
                    </div>

                    {/* Row 2 */}
                    <div className="flex flex-col md:flex-row gap-5">
                        <div className="md:w-[40%] bg-gradient-to-b from-[#0D0D10] via-[#141418] to-[#1A0D14] border border-[#B1123A]/15 rounded-2xl px-6 py-6 md:pt-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#D61F4A]/50 hover:shadow-[0_0_35px_rgba(177,18,58,0.35)]">
                            <div className="size-11 bg-gradient-to-br from-[#8F0D2F] to-[#D61F4A] rounded-lg flex items-center justify-center mb-5 shadow-md">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9.671 4.134a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.83A2.34 2.34 0 0 1 6.35 6.048a2.34 2.34 0 0 0 3.319-1.915" stroke="#f4f4f5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6" stroke="#f4f4f5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                            <h3 className="text-base font-semibold bg-gradient-to-r from-slate-100 via-slate-300 to-slate-500 text-transparent bg-clip-text">
                                Market Trend Analysis
                            </h3>
                            <p className="text-sm text-slate-300/80 mt-3 leading-6">
                                Identify demand patterns, emerging opportunities, and market shifts to stay ahead of the competition.
                            </p>
                        </div>

                        <div className="md:w-[60%] md:h-60 bg-gradient-to-b from-[#0D0D10] via-[#141418] to-[#1A0D14] border border-[#B1123A]/15 rounded-2xl p-5 flex flex-col md:flex-row gap-5 transition-all duration-300 hover:-translate-y-2 hover:border-[#D61F4A]/50 hover:shadow-[0_0_35px_rgba(177,18,58,0.35)]">
                            <img
                                src="https://assets.prebuiltui.com/images/components/feature-sections/feature-minimal-office-img.png"
                                alt="Feature office"
                                className="w-full h-48 md:h-full md:w-[45%] object-cover rounded-2xl border border-white/5"
                            />
                            <div className="flex flex-col mt-2">
                                <div className="size-11 bg-gradient-to-br from-[#8F0D2F] to-[#D61F4A] rounded-lg flex items-center justify-center mb-5 shadow-md">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M9 3H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2m-2 8v4a2 2 0 0 0 2 2h4m6-4h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2" stroke="#fafafa" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </div>
                                <h3 className="text-base font-semibold bg-gradient-to-r from-slate-100 via-slate-300 to-slate-500 text-transparent bg-clip-text">
                                    Built for Growing Businesses
                                </h3>
                                <p className="text-sm leading-6 text-slate-300/80 mt-3">
                                    Perfect for startups and small businesses that need smarter analytics, faster reporting, and better business visibility.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default feature