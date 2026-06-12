import React from 'react';
import { Settings, ShieldCheck, Target } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">About Us</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-steel-dark mb-6">
            Precision Flow Tech HRS India Pvt Ltd
          </h3>
          <p className="text-lg text-steel leading-relaxed">
            We are a professional manufacturer of Hot Runner Systems and a trusted supplier of hot runner spare parts. We bring world-class hot runner technology to our clients, leveraging advanced manufacturing, precision engineering, and years of industry expertise.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-steel-light p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center shadow-sm mb-6 text-secondary">
              <Settings size={28} />
            </div>
            <h4 className="text-xl font-bold text-steel-dark mb-3">Advanced Engineering</h4>
            <p className="text-steel">Leveraging cutting-edge design and analysis tools to optimize flow and thermal performance for every mold.</p>
          </div>

          <div className="bg-steel-light p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center shadow-sm mb-6 text-primary">
              <ShieldCheck size={28} />
            </div>
            <h4 className="text-xl font-bold text-steel-dark mb-3">Uncompromising Quality</h4>
            <p className="text-steel">Strict quality control protocols at every stage, ensuring stable, reliable, and defect-free production systems.</p>
          </div>

          <div className="bg-steel-light p-8 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="w-14 h-14 bg-white rounded-lg flex items-center justify-center shadow-sm mb-6 text-secondary">
              <Target size={28} />
            </div>
            <h4 className="text-xl font-bold text-steel-dark mb-3">Customer Focused</h4>
            <p className="text-steel">Custom-tailored solutions designed to meet exact specifications, backed by rapid and comprehensive after-sales support.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
