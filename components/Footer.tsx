import React from 'react';
import { Home, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Home className="w-6 h-6 text-blue-500" />
            <h3 className="text-xl font-bold">Luxe Estate</h3>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your trusted partner in luxury real estate. We help you find your dream property with exceptional service and expertise.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">About Us</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">Properties</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">Services</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">Testimonials</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">Blog</a>
        </div>

        {/* Services */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Services</h3>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">Buy Property</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">Sell Property</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">Rent Property</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">Property Management</a>
          <a href="#" className="block text-gray-400 hover:text-white mb-2 transition-colors">Investment Consulting</a>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-semibold mb-4 text-lg">Contact Us</h3>
          <div className="flex items-start gap-3 mb-3">
            <MapPin className="w-5 h-5 text-blue-500 mt-1 flex-shrink-0" />
            <p className="text-gray-400 text-sm">123 Luxury Avenue, Beverly Hills, CA 90210</p>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <Phone className="w-5 h-5 text-blue-500 flex-shrink-0" />
            <a href="tel:+1234567890" className="text-gray-400 hover:text-white text-sm transition-colors">+1 (234) 567-890</a>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <Mail className="w-5 h-5 text-blue-500 flex-shrink-0" />
            <a href="mailto:info@luxeestate.com" className="text-gray-400 hover:text-white text-sm transition-colors">info@luxeestate.com</a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-gray-800">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center text-gray-500 text-sm">
            © 2024 Luxe Estate Properties. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
