import React, { useState } from "react";
import { FiUser, FiMail, FiPhone, FiMessageSquare } from "react-icons/fi";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <section className="relative bg-gradient-to-br from-white via-emerald-50/40 to-teal-50/40 py-16 sm:py-20 lg:py-28">
      
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] bg-emerald-300/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-xl sm:max-w-2xl lg:max-w-3xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <p className="uppercase tracking-widest text-xs sm:text-sm font-bold text-emerald-700 mb-3">
            Contact Us
          </p>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-gray-900 leading-tight mb-4">
            Let’s Talk About Your{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              Project
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto">
            Fill in the form below and we’ll get back to you shortly.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-lg p-6 sm:p-8 md:p-10">
          <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">

            {/* Name */}
            <div>
              <label className="block text-sm sm:text-base font-semibold text-gray-800 mb-1">
                Full Name
              </label>
              <div className="relative">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="w-full pl-11 pr-4 py-3 sm:py-4 rounded-xl border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm sm:text-base font-semibold text-gray-800 mb-1">
                Email Address
              </label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="w-full pl-11 pr-4 py-3 sm:py-4 rounded-xl border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm sm:text-base font-semibold text-gray-800 mb-1">
                Phone Number
              </label>
              <div className="relative">
                <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 234 567 890"
                  className="w-full pl-11 pr-4 py-3 sm:py-4 rounded-xl border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>
            </div>

            {/* Service */}
            <div>
              <label className="block text-sm sm:text-base font-semibold text-gray-800 mb-1">
                Service
              </label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full px-4 py-3 sm:py-4 rounded-xl border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
              >
                <option value="">Select a service</option>
                <option value="residential">Residential Design</option>
                <option value="commercial">Commercial Design</option>
                <option value="renovation">Renovation</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm sm:text-base font-semibold text-gray-800 mb-1">
                Message
              </label>
              <div className="relative">
                <FiMessageSquare className="absolute left-4 top-4 text-gray-400" />
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Tell us about your project..."
                  className="w-full pl-11 pr-4 py-3 sm:py-4 rounded-xl border border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none resize-none"
                />
              </div>
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full py-4 sm:py-5 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-base sm:text-lg hover:shadow-lg transition"
            >
              Send Message
            </button>

          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
