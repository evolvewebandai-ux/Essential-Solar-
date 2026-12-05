import { Layout } from '../components/Layout';
import { SectionHeader, PrimaryButton } from '../components/UI';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const faqItems = [
  {
    q: "How much does a typical solar system cost in Jamaica?",
    a: "Costs vary depending on your energy usage, but residential systems typically start around $850k JMD. However, because of the high JPS rates, most systems pay for themselves within 3 to 5 years."
  },
  {
    q: "Do I still get a bill from JPS?",
    a: "Yes, you will still have a JPS connection for nighttime or excess usage unless you choose an 100% off-grid system. However, your bill will be significantly reduced, often down to just the minimum connection fee."
  },
  {
    q: "What happens during a power outage?",
    a: "If you have a battery backup system, your power will stay on seamlessly. Without batteries, standard grid-tied solar systems must shut down during outages for safety reasons (to prevent back-feeding the grid while technicians are working)."
  },
  {
    q: "How long is the warranty on the panels?",
    a: "We only install Tier-1 panels which carry a 25-year performance warranty. Our inverters typically have 5-10 year warranties, and we provide a 2-year workmanship warranty on the installation itself."
  },
  {
    q: "Can I sell my excess power back to JPS?",
    a: "Yes! Through JPS's Net Billing program, you can sell excess solar energy back to the grid for credit on your bill. We handle all the application paperwork for you as part of our service."
  },
  {
    q: "Does solar work when it's cloudy or raining?",
    a: "Solar panels still produce energy in overcast conditions, though at a reduced rate. Given Jamaica's high levels of solar irradiance, your system will still provide meaningful energy throughout the year."
  },
  {
    q: "Is my roof suitable for solar?",
    a: "Most roofs in Jamaica are suitable. We perform a detailed structural and shading analysis during our free site assessment to ensure your roof can safely hold the panels and get maximum sun exposure."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Layout>
      <section className="pt-32 pb-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
           <SectionHeader 
             badge="Knowledge Hub"
             title="Common Questions"
             subtitle="Everything you need to know about switching to solar energy in Jamaica."
           />
           
           <div className="mt-12 space-y-4">
              {faqItems.map((item, i) => (
                <div key={i} className="border border-gray-100 rounded-3xl overflow-hidden bg-brand-light">
                   <button 
                     onClick={() => setOpenIndex(openIndex === i ? null : i)}
                     className="w-full p-8 text-left flex justify-between items-center group bg-white hover:bg-brand-yellow/5 transition-colors"
                   >
                      <span className="text-lg font-display font-bold text-brand-navy">{item.q}</span>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${openIndex === i ? 'bg-brand-navy text-white' : 'bg-brand-light text-brand-navy'}`}>
                         {openIndex === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </div>
                   </button>
                   <AnimatePresence>
                      {openIndex === i && (
                        <motion.div 
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                           <div className="p-8 pt-0 text-brand-muted leading-relaxed font-light text-lg">
                              {item.a}
                           </div>
                        </motion.div>
                      )}
                   </AnimatePresence>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-24 bg-brand-navy text-white text-center px-4">
         <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-display font-bold mb-6">Still have questions?</h3>
            <p className="text-white/60 mb-10">Our specialists are happy to chat and walk you through every step of the process.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <PrimaryButton to="/contact">Chat with an Expert</PrimaryButton>
               <button className="px-10 py-5 rounded-full border border-white/20 font-bold hover:bg-white/10 transition-all">WhatsApp Us</button>
            </div>
         </div>
      </section>
    </Layout>
  );
}
