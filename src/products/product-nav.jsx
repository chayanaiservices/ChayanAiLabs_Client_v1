import React from 'react'

const ProductNav = () => {
    return (
        <nav className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
                <div className="flex items-center justify-between h-20 gap-8">
                    
                    {/* Logo → Homepage */}
                    <a href="/" className="shrink-0">
                        <img className="h-10 w-auto" src="/logo.png" alt="Chayan AI Labs" />
                    </a>

                    {/* Product Links */}
                    <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700">
                        <a href="/products/business-analytics-dashboard" className="hover:text-[#B1123A] transition whitespace-nowrap">
                            Business Analytics
                        </a>
                        <a href="/products/ai-powered-insights" className="hover:text-[#B1123A] transition whitespace-nowrap">
                            AI Insights
                        </a>
                        <a href="/products/market-trend-intelligence" className="hover:text-[#B1123A] transition whitespace-nowrap">
                            Market Trends
                        </a>
                        <a href="/products/customer-sales-analytics" className="hover:text-[#B1123A] transition whitespace-nowrap">
                            Customer & Sales
                        </a>
                        <a href="/products/reports-export-hub" className="hover:text-[#B1123A] transition whitespace-nowrap">
                            Reports
                        </a>
                        <a href="/products/forecasting-predictions" className="hover:text-[#B1123A] transition whitespace-nowrap">
                            Forecasting
                        </a>
                    </div>

                    {/* CTA */}
                    <div className="hidden md:flex items-center">
                        <button className="text-white px-5 py-2.5 bg-[#B1123A] hover:bg-[#94102f] transition rounded-lg shadow-sm cursor-pointer">
                            Get Started
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button className="lg:hidden bg-zinc-900 hover:bg-zinc-800 text-white p-2 rounded-md aspect-square transition">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4 12h16" />
                            <path d="M4 18h16" />
                            <path d="M4 6h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </nav>
    )
}

export default ProductNav