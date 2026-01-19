import React from "react";
import { 
  FiMapPin, 
  FiMail, 
  FiPhone, 
  FiFacebook, 
  FiInstagram, 
  FiTwitter, 
  FiLinkedin, 
  FiGithub 
} from "react-icons/fi";
import logo from "../assets/elegance.png"; // <- your logo path

const Footer = () => {
  const quickLinks = [
    "Home",
    "About",
    "Services",
    "Testimonials",
    "Contact"
  ];

  const services = [
    "Residential Design",
    "Commercial Spaces",
    "Space Planning",
    "Custom Furniture",
    "Color Consultation",
    "Renovation"
  ];

  const contactInfo = [
    { icon: <FiMapPin />, text: "123 Design Street, New York, NY 10001" },
    { icon: <FiMail />, text: "info@elegance.com" },
    { icon: <FiPhone />, text: "+1 (555) 123-4567" }
  ];

  const socialMedia = [
    { name: "Facebook", icon: <FiFacebook />, link: "#" },
    { name: "Instagram", icon: <FiInstagram />, link: "#" },
    { name: "Twitter", icon: <FiTwitter />, link: "#" },
    { name: "LinkedIn", icon: <FiLinkedin />, link: "#" },
    { name: "GitHub", icon: <FiGithub />, link: "#" }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="absolute top-20 -left-20 w-72 sm:w-96 h-72 sm:h-96 bg-emerald-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 -right-20 w-72 sm:w-96 h-72 sm:h-96 bg-teal-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            
            {/* Company Info */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <img
                  src={logo}
                  alt="logo"
                  className="w-12 h-12 lg:w-14 lg:h-14"
                />
                <span className="text-2xl lg:text-3xl font-black bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Elegance
                </span>
              </div>

              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Creating beautiful, functional spaces that inspire and delight. Your vision, our expertise.
              </p>

              {/* Social Media */}
              <div>
                <h4 className="text-xl font-bold mb-4">Follow Us</h4>
                <div className="flex gap-3 flex-wrap">
                  {socialMedia.map((social, index) => (
                    <a
                      key={index}
                      href={social.link}
                      className="w-12 h-12 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 transform hover:scale-110 shadow-lg"
                      aria-label={social.name}
                    >
                      <span className="text-xl">{social.icon}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">Quick Links</h3>
              <ul className="space-y-4">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                      className="text-lg text-gray-300 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-0 h-0.5 bg-emerald-400 group-hover:w-4 transition-all duration-300"></span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">Our Services</h3>
              <ul className="space-y-4">
                {services.map((service, index) => (
                  <li key={index}>
                    <a
                      href="#services"
                      className="text-lg text-gray-300 hover:text-emerald-400 transition-colors duration-300 flex items-center gap-2 group"
                    >
                      <span className="w-0 h-0.5 bg-emerald-400 group-hover:w-4 transition-all duration-300"></span>
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold mb-6">Contact Us</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                      {info.icon}
                    </div>
                    <p className="text-lg text-gray-300 leading-relaxed pt-2">
                      {info.text}
                    </p>
                  </div>
                ))}
              </div>

              {/* Newsletter */}
              <div className="mt-8">
                <h4 className="text-xl font-bold mb-4">Subscribe to Newsletter</h4>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="flex-1 px-5 py-3 rounded-xl bg-gray-800 border-2 border-gray-700 focus:border-emerald-500 focus:outline-none text-white placeholder-gray-500 text-base transition-colors duration-300"
                  />
                  <button className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-xl font-bold hover:from-emerald-700 hover:to-teal-700 transition-all duration-300 transform hover:scale-105 shadow-lg">
                    → 
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-lg text-gray-400 text-center md:text-left">
              © 2026 Elegance Interior Design. All rights reserved.
            </p>

            <div className="flex flex-wrap gap-4 md:gap-8 justify-center md:justify-start">
              <a href="#" className="text-lg text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-lg text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-lg text-gray-400 hover:text-emerald-400 transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
