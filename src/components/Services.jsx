import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaBuilding,
  FaRulerCombined,
  FaCouch,
  FaPalette,
  FaTools,
} from "react-icons/fa";

const Services = () => {
  const [activeService, setActiveService] = useState(0);
  const navigate = useNavigate(); // <-- navigation

  const services = [
    {
      title: "Residential Design",
      description:
        "Transform your home into a personalized sanctuary with designs that enhance comfort, beauty, and everyday living.",
      features: ["Living Room Design", "Kitchen & Dining", "Bedroom Suites", "Home Office"],
      image:
        "https://images.unsplash.com/photo-1600210492493-0946911123ea?w=800&h=600&fit=crop",
      icon: FaHome,
    },
    {
      title: "Commercial Spaces",
      description:
        "Professional interior solutions for offices and commercial spaces that inspire productivity and impress clients.",
      features: ["Office Design", "Retail Spaces", "Hospitality", "Co-working Spaces"],
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      icon: FaBuilding,
    },
    {
      title: "Space Planning",
      description:
        "We maximize every square foot with intelligent layouts that balance flow, function, and visual harmony.",
      features: ["Layout Optimization", "Furniture Planning", "Traffic Flow", "Spatial Design"],
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      icon: FaRulerCombined,
    },
    {
      title: "Custom Furniture",
      description:
        "Bespoke furniture crafted to perfectly fit your space, style, and lifestyle needs.",
      features: ["Custom Cabinetry", "Tailored Upholstery", "Built-ins", "Artisan Craftsmanship"],
      image:
        "https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800&h=600&fit=crop",
      icon: FaCouch,
    },
    {
      title: "Color Consultation",
      description:
        "Expert guidance on color palettes that set the right mood and elevate your interior experience.",
      features: ["Color Psychology", "Palette Selection", "Paint Coordination", "Material Matching"],
      image:
        "https://images.unsplash.com/photo-1541123437800-1bb1317badc2?w=800&h=600&fit=crop",
      icon: FaPalette,
    },
    {
      title: "Renovation & Remodeling",
      description:
        "From concept to completion, we manage renovations that transform existing spaces into dream interiors.",
      features: ["Full Renovations", "Partial Remodeling", "Project Management", "Coordination"],
      image:
        "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&h=600&fit=crop",
      icon: FaTools,
    },
  ];

  return (
    <section className="relative bg-gradient-to-br from-white via-emerald-50/20 to-teal-50/20 py-24 sm:py-28 lg:py-32 overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-40 -left-20 w-96 h-96 bg-emerald-300/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-teal-300/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[1800px] mx-auto px-4 sm:px-6 lg:px-20">

        {/* Header */}
        <div className="text-center mb-16 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-full border border-emerald-100 mb-6">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <p className="uppercase tracking-widest text-xs sm:text-sm font-bold text-emerald-700">
              Our Services
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 mb-6">
            Comprehensive Design{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>

          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed">
            From concept to completion, we offer interior design services tailored to your lifestyle.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                onMouseEnter={() => setActiveService(index)}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Image */}
                <div className="relative h-60 sm:h-64 lg:h-72 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />

                  {/* Icon */}
                  <div className="absolute top-5 left-5 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Icon className="text-white text-2xl sm:text-3xl" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 lg:p-10">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h3>

                  <p className="text-base sm:text-lg text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-700 text-sm sm:text-base">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => navigate("/about")} // <-- Navigate to About page
                    className="w-full px-8 py-4 rounded-full border-2 border-emerald-200 bg-gradient-to-r from-emerald-50 to-teal-50 text-emerald-700 font-bold text-base sm:text-lg hover:border-emerald-400 hover:from-emerald-100 hover:to-teal-100 transition-all duration-300"
                  >
                    Learn More →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16 lg:mt-20">
          <p className="text-lg sm:text-xl text-gray-600 mb-6">
            Ready to transform your space?
          </p>
          <button
            onClick={() => navigate("/contact")} // <-- Navigate to Contact page
            className="px-10 sm:px-12 py-5 sm:py-6 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-lg sm:text-xl font-bold hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105"
          >
            Schedule a Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
