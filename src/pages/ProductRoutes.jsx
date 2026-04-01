import React from 'react'
import { Route } from 'react-router-dom'

// Navbar
import ProductNav from '../products/product-nav'

// Product pages
import BusinessAnalyticsDashboard from '../products/business-analytics-dashboard'
import AiPoweredInsights from '../products/ai-powered-insights'
import MarketTrendIntelligence from '../products/market-trend-intelligence'
import CustomerSalesAnalytics from '../products/customer-sales-analytics'
import ReportsExportHub from '../products/reports-export-hub'
import ForecastingPredictions from '../products/forecasting-predictions'

// Wrapper component
const WithNav = ({ children }) => {
  return (
    <>
      <ProductNav />
      {children}
    </>
  )
}

const productRoutes = [
  <Route
    key="1"
    path="/products/business-analytics-dashboard"
    element={
      <WithNav>
        <BusinessAnalyticsDashboard />
      </WithNav>
    }
  />,
  <Route
    key="2"
    path="/products/ai-powered-insights"
    element={
      <WithNav>
        <AiPoweredInsights />
      </WithNav>
    }
  />,
  <Route
    key="3"
    path="/products/market-trend-intelligence"
    element={
      <WithNav>
        <MarketTrendIntelligence />
      </WithNav>
    }
  />,
  <Route
    key="4"
    path="/products/customer-sales-analytics"
    element={
      <WithNav>
        <CustomerSalesAnalytics />
      </WithNav>
    }
  />,
  <Route
    key="5"
    path="/products/reports-export-hub"
    element={
      <WithNav>
        <ReportsExportHub />
      </WithNav>
    }
  />,
  <Route
    key="6"
    path="/products/forecasting-predictions"
    element={
      <WithNav>
        <ForecastingPredictions />
      </WithNav>
    }
  />
]

export default productRoutes