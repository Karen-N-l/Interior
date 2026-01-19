import React from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative bg-gradient-to-br from-emerald-50/30 via-white to-teal-50/20 pt-28 sm:pt-32 lg:pt-36 pb-24 sm:pb-28 lg:pb-32 overflow-hidden">
      
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-16 sm:top-20 left-4 sm:left-10 w-64 sm:w-96 h-64 sm:h-96 bg-emerald-200/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-16 sm:bottom-20 right-4 sm:right-20 w-64 sm:w-96 h-64 sm:h-96 bg-teal-200/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-20 items-center px-4 sm:px-6 lg:px-24">

        {/* LEFT CONTENT */}
        <div className="space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-2 px-4 sm:px-5 py-1 sm:py-2 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-full border border-emerald-100">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <p className="uppercase tracking-widest text-xs sm:text-sm font-bold text-emerald-700">
              Interior Design Studio
            </p>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black leading-[1.1] sm:leading-[1.1] text-gray-900 tracking-tight">
            Elegant interiors <br />
            designed for{" "}
            <span className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 bg-clip-text text-transparent">
              modern living
            </span>
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 max-w-full sm:max-w-2xl leading-relaxed font-medium">
            We create timeless interior spaces that blend beauty, comfort,
            and functionality tailored to your lifestyle.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 sm:gap-5 pt-2">
            {/* Learn More -> About Us */}
            <button
              onClick={() => navigate("/about")}
              className="group relative px-8 sm:px-12 py-4 sm:py-6 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-lg sm:text-xl font-bold hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 overflow-hidden transform hover:scale-105"
            >
              <span className="relative z-10">Learn More</span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 to-teal-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            {/* Book Consultation -> Contact */}
            <button
              onClick={() => navigate("/contact")}
              className="group px-8 sm:px-12 py-4 sm:py-6 rounded-full border-2 border-emerald-200 bg-white/80 backdrop-blur-sm text-lg sm:text-xl font-bold text-gray-800 hover:border-emerald-400 hover:bg-emerald-50 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
            >
              Book Consultation
              <span className="inline-block ml-2 transform group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative group mt-10 lg:mt-0">
          <div className="absolute -inset-3 sm:-inset-4 bg-gradient-to-br from-emerald-400/20 to-teal-400/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 w-16 sm:w-24 h-16 sm:h-24 border-4 border-emerald-200/50 rounded-full"></div>
          <div className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 w-24 sm:w-32 h-24 sm:h-32 border-4 border-teal-200/50 rounded-full"></div>

          <div className="relative bg-gradient-to-br from-emerald-100/50 to-teal-100/50 p-2 sm:p-3 rounded-3xl backdrop-blur-sm">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
                alt="Luxury interior"
                className="relative w-full h-[240px] sm:h-[360px] md:h-[440px] lg:h-[500px] object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
