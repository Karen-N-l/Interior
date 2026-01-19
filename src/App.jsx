import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhyUs from "./components/WhyUs";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import ContactUs from "./components/Contact";
import AboutUs from "./components/About";
import Footer from "./components/Footer";

function HomePage() {
  return (
    <div className="font-sans">
      <Hero id="hero" />
      <WhyUs id="whyus" />
      <Services id="services" />
      <Testimonials id="testimonials" />
      
    </div>
  );
}

function App() {
  return (
    <Router>
      <div className="font-sans">
        <Navbar />

        <Routes>
          {/* Homepage */}
          <Route path="/" element={<HomePage />} />

          {/* About Us Page */}
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
