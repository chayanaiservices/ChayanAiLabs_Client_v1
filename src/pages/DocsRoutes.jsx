import React from "react";
import { Route, Outlet, useLocation } from "react-router-dom";

// Components
import Navbar from "../components/Navbar";
import DocsSidebar from "../components/DocsSidebar";

// Docs Home
import DocsHome from "../Docs/DocsHome";

// Product pages
import BusinessAnalyticsDashboard from "../Docs/Products/business-analytics-dashboard";
import AiPoweredInsights from "../Docs/Products/ai-powered-insights";
import MarketTrendIntelligence from "../Docs/Products/market-trend-intelligence";
import CustomerSalesAnalytics from "../Docs/Products/customer-sales-analytics";
import ReportsExportHub from "../Docs/Products/reports-export-hub";
import ForecastingPredictions from "../Docs/Products/forecasting-predictions";
import GettingStarted from "../Docs/getting-started";

// Shared layout for all docs pages
const DocsLayout = () => {
  const location = useLocation();

  return (
    <>
      {/* NAVBAR */}
      <div key={`navbar-${location.pathname}`}>
        <Navbar />
      </div>

      <div className="relative bg-gradient-to-b from-[#fcfcfd] via-[#fafafa] to-[#f6f7fb]">
        {/* Soft Background Glow */}
        <div className="pointer-events-none absolute left-0 top-0 h-72 w-72 rounded-full bg-[#B1123A]/5 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#FF2A5A]/5 blur-[120px]" />

        <div className="relative mx-auto max-w-[1700px] px-2 md:px-3 lg:px-4 pt-4 pb-5">
          <div className="relative xl:grid xl:grid-cols-[245px_minmax(0,1fr)_125px] xl:gap-4">
            
            {/* LEFT SIDEBAR */}
            <aside className="hidden xl:block">
              <div
                key={`sidebar-${location.pathname}`}
                className="sticky top-24 w-[245px]"
              >
                <DocsSidebar />
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <main
              key={`content-${location.pathname}`}
              className="min-w-0 w-full max-w-none xl:col-start-2"
            >
              <Outlet />
            </main>

            {/* RIGHT THIN RAIL */}
            <aside className="hidden xl:block xl:col-start-3">
              {/* Future right rail / ads / on-page nav */}
            </aside>
          </div>
        </div>
      </div>
    </>
  );
};

const docsRoutes = (
  <Route path="/docs" element={<DocsLayout />}>
    <Route index element={<DocsHome />} />
    <Route path="getting-started" element={<GettingStarted />} />
    <Route
      path="business-analytics-dashboard"
      element={<BusinessAnalyticsDashboard />}
    />
    <Route
      path="ai-powered-insights"
      element={<AiPoweredInsights />}
    />
    <Route
      path="market-trend-intelligence"
      element={<MarketTrendIntelligence />}
    />
    <Route
      path="customer-sales-analytics"
      element={<CustomerSalesAnalytics />}
    />
    <Route
      path="reports-export-hub"
      element={<ReportsExportHub />}
    />
    <Route
      path="forecasting-predictions"
      element={<ForecastingPredictions />}
    />
  </Route>
);

export default docsRoutes;