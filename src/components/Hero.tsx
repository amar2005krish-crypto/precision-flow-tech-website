import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative text-white pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden flex items-center min-h-[85vh]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Advanced Manufacturing Facility" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-steel-dark/95 via-steel-dark/80 to-transparent"></div>
        <div className="absolute inset-0 bg-secondary/20 mix-blend-multiply"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-white text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Precision Hot Runner Systems
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
            World-Class Hot Runner Technology & Solutions
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl font-light">
            Driven by technology, take quality as life and achieve customer satisfaction. Empowering modern manufacturing with precision engineering.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark transition-colors shadow-sm gap-2">
              Get a Quote
              <ArrowRight size={18} />
            </a>
            <a href="#products" className="inline-flex justify-center items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-white hover:bg-white/10 transition-colors backdrop-blur-sm">
              Explore Our Systems
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
