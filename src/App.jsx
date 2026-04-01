import React from 'react'
import { Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import productRoutes from './pages/ProductRoutes'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {productRoutes}
    </Routes>
  )
}

export default App