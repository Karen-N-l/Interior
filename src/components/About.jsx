import React from "react";
import {
  FiTarget,
  FiTrendingUp,
  FiShield,
  FiFeather,
  FiUsers,
  FiBriefcase,
  FiCompass,
} from "react-icons/fi";

const AboutUs = () => {
  const teamMembers = [
    {
      title: "Lead Designer",
      role: "Creative Direction & Concepts",
      icon: <FiCompass />,
      bio: "Guides the creative vision and ensures every design reflects clarity, balance, and purpose.",
    },
    {
      title: "Senior Designer",
      role: "Residential & Commercial Spaces",
      icon: <FiBriefcase />,
      bio: "Transforms spaces into functional and visually appealing environments.",
    },
    {
      title: "Design Strategist",
      role: "Color & Materials",
      icon: <FiTrendingUp />,
      bio: "Focuses on color harmony, textures, and materials that stand the test of time.",
    },
    {
      title: "Project Coordinator",
      role: "Planning & Execution",
      icon: <FiUsers />,
      bio: "Ensures projects are delivered smoothly, on time, and aligned with client expectations.",
    },
  ];

  const values = [
    {
      icon: <FiTarget />,
      title: "Excellence",
      description:
        "We focus on quality, precision, and thoughtful execution in every project.",
    },
    {
      icon: <FiTrendingUp />,
      title: "Innovation",
      description:
        "We embrace modern design ideas and creative solutions tailored to each client.",
    },
    {
      icon: <FiShield />,
      title: "Integrity",
      description:
        "Honest communication and transparency guide our relationships and work.",
    },
    {
      icon: <FiFeather />,
      title: "Sustainability",
      description:
        "We promote designs that are mindful, efficient, and environmentally responsible.",
    },
  ];

  return (
    <section className="relative bg-gradient-to-br from-white via-emerald-50/30 to-teal-50/30 py-16 sm:py-20 lg:py-28 overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] bg-emerald-300/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 px-2 sm:px-0">
          <p className="uppercase tracking-widest text-xs sm:text-sm font-bold text-emerald-700 mb-3">
            About Us
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 mb-4 leading-tight">
            Designing Spaces With{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Purpose & Style
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            We help individuals and businesses bring their ideas to life through
            thoughtful, functional, and modern interior design solutions.
          </p>
        </div>

        {/* Story / Journey Section */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 mb-20">
          {/* Image */}
          <div className="w-full lg:w-1/2 rounded-3xl overflow-hidden shadow-lg flex-shrink-0">
            <img
              src="https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop"
              alt="Our journey since 2010"
              className="w-full h-full object-cover sm:h-[320px] lg:h-[380px]"
            />
          </div>

          {/* Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            <h3 className="text-2xl sm:text-3xl font-black text-gray-900">
              Our Story
            </h3>

            <p className="text-base sm:text-lg text-gray-600">
              We design interiors that balance beauty, comfort, and functionality.
            </p>

            <p className="text-base sm:text-lg text-gray-600">
              Every project is handled with creativity, precision, and respect
              for the client’s vision.
            </p>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row gap-4">
              {[
                { number: "10+", label: "Years Experience" },
                { number: "300+", label: "Projects Completed" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="flex-1 bg-gray-50 p-6 rounded-2xl flex flex-col items-start shadow-md min-w-0"
                >
                  <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <p className="text-sm sm:text-base text-gray-600 font-semibold">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20 px-2 sm:px-0">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">
              Our Core Values
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 sm:p-10 text-center shadow-md hover:shadow-lg transition min-h-[240px] flex flex-col justify-start"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center text-white text-2xl">
                  {value.icon}
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h4>
                <p className="text-sm sm:text-base text-gray-600 flex-1">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="px-2 sm:px-0">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-3">
              Our Team
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 sm:p-10 shadow-md hover:shadow-lg transition min-h-[260px] flex flex-col justify-start"
              >
                <div className="w-16 h-16 mb-4 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center text-white text-2xl">
                  {member.icon}
                </div>
                <h4 className="text-lg sm:text-xl font-bold text-gray-900">
                  {member.title}
                </h4>
                <p className="text-sm font-semibold text-emerald-600 mb-3">
                  {member.role}
                </p>
                <p className="text-sm sm:text-base text-gray-600 flex-1">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
