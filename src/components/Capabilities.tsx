import React from 'react';
import { Cpu, CheckCircle, Clock } from 'lucide-react';

export default function Capabilities() {
  return (
    <section id="capabilities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Why Choose Us</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-steel-dark mb-6">
            Key Capabilities
          </h3>
        </div>

        <div className="space-y-16">
          {/* Capability 1 */}
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Advanced CNC Manufacturing" 
                className="rounded-2xl shadow-xl border border-gray-100"
              />
            </div>
            <div className="w-full md:w-1/2">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <Cpu size={24} />
              </div>
              <h4 className="text-2xl font-bold text-steel-dark mb-4">Advanced Manufacturing</h4>
              <p className="text-steel text-lg mb-6 leading-relaxed">
                Utilizing high-precision Mazak and OKUMA CNCs imported from Japan. Our state-of-the-art facility guarantees extreme machining accuracy and stability for every component we produce, laying the foundation for reliable hot runner performance.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-steel">
                  <CheckCircle className="text-primary mt-1 flex-shrink-0" size={18} />
                  <span>High-precision Japanese CNC machinery</span>
                </li>
                <li className="flex items-start gap-3 text-steel">
                  <CheckCircle className="text-primary mt-1 flex-shrink-0" size={18} />
                  <span>Extreme machining accuracy tolerances</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Capability 2 */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <div className="w-full md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1581090122319-8fab9528eaaa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Quality Inspection" 
                className="rounded-2xl shadow-xl border border-gray-100"
              />
            </div>
            <div className="w-full md:w-1/2">
              <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary mb-6">
                <CheckCircle size={24} />
              </div>
              <h4 className="text-2xl font-bold text-steel-dark mb-4">Strict Quality Inspection</h4>
              <p className="text-steel text-lg mb-6 leading-relaxed">
                Quality isn't just a goal; it's our lifeblood. We employ comprehensive testing protocols using advanced metrology equipment to ensure flawless quality before any system leaves our facility.
              </p>
              <ul className="space-y-3 inline-grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                <li className="flex items-start gap-3 text-steel">
                  <CheckCircle className="text-secondary mt-1 flex-shrink-0" size={18} />
                  <span>CMM (Coordinate Measuring Machines)</span>
                </li>
                <li className="flex items-start gap-3 text-steel">
                  <CheckCircle className="text-secondary mt-1 flex-shrink-0" size={18} />
                  <span>High-resolution Projectors</span>
                </li>
                <li className="flex items-start gap-3 text-steel">
                  <CheckCircle className="text-secondary mt-1 flex-shrink-0" size={18} />
                  <span>Valve Pin Cylindricity Gauges</span>
                </li>
                <li className="flex items-start gap-3 text-steel">
                  <CheckCircle className="text-secondary mt-1 flex-shrink-0" size={18} />
                  <span>Advanced Hardness Testers</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Capability 3 */}
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1580983546224-ea66d8ba1bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Short Lead Times" 
                className="rounded-2xl shadow-xl border border-gray-100"
              />
            </div>
            <div className="w-full md:w-1/2">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6">
                <Clock size={24} />
              </div>
              <h4 className="text-2xl font-bold text-steel-dark mb-4">Short Lead Times</h4>
              <p className="text-steel text-lg mb-6 leading-relaxed">
                Speed to market is critical for our customers. We've optimized our entire workflow with standardized modular options, allowing for dramatically shortened design phases and accelerated manufacturing lead times without compromising quality.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-steel">
                  <CheckCircle className="text-primary mt-1 flex-shrink-0" size={18} />
                  <span>Standardized modular components</span>
                </li>
                <li className="flex items-start gap-3 text-steel">
                  <CheckCircle className="text-primary mt-1 flex-shrink-0" size={18} />
                  <span>Rapid prototyping and delivery</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
