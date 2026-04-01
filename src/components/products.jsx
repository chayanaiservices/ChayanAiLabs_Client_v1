import React from 'react'
import { Link } from 'react-router-dom'

const products = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
      
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <section className="my-24 px-4">
        <h1 className="text-3xl font-semibold text-center mx-auto">Explore Our Products</h1>

        <p className="text-sm text-slate-500 text-center mt-2 max-w-2xl mx-auto">
          Discover the tools that help startups and small businesses analyze performance, understand market trends, and make smarter data-driven decisions.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 pt-12">
          
          <Link
            to="/products/business-analytics-dashboard"
            className="w-full sm:w-[320px] md:w-[340px] lg:w-[360px] hover:-translate-y-1 transition duration-300 cursor-pointer block"
          >
            <img
              className="rounded-xl"
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&auto=format&fit=crop&q=60"
              alt="Business Analytics Dashboard"
            />
            <h3 className="text-base text-slate-900 font-medium mt-3">
              Business Analytics Dashboard
            </h3>
            <p className="text-xs text-indigo-600 font-medium mt-1">
              Analytics
            </p>
          </Link>

          <Link
            to="/products/ai-powered-insights"
            className="w-full sm:w-[320px] md:w-[340px] lg:w-[360px] hover:-translate-y-1 transition duration-300 cursor-pointer block"
          >
            <img
              className="rounded-xl"
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=800&auto=format&fit=crop&q=60"
              alt="AI-Powered Insights"
            />
            <h3 className="text-base text-slate-900 font-medium mt-3">
              AI-Powered Insights
            </h3>
            <p className="text-xs text-indigo-600 font-medium mt-1">
              AI Insights
            </p>
          </Link>

          <Link
            to="/products/market-trend-intelligence"
            className="w-full sm:w-[320px] md:w-[340px] lg:w-[360px] hover:-translate-y-1 transition duration-300 cursor-pointer block"
          >
            <img
              className="rounded-xl"
              src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&auto=format&fit=crop&q=60"
              alt="Market Trend Intelligence"
            />
            <h3 className="text-base text-slate-900 font-medium mt-3">
              Market Trend Intelligence
            </h3>
            <p className="text-xs text-indigo-600 font-medium mt-1">
              Market Trends
            </p>
          </Link>

          <Link
            to="/products/customer-sales-analytics"
            className="w-full sm:w-[320px] md:w-[340px] lg:w-[360px] hover:-translate-y-1 transition duration-300 cursor-pointer block"
          >
            <img
              className="rounded-xl"
              src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?w=1200&h=800&auto=format&fit=crop&q=60"
              alt="Customer and Sales Analytics"
            />
            <h3 className="text-base text-slate-900 font-medium mt-3">
              Customer & Sales Analytics
            </h3>
            <p className="text-xs text-indigo-600 font-medium mt-1">
              Customer Intelligence
            </p>
          </Link>

          <Link
            to="/products/reports-export-hub"
            className="w-full sm:w-[320px] md:w-[340px] lg:w-[360px] hover:-translate-y-1 transition duration-300 cursor-pointer block"
          >
            <img
              className="rounded-xl"
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=800&auto=format&fit=crop&q=60"
              alt="Reports and Export Hub"
            />
            <h3 className="text-base text-slate-900 font-medium mt-3">
              Reports & Export Hub
            </h3>
            <p className="text-xs text-indigo-600 font-medium mt-1">
              Reporting
            </p>
          </Link>

          <Link
            to="/products/forecasting-predictions"
            className="w-full sm:w-[320px] md:w-[340px] lg:w-[360px] hover:-translate-y-1 transition duration-300 cursor-pointer block"
          >
            <img
              className="rounded-xl"
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1200&h=800&auto=format&fit=crop&q=60"
              alt="Forecasting and Predictions"
            />
            <h3 className="text-base text-slate-900 font-medium mt-3">
              Forecasting & Predictions
            </h3>
            <p className="text-xs text-indigo-600 font-medium mt-1">
              Forecasting
            </p>
          </Link>

        </div>
      </section>
    </>
  );
}

export default products