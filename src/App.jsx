import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import productRoutes from "./pages/ProductRoutes";
import Footer from "./components/footer";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        {productRoutes}
      </Routes>

      <Footer />
    </>
  );
};

export default App;