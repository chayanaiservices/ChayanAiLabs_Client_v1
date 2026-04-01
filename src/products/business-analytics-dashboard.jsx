import React from 'react'

const businessAnalyticsDashboard = () => {
    const [mobileOpen, setMobileOpen] = React.useState(false)

    const keyFeatures = [
        {
            title: "Real-Time KPI Tracking",
            description:
                "Monitor revenue, growth, orders, customer activity, and business performance in one centralized dashboard."
        },
        {
            title: "Interactive Data Visualization",
            description:
                "Understand your numbers faster with clean charts, visual summaries, and performance breakdowns."
        },
        {
            title: "Performance Insights",
            description:
                "Identify what’s improving, what’s slowing down, and where your business needs attention."
        },
        {
            title: "Custom Business Views",
            description:
                "Filter and organize your data by products, teams, categories, or business goals."
        },
        {
            title: "Trend Monitoring",
            description:
                "Track business movement over time and spot important patterns before they become problems."
        },
        {
            title: "Exportable Reports",
            description:
                "Generate clean reports for internal reviews, investor updates, and strategic decision-making."
        }
    ]

    const howItWorks = [
        {
            step: "01",
            title: "Upload or Connect Data",
            description:
                "Import your business data from spreadsheets, reports, or connected sources to get started quickly."
        },
        {
            step: "02",
            title: "Generate Your Dashboard",
            description:
                "Your data is transformed into a visual dashboard with charts, KPI cards, and performance summaries."
        },
        {
            step: "03",
            title: "Analyze and Act",
            description:
                "Use trends, metrics, and insights to make smarter business decisions with confidence."
        }
    ]

    const benefits = [
        {
            title: "Make Faster Decisions",
            description:
                "Stop wasting time in spreadsheets and get instant clarity on what’s happening in your business."
        },
        {
            title: "Save Time on Reporting",
            description:
                "Reduce manual work with dashboards and summaries that organize your business data automatically."
        },
        {
            title: "Understand Performance Clearly",
            description:
                "See exactly what’s working, what needs improvement, and where your growth opportunities are."
        },
        {
            title: "Stay Ahead of Trends",
            description:
                "Catch important patterns, shifts, and weak points before they become bigger business issues."
        }
    ]

    const useCases = [
        {
            title: "For Startup Founders",
            description:
                "Track growth, business health, and performance in one place without needing a dedicated analytics team."
        },
        {
            title: "For Small Businesses",
            description:
                "Monitor sales, operations, and customer behavior to make more confident day-to-day decisions."
        },
        {
            title: "For Ecommerce Brands",
            description:
                "Understand product performance, customer buying trends, and revenue movement more effectively."
        },
        {
            title: "For Agencies & Teams",
            description:
                "Present cleaner reports, monitor KPIs, and make strategy conversations more data-driven."
        }
    ]

    return (
        <section className="flex flex-col items-center bg-white text-slate-900">
            
            {/* HERO */}
            <section className="w-full px-4 md:px-10 lg:px-20 xl:px-28 py-20 md:py-24">
                <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
                    <span className="bg-[#B1123A]/10 text-[#B1123A] border border-[#B1123A]/20 px-4 py-2 rounded-full text-sm font-medium">
                        Core Solution
                    </span>

                    <h1 className="text-4xl md:text-6xl font-semibold max-w-4xl leading-tight mt-6">
                        Business Analytics{" "}
                        <span className="bg-gradient-to-r from-[#8F0D2F] via-[#B1123A] to-[#D61F4A] bg-clip-text text-transparent">
                            Dashboard
                        </span>
                    </h1>

                    <p className="text-base md:text-lg text-slate-600 max-w-2xl mt-6 leading-8">
                        Track KPIs, monitor performance, and understand your business in real time with a dashboard built for smarter decision-making.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
                        <button className="bg-[#B1123A] hover:bg-[#94102f] text-white px-7 py-3 rounded-md cursor-pointer transition">
                            Get Started
                        </button>
                        <button className="border border-[#B1123A] text-[#B1123A] hover:bg-[#B1123A]/5 px-7 py-3 rounded-md cursor-pointer transition">
                            Book Demo
                        </button>
                    </div>

                    <p className="text-sm text-slate-500 mt-5">
                        Built for startups, founders, and small businesses
                    </p>

                    <div className="relative mt-14 w-full max-w-5xl">
                        <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 w-[80%] h-[80%] bg-[#B1123A]/15 blur-[120px] opacity-80 rounded-full z-0"></div>
                        <img
                            className="relative z-10 w-full rounded-2xl border border-slate-200 shadow-2xl"
                            src="https://assets.prebuiltui.com/images/components/hero-section/hero-dashImage2.png"
                            alt="Business Analytics Dashboard Preview"
                        />
                    </div>
                </div>
            </section>

            {/* WHAT THIS PRODUCT DOES */}
            <section className="w-full px-4 md:px-10 lg:px-20 xl:px-28 py-20 bg-slate-50">
                <div className="max-w-5xl mx-auto text-center">
                    <span className="text-sm text-[#B1123A] font-medium">What This Product Does</span>
                    <h2 className="text-3xl md:text-5xl font-semibold mt-4">
                        Turn scattered business data into clear, actionable insight
                    </h2>

                    <div className="mt-8 space-y-6 text-slate-600 text-lg leading-9 max-w-4xl mx-auto">
                        <p>
                            The Business Analytics Dashboard helps startups and small businesses transform raw business data into a visual, easy-to-understand decision system.
                        </p>
                        <p>
                            Instead of manually reviewing spreadsheets or disconnected reports, users can monitor key metrics like revenue, growth, customer activity, and performance from one centralized dashboard.
                        </p>
                        <p>
                            It gives teams the clarity they need to make faster, more informed decisions without needing a dedicated data analyst.
                        </p>
                    </div>
                </div>
            </section>

            {/* PRODUCT PREVIEW */}
            <section className="w-full px-4 md:px-10 lg:px-20 xl:px-28 py-20">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center">
                        <span className="text-sm text-[#B1123A] font-medium">Product Preview</span>
                        <h2 className="text-3xl md:text-5xl font-semibold mt-4">
                            See your business data in action
                        </h2>
                        <p className="text-slate-600 text-lg max-w-3xl mx-auto mt-5 leading-8">
                            Get a real-time view of the numbers that matter most — from revenue and growth trends to customer performance and operational insights.
                        </p>
                    </div>

                    <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white shadow-sm p-4">
                            <img
                                className="w-full rounded-xl"
                                src="https://assets.prebuiltui.com/images/components/hero-section/hero-dashImage2.png"
                                alt="Analytics dashboard"
                            />
                        </div>

                        <div className="space-y-5">
                            <div className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm">
                                <p className="text-sm text-slate-500">Revenue Overview</p>
                                <h3 className="text-3xl font-semibold mt-2">₹8.4L</h3>
                                <p className="text-sm text-green-600 mt-2">+18.4% this month</p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm">
                                <p className="text-sm text-slate-500">Customer Retention</p>
                                <h3 className="text-3xl font-semibold mt-2">72%</h3>
                                <p className="text-sm text-slate-600 mt-2">Improved repeat engagement</p>
                            </div>

                            <div className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm">
                                <p className="text-sm text-slate-500">Top Signal</p>
                                <h3 className="text-xl font-semibold mt-2">Sales rising in premium segment</h3>
                                <p className="text-sm text-slate-600 mt-2">Detected from recent performance trend</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* KEY FEATURES */}
            <section className="w-full px-4 md:px-10 lg:px-20 xl:px-28 py-20 bg-slate-50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center">
                        <span className="text-sm text-[#B1123A] font-medium">Key Features</span>
                        <h2 className="text-3xl md:text-5xl font-semibold mt-4">
                            Built to help you understand performance faster
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
                        {keyFeatures.map((feature, index) => (
                            <div key={index} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition">
                                <div className="w-12 h-12 rounded-xl bg-[#B1123A]/10 text-[#B1123A] flex items-center justify-center text-lg font-semibold mb-5">
                                    {index + 1}
                                </div>
                                <h3 className="text-xl font-semibold">{feature.title}</h3>
                                <p className="text-slate-600 mt-3 leading-7">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section className="w-full px-4 md:px-10 lg:px-20 xl:px-28 py-20">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center">
                        <span className="text-sm text-[#B1123A] font-medium">How It Works</span>
                        <h2 className="text-3xl md:text-5xl font-semibold mt-4">
                            From raw data to smarter business decisions
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
                        {howItWorks.map((item, index) => (
                            <div key={index} className="rounded-2xl border border-slate-200 p-8 bg-white shadow-sm">
                                <span className="text-[#B1123A] text-sm font-semibold">{item.step}</span>
                                <h3 className="text-2xl font-semibold mt-4">{item.title}</h3>
                                <p className="text-slate-600 mt-4 leading-8">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BENEFITS */}
            <section className="w-full px-4 md:px-10 lg:px-20 xl:px-28 py-20 bg-slate-50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center">
                        <span className="text-sm text-[#B1123A] font-medium">Benefits / Outcomes</span>
                        <h2 className="text-3xl md:text-5xl font-semibold mt-4">
                            Why this dashboard matters
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
                        {benefits.map((item, index) => (
                            <div key={index} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
                                <h3 className="text-2xl font-semibold">{item.title}</h3>
                                <p className="text-slate-600 mt-4 leading-8">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* USE CASES */}
            <section className="w-full px-4 md:px-10 lg:px-20 xl:px-28 py-20">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center">
                        <span className="text-sm text-[#B1123A] font-medium">Use Cases</span>
                        <h2 className="text-3xl md:text-5xl font-semibold mt-4">
                            Built for teams that need clarity
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
                        {useCases.map((item, index) => (
                            <div key={index} className="rounded-2xl border border-slate-200 p-8 bg-white shadow-sm hover:shadow-md transition">
                                <h3 className="text-2xl font-semibold">{item.title}</h3>
                                <p className="text-slate-600 mt-4 leading-8">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="w-full px-4 md:px-10 lg:px-20 xl:px-28 py-24 bg-slate-950 text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <span className="inline-block bg-[#B1123A]/20 text-[#F3D8DF] border border-[#B1123A]/30 px-4 py-2 rounded-full text-sm font-medium">
                        Get Started
                    </span>

                    <h2 className="text-3xl md:text-5xl font-semibold mt-6 leading-tight">
                        Start tracking what matters most
                    </h2>

                    <p className="text-slate-300 text-lg max-w-2xl mx-auto mt-6 leading-8">
                        Turn raw business data into dashboards, insights, and smarter decisions — all in one place.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
                        <button className="bg-[#B1123A] hover:bg-[#94102f] text-white px-7 py-3 rounded-md cursor-pointer transition">
                            Get Started
                        </button>
                        <button className="border border-slate-600 hover:border-slate-400 text-white px-7 py-3 rounded-md cursor-pointer transition">
                            Book Demo
                        </button>
                    </div>

                    <p className="text-sm text-slate-400 mt-6">
                        No credit card required • Setup in minutes
                    </p>
                </div>
            </section>
        </section>
    )
}

export default businessAnalyticsDashboard