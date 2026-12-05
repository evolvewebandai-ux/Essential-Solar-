import { Layout } from '../components/Layout';
import { SectionHeader, PrimaryButton } from '../components/UI';
import { motion } from 'motion/react';
import React, { useState } from 'react';
import { User, Phone, Mail, MapPin, MessageSquare, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Layout>
      <section className="pt-32 pb-24 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                 <SectionHeader 
                   centered={false}
                   badge="Get In Touch"
                   title="Have questions? We're here to help."
                   subtitle="Whether you're ready to start or just exploring options, our team of energy experts is ready to assist you."
                 />
                 
                 <div className="space-y-8 mt-12">
                    <div className="flex gap-6 bg-white p-6 rounded-2xl shadow-sm">
                       <div className="w-12 h-12 bg-brand-navy rounded-xl flex items-center justify-center shrink-0">
                          <MapPin className="text-brand-yellow w-6 h-6" />
                       </div>
                       <div>
                          <h4 className="font-display font-bold text-brand-navy mb-1">Our HQ Office</h4>
                          <p className="text-brand-muted text-sm leading-relaxed">123 Hope Road, Kingston 6, Jamaica</p>
                       </div>
                    </div>
                    
                    <div className="flex gap-6 bg-white p-6 rounded-2xl shadow-sm">
                       <div className="w-12 h-12 bg-brand-navy rounded-xl flex items-center justify-center shrink-0">
                          <Phone className="text-brand-yellow w-6 h-6" />
                       </div>
                       <div>
                          <h4 className="font-display font-bold text-brand-navy mb-1">Call Us</h4>
                          <p className="text-brand-muted text-sm leading-relaxed">+1 (876) 555-SOLAR</p>
                          <p className="text-brand-muted text-xs uppercase tracking-widest mt-1 font-bold">Mon-Fri 8am-5pm</p>
                       </div>
                    </div>
                    
                    <div className="flex gap-6 bg-white p-6 rounded-2xl shadow-sm">
                       <div className="w-12 h-12 bg-brand-navy rounded-xl flex items-center justify-center shrink-0">
                          <Mail className="text-brand-yellow w-6 h-6" />
                       </div>
                       <div>
                          <h4 className="font-display font-bold text-brand-navy mb-1">Email Us</h4>
                          <p className="text-brand-muted text-sm leading-relaxed">info@essentialsolar.jm</p>
                       </div>
                    </div>
                 </div>

                 {/* Mock Map Placeholder */}
                 <div className="mt-12 rounded-[2rem] overflow-hidden bg-gray-200 h-64 relative grayscale border border-gray-100">
                    <div className="absolute inset-0 flex items-center justify-center text-brand-navy/30 font-bold uppercase tracking-widest text-xs">
                        Interactive Map Placeholder
                    </div>
                 </div>
              </div>

              <div>
                 <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100">
                    {submitted ? (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="py-20 text-center"
                      >
                         <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-green-600" />
                         </div>
                         <h3 className="text-3xl font-display font-bold text-brand-navy mb-4">Message Sent!</h3>
                         <p className="text-brand-muted mb-8 text-lg">Thank you for reaching out. One of our experts will contact you within 24 hours.</p>
                         <button onClick={() => setSubmitted(false)} className="text-brand-navy font-bold flex items-center gap-2 mx-auto border-b-2 border-brand-yellow pb-1">Send another message</button>
                      </motion.div>
                    ) : (
                      <>
                        <h3 className="text-2xl font-display font-bold text-brand-navy mb-8">Send a Quick Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                              <div className="space-y-2">
                                 <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">First Name</label>
                                 <input type="text" required className="w-full bg-brand-light border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-yellow outline-none transition-all" />
                              </div>
                              <div className="space-y-2">
                                 <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Last Name</label>
                                 <input type="text" required className="w-full bg-brand-light border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-yellow outline-none transition-all" />
                              </div>
                           </div>
                           <div className="space-y-2">
                              <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Email Address</label>
                              <input type="email" required className="w-full bg-brand-light border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-yellow outline-none transition-all" />
                           </div>
                           <div className="space-y-2">
                              <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Phone Number</label>
                              <input type="tel" required className="w-full bg-brand-light border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-yellow outline-none transition-all" />
                           </div>
                           <div className="space-y-2">
                              <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">I'm Interested In...</label>
                              <select className="w-full bg-brand-light border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-yellow outline-none transition-all appearance-none cursor-pointer">
                                 <option>Residential Solar</option>
                                 <option>Commercial Solar</option>
                                 <option>Battery Backup Only</option>
                                 <option>Maintenance Request</option>
                                 <option>Something Else</option>
                              </select>
                           </div>
                           <div className="space-y-2">
                              <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Your Message</label>
                              <textarea rows={4} className="w-full bg-brand-light border-none rounded-xl p-4 focus:ring-2 focus:ring-brand-yellow outline-none transition-all resize-none"></textarea>
                           </div>
                           <button type="submit" className="w-full bg-brand-navy text-white font-bold py-5 rounded-xl hover:bg-brand-navy/90 transition-all flex items-center justify-center gap-3 shadow-xl">
                              Send Message <Send className="w-5 h-5" />
                           </button>
                        </form>
                      </>
                    )}
                 </div>
              </div>
           </div>
        </div>
      </section>
    </Layout>
  );
}
