import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import docsRoutes from "./pages/DocsRoutes";
import Footer from "./components/footer";
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        {docsRoutes}
      </Routes>

      <Footer />
    </>
  );
};

export default App;