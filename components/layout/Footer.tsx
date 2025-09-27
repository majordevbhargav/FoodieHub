'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-orange-600">🍕 FoodieHub</span>
            </div>
            <p className="text-gray-300">
              Delicious food delivered to your door. Fast, fresh, and reliable food delivery service.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-600 transition-colors">
                <Facebook className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-600 transition-colors">
                <Twitter className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-600 transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-gray-300 hover:text-orange-600 transition-colors">Home</Link></li>
              <li><Link href="/restaurants" className="text-gray-300 hover:text-orange-600 transition-colors">Restaurants</Link></li>
              <li><Link href="/about" className="text-gray-300 hover:text-orange-600 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-orange-600 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Customer Service</h3>
            <ul className="space-y-2">
              <li><Link href="/help" className="text-gray-300 hover:text-orange-600 transition-colors">Help Center</Link></li>
              <li><Link href="/terms" className="text-gray-300 hover:text-orange-600 transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-gray-300 hover:text-orange-600 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/faq" className="text-gray-300 hover:text-orange-600 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <div className="space-y-2">
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-orange-600" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2 text-orange-600" />
                <span className="text-gray-300">support@foodiehub.com</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-orange-600" />
                <span className="text-gray-300">123 Food Street, City, State</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            © 2024 FoodieHub. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;