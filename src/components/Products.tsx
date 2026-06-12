import React from 'react';
import { Layers, BoxSelect, Droplet, Thermometer, Wrench, Cog } from 'lucide-react';

const products = [
  {
    title: 'Hot Runner Systems',
    description: 'Custom-tailored solutions including Complex & Integrated systems, Manifold Plates, and specialized Nozzle Systems.',
    icon: <Layers size={24} />,
    image: 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Valve Gate Systems',
    description: 'Offering Conical and Cylindrical Valve Gates (Pneumatic and Hydraulic) for precise gate control, eliminating weld lines, and reducing cycle times.',
    icon: <BoxSelect size={24} />,
    image: 'https://images.unsplash.com/photo-1580983218565-d41c4de4fd5c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Open Gate Systems',
    description: 'Straight-through and Torpedo gates for various plastics, featuring optimized runner shapes for fast color changes and no dead corners.',
    icon: <Droplet size={24} />,
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Temperature Controllers',
    description: 'Ranging from single-zone to 120 zones, featuring ±1℃ accuracy, soft-start dehumidification, and integrated touch screens.',
    icon: <Thermometer size={24} />,
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Spare Parts & Heating',
    description: 'High-quality heaters, thermocouples, cylinders, and valve pins made from special tungsten steel (up to 62HRC hardness).',
    icon: <Wrench size={24} />,
    image: 'https://images.unsplash.com/photo-1530983821650-8b17bce72fb7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Customer Tailored Services',
    description: 'Early-stage CAE mold-flow analysis, 3D design, thermal balance analysis, and rapid, global after-sales support.',
    icon: <Cog size={24} />,
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export default function Products() {
  return (
    <section id="products" className="py-20 bg-steel-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Our Portfolio</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold mb-6">
            Products & Services
          </h3>
          <p className="text-gray-300 text-lg">
            Comprehensive, end-to-end hot runner solutions engineered for the most demanding injection molding applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} className="bg-steel-800 rounded-xl overflow-hidden border border-gray-700 hover:border-primary transition-colors group">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-steel-dark/40 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div className="p-6">
                <div className="w-12 h-12 bg-steel-dark border border-gray-600 rounded-lg flex items-center justify-center text-primary mb-4 -mt-12 relative z-10">
                  {product.icon}
                </div>
                <h4 className="text-xl font-bold mb-3">{product.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
