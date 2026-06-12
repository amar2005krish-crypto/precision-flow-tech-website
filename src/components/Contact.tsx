import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Get In Touch</h2>
          <h3 className="font-display text-3xl md:text-4xl font-bold text-steel-dark mb-6">
            Contact Us
          </h3>
          <p className="text-lg text-steel">
            Ready to optimize your injection molding process? Reach out to our engineering team today for a custom quote or consultation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          
          {/* Contact Information */}
          <div className="bg-steel-dark p-10 text-white relative overflow-hidden">
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-secondary opacity-20 blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-primary opacity-20 blur-3xl pointer-events-none"></div>
            
            <div className="relative z-10">
              <h4 className="font-display text-2xl font-bold mb-8">Contact Information</h4>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-gray-300">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">Phone</h5>
                    <p className="text-lg text-white font-medium">9110262022</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-gray-300">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">Email</h5>
                    <p className="text-lg text-white font-medium">
                      <a href="mailto:Precisionflowtechhrs@gmail.com" className="hover:text-primary transition-colors">
                        Precisionflowtechhrs@gmail.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-gray-300">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h5 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">Address</h5>
                    <p className="text-base text-gray-200 leading-relaxed">
                      Pavan park 2nd cross,<br />
                      Sadhanakeri, Kusum Nagar,<br />
                      Police Head Quarter's,<br />
                      Dharwad, Karnataka 580008
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-10">
            <h4 className="font-display text-2xl font-bold text-steel-dark mb-6">Send us a message</h4>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-steel mb-2">First Name</label>
                  <input 
                    type="text" 
                    id="firstName" 
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-steel mb-2">Last Name</label>
                  <input 
                    type="text" 
                    id="lastName" 
                    className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-steel mb-2">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                  placeholder="john@company.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-steel mb-2">Subject</label>
                <select 
                  id="subject" 
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors bg-white"
                >
                  <option value="quote">Request a Quote</option>
                  <option value="support">Technical Support</option>
                  <option value="parts">Spare Parts Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-steel mb-2">Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none"
                  placeholder="Please describe your project or inquiry..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full flex justify-center items-center gap-2 px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary-dark transition-colors shadow-sm"
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
