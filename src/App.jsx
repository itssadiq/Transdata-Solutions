import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import ServiceDetail from "./pages/ServiceDetail";
import Solutions from "./pages/Solutions";
import ServiceNow from "./pages/ServiceNow";
import IndustriesPage from "./pages/IndustriesPage";
import Privacy from "./pages/Privacy";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="solutions" element={<Solutions />} />
        <Route path="/services/:id" element={<ServiceDetail />} />
        <Route path="servicenow-expertise" element={<ServiceNow />} />
        <Route path="industries" element={<IndustriesPage />} />
        <Route path="privacy" element={<Privacy />} />
      </Route>
    </Routes>
  );
}

export default App;
