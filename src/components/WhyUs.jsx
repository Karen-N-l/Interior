import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaPaintBrush, FaBolt, FaGem, FaHandshake, FaLeaf, FaAward } from "react-icons/fa";

const WhyUs = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const navigate = useNavigate(); // <-- useNavigate for routing

  const features = [
    {
      icon: <FaPaintBrush />,
      title: "Expert Design",
      description: "Our award-winning designers bring decades of experience to create spaces that inspire and delight.",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: <FaBolt />,
      title: "Fast Delivery",
      description: "We complete projects on time without compromising quality, ensuring your vision comes to life swiftly.",
      gradient: "from-teal-500 to-emerald-500",
    },
    {
      icon: <FaGem />,
      title: "Premium Quality",
      description: "Only the finest materials and craftsmanship go into every project, guaranteeing lasting beauty.",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: <FaHandshake />,
      title: "Personalized Service",
      description: "Your unique style and needs guide every decision, creating truly bespoke living spaces.",
      gradient: "from-teal-500 to-emerald-500",
    },
    {
      icon: <FaLeaf />,
      title: "Sustainable Approach",
      description: "Eco-friendly materials and practices ensure your beautiful space is kind to our planet.",
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      icon: <FaAward />,
      title: "Award Winning",
      description: "Recognized globally for excellence in interior design and client satisfaction.",
      gradient: "from-teal-500 to-emerald-500",
    },
  ];

  return (
    <section className="relative bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/20 py-16 lg:py-32 overflow-hidden">
      {/* Background shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-40 -left-20 w-72 h-72 bg-emerald-300/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 -right-20 w-72 h-72 bg-teal-300/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 w-56 h-56 bg-teal-300/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-full border border-emerald-100 mb-4">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <p className="uppercase tracking-widest text-xs font-bold text-emerald-700">
              Why Choose Us
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
            We Turn Dreams Into{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
              Reality
            </span>
          </h2>

          <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium">
            Discover what makes us the preferred choice for discerning clients seeking exceptional interior design.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 xl:gap-7">
          {features.map((feature, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className="group relative flex"
            >
              {/* Glow effect */}
              <div
                className={`absolute -inset-2 bg-gradient-to-r ${feature.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`}
              ></div>

              {/* Card */}
              <div className="relative w-full bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-10 border border-emerald-100/50 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                {/* Icon */}
                <div className="relative mb-4 sm:mb-6">
                  <div
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r ${feature.gradient} rounded-2xl flex items-center justify-center shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}
                  >
                    <span className="text-2xl sm:text-3xl lg:text-4xl text-white">{feature.icon}</span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 mb-2 sm:mb-4 group-hover:text-emerald-600 transition-colors duration-300">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base lg:text-lg text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Animated underline */}
                <div
                  className={`mt-4 h-1 bg-gradient-to-r ${feature.gradient} rounded-full transform origin-left transition-transform duration-500 ${
                    hoveredCard === index ? "scale-x-100" : "scale-x-0"
                  }`}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12 lg:mt-16">
          <button
            onClick={() => navigate("/contact")} // <-- Navigate to Contact page
            className="group relative px-8 sm:px-12 py-4 sm:py-6 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-lg sm:text-xl font-bold hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 overflow-hidden transform hover:scale-105"
          >
            <span className="relative z-10">Contact Us</span>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] skew-x-12 group-hover:translate-x-[100%] transition-transform duration-700"></div>
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
