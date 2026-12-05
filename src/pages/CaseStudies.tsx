import { Layout } from '../components/Layout';
import { SectionHeader, PrimaryButton } from '../components/UI';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { TrendingUp, Sun, Battery, ArrowRight } from 'lucide-react';

const cases = [
  {
    title: "Luxury North Coast Villa",
    location: "Montego Bay",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800",
    stats: { savings: "$120k/mo", roi: "3.2 Yrs", system: "15kW + Backup" },
    desc: "A sprawling vacation property achieving 100% night-time backup and a massive reduction in air conditioning costs."
  },
  {
    title: "Industrial Warehouse Park",
    location: "Spanish Town",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
    stats: { savings: "$2.1M/mo", roi: "4.1 Yrs", system: "250kW Array" },
    desc: "Large scale deployment offsetting 80% of daytime operational energy for a manufacturing and logistics hub."
  },
  {
    title: "Modern Kingston Family Home",
    location: "Kingston 6",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    stats: { savings: "$45k/mo", roi: "3.8 Yrs", system: "6kW / Hybrid" },
    desc: "Seamless integration into a modern urban home, resulting in a JPS bill that rarely exceeds the minimum charge."
  },
  {
    title: "Eco-Boutique Hotel",
    location: "Negril",
    category: "Hospitality",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=800",
    stats: { savings: "$650k/mo", roi: "4.5 Yrs", system: "80kW + Storage" },
    desc: "Helping a high-end resort position itself as a sustainability leader while ensuring guests never experience a 'brown-out'."
  }
];

export default function CaseStudies() {
  return (
    <Layout>
      <section className="pt-32 pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
           <SectionHeader 
             badge="Proven Success"
             title="Real Impact Across Jamaica"
             subtitle="Explore how our custom solar solutions have transformed energy economics for our clients."
           />
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
              {cases.map((cs, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="group bg-white rounded-[3rem] overflow-hidden border border-gray-100 hover:shadow-2xl transition-all"
                >
                   <div className="h-80 relative overflow-hidden">
                      <img src={cs.image} alt={cs.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-6 left-6 flex gap-2">
                         <span className="px-3 py-1 bg-brand-yellow text-brand-navy text-[10px] font-bold uppercase rounded-full shadow-lg">{cs.category}</span>
                      </div>
                   </div>
                   <div className="p-10">
                      <div className="text-[10px] font-bold text-brand-muted uppercase tracking-[0.2em] mb-2">{cs.location}</div>
                      <h3 className="text-2xl font-display font-bold text-brand-navy mb-4">{cs.title}</h3>
                      <p className="text-brand-muted mb-8 leading-relaxed font-light">{cs.desc}</p>
                      
                      <div className="grid grid-cols-3 gap-4 py-6 border-y border-gray-100 mb-8">
                         <div>
                            <div className="text-lg font-bold text-brand-navy">{cs.stats.savings}</div>
                            <div className="text-[9px] uppercase font-bold tracking-widest text-brand-muted">Avg. Savings</div>
                         </div>
                         <div>
                            <div className="text-lg font-bold text-brand-navy">{cs.stats.roi}</div>
                            <div className="text-[9px] uppercase font-bold tracking-widest text-brand-muted">ROI Period</div>
                         </div>
                         <div>
                            <div className="text-lg font-bold text-brand-navy">{cs.stats.system}</div>
                            <div className="text-[9px] uppercase font-bold tracking-widest text-brand-muted">System Spec</div>
                         </div>
                      </div>
                      
                      <Link to="/contact" className="inline-flex items-center gap-2 font-bold text-brand-navy hover:text-brand-yellow transition-colors group/link">
                         View Full Technical Case <ArrowRight className="w-4 h-4 group-hover/link:translate-x-2 transition-transform" />
                      </Link>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* Stats Board */}
      <section className="py-24 bg-brand-navy text-white">
         <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
               <div className="text-5xl font-display font-bold text-brand-yellow mb-2">12MW+</div>
               <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">Total Capacity Installed</div>
            </div>
            <div>
               <div className="text-5xl font-display font-bold text-brand-yellow mb-2">$1.2B</div>
               <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">Annual Customer Savings (JMD)</div>
            </div>
            <div>
               <div className="text-5xl font-display font-bold text-brand-yellow mb-2">45k</div>
               <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">CO2 Tons Offset</div>
            </div>
            <div>
               <div className="text-5xl font-display font-bold text-brand-yellow mb-2">14/14</div>
               <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">Parishes Served Islandwide</div>
            </div>
         </div>
      </section>
    </Layout>
  );
}
