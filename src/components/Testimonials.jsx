import React from "react";
import { useNavigate } from "react-router-dom"; // <-- added
import { FaStar, FaQuoteRight } from "react-icons/fa";

const Testimonials = () => {
  const navigate = useNavigate(); // <-- navigation

  const testimonials = [
    {
      name: "Sarah Mitchell",
      role: "Homeowner",
      rating: 5,
      text: "Working with this team transformed our home beyond our wildest dreams. Every corner reflects our personality perfectly.",
      project: "Modern Family Home",
    },
    {
      name: "Michael Chen",
      role: "Restaurant Owner",
      rating: 5,
      text: "They created an atmosphere that captures our brand while remaining functional. Our customers constantly compliment the space.",
      project: "Urban Bistro Renovation",
    },
    {
      name: "Emily Rodriguez",
      role: "Tech Startup CEO",
      rating: 5,
      text: "The office redesign changed our culture completely. Collaboration improved and employee satisfaction increased massively.",
      project: "Tech Office Design",
    },
    {
      name: "David Thompson",
      role: "Luxury Condo Owner",
      rating: 5,
      text: "Sophisticated, elegant, and livable. The process was seamless from start to finish.",
      project: "Penthouse Makeover",
    },
    {
      name: "Jessica Park",
      role: "Boutique Owner",
      rating: 5,
      text: "Sales increased significantly after the redesign. The space now feels inviting and premium.",
      project: "Retail Boutique",
    },
    {
      name: "Robert Anderson",
      role: "Property Developer",
      rating: 5,
      text: "Professional, creative, and always on time. Their designs helped us sell properties faster than expected.",
      project: "Luxury Apartments",
    },
  ];

  return (
    <section className="relative bg-gradient-to-br from-emerald-50/30 via-white to-teal-50/20 py-24 sm:py-28 lg:py-32 overflow-hidden">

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
              Client Testimonials
            </p>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-gray-900 mb-6">
            What Our Clients{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
              Say
            </span>
          </h2>

          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-3xl mx-auto font-medium leading-relaxed">
            Real experiences from clients who trusted us with their spaces.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Quote Icon */}
              <FaQuoteRight className="text-4xl text-emerald-200 mb-6" />

              {/* Stars */}
              <div className="flex gap-1 mb-5">
                {[...Array(t.rating)].map((_, i) => (
                  <FaStar key={i} className="text-emerald-500 text-lg sm:text-xl" />
                ))}
              </div>

              {/* Text */}
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
                “{t.text}”
              </p>

              {/* Project */}
              <span className="inline-block px-4 py-2 mb-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-full text-sm font-bold text-emerald-700">
                {t.project}
              </span>

              {/* Client */}
              <div className="pt-5 border-t border-gray-100">
                <h4 className="text-lg sm:text-xl font-bold text-gray-900">
                  {t.name}
                </h4>
                <p className="text-sm sm:text-base text-gray-600">
                  {t.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16 lg:mt-20">
          <p className="text-lg sm:text-xl text-gray-600 mb-6">
            Ready to create your own success story?
          </p>
          <button
            onClick={() => navigate("/contact")} // <-- Navigate to Contact page
            className="px-10 sm:px-12 py-5 sm:py-6 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-lg sm:text-xl font-bold hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105"
          >
            Get Your Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
