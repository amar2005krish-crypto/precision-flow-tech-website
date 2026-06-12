import React from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    content: "HRS Precision Flow Tech delivered an exceptional hot runner system that significantly reduced our cycle times. Their attention to detail and customer support are unmatched. The thermal balance analysis provided early on saved us weeks of trial and error.",
    name: "Sarah Jenkins",
    role: "VP of Manufacturing",
    company: "AutoMould Inc.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    content: "The valve gate systems provided by HRS have completely eliminated weld lines on our premium automotive interior parts. Their high-precision Japanese CNC manufacturing really shows in the quality of the manifolds. Highly recommend their engineering expertise.",
    name: "David Chen",
    role: "Chief Engineer",
    company: "PolyTech Plastics",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  },
  {
    content: "Their temperature controllers and rapid after-sales response have ensured our production lines stay running 24/7 with near-zero downtime. The standardized modular components meant we got our system up and running faster than expected. A truly reliable partner.",
    name: "Marcus Vogt",
    role: "Operations Director",
    company: "EuroMolding Solutions",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-steel-light border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Client Success</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-steel-dark mb-6">
            What Our Clients Say
          </h3>
          <p className="text-lg text-steel">
            Hear from industry leaders who have transformed their plastic injection processes with our precision hot runner technology.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 relative">
              <Quote className="text-primary/10 absolute top-6 right-6 w-12 h-12" />
              
              <div className="mb-6 relative z-10">
                {/* 5-star rating */}
                <div className="flex text-[#F59E0B] mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-steel italic leading-relaxed">"{testimonial.content}"</p>
              </div>
              
              <div className="flex items-center gap-4 border-t border-gray-100 pt-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                />
                <div>
                  <h4 className="font-bold text-steel-dark">{testimonial.name}</h4>
                  <p className="text-sm text-steel">{testimonial.role}</p>
                  <p className="text-sm text-primary font-medium">{testimonial.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
