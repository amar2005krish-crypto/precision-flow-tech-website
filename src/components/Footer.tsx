import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-steel-dark text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="flex flex-col items-center md:items-start">
            <div className="font-display font-bold text-xl tracking-tight mb-2">
              <span className="text-primary">HRS</span> <span className="text-gray-200">PRECISION FLOW TECH</span>
            </div>
            <p className="text-gray-400 text-sm max-w-sm text-center md:text-left">
              Driven by technology, take quality as life and achieve customer satisfaction.
            </p>
          </div>

          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-steel-700 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-colors">
              <span className="sr-only">LinkedIn</span>
              <Linkedin size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-steel-700 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-colors">
              <span className="sr-only">Twitter</span>
              <Twitter size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-steel-700 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-colors">
              <span className="sr-only">Facebook</span>
              <Facebook size={20} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-steel-700 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition-colors">
              <span className="sr-only">Instagram</span>
              <Instagram size={20} />
            </a>
          </div>

        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Precision Flow Tech HRS India Pvt Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
