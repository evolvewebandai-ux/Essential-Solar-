import { Layout } from '../components/Layout';
import { SectionHeader, FeatureCard, PrimaryButton } from '../components/UI';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Building2, TrendingUp, ShieldCheck, Zap, Factory, ShoppingBag, Landmark, ArrowRight, CheckCircle } from 'lucide-react';

import COMMERCIAL_HERO from '../assets/images/commercial_solar_kingston_1779176176896.png';

export default function Commercial() {
  return (
    <Layout transparentNav={true}>
      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-brand-navy overflow-hidden">
        <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:block opacity-40">
           <img src={COMMERCIAL_HERO} className="w-full h-full object-cover" alt="Commercial Solar" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
           <div className="max-w-2xl">
              <span className="text-brand-yellow font-bold tracking-widest uppercase text-xs mb-4 block">Corporate Energy Solutions</span>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">Scale Your Business with <span className="text-brand-yellow">Clean Power.</span></h1>
              <p className="text-xl text-white/70 mb-10 leading-relaxed">
                Transform energy from a variable operating cost into a predictable business advantage. We help Jamaican enterprises achieve ROI and sustainability at scale.
              </p>
              <div className="flex gap-4">
                 <PrimaryButton>Request Enterprise Audit</PrimaryButton>
                 <button className="px-8 py-4 rounded-full border border-white/30 text-white font-bold hover:bg-white/10 transition-all">Download Corporate Deck</button>
              </div>
           </div>
        </div>
      </section>

      {/* Sector Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader 
            badge="Industries We Serve"
            title="Energy Strategy for Every Sector"
            subtitle="From manufacturing facilities to hotel chains, we design systems that meet industrial-scale demands."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Factory, title: "Manufacturing", text: "Lock in electricity rates for decades and improve your bottom line." },
              { icon: ShoppingBag, title: "Retail & Malls", text: "Offset huge cooling costs while showing customers your green commitment." },
              { icon: Building2, title: "Offices", text: "Ensure business continuity with zero-downtime transition systems." },
              { icon: Landmark, title: "Villas & Hotels", text: "Premium guest experiences without the disruption of grid outages." }
            ].map((sector, i) => (
              <div key={i} className="p-8 rounded-3xl border border-gray-100 bg-brand-light hover:shadow-xl transition-all group">
                 <sector.icon className="w-12 h-12 text-brand-navy mb-6 group-hover:scale-110 transition-transform" />
                 <h3 className="text-xl font-display font-bold text-brand-navy mb-3">{sector.title}</h3>
                 <p className="text-sm text-brand-muted leading-relaxed">{sector.text}</p>
                 <div className="mt-8 flex items-center gap-2 text-brand-navy font-bold text-xs uppercase tracking-widest">
                    Learn More <ArrowRight className="w-4 h-4" />
                 </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Proof Section */}
      <section className="py-24 bg-brand-navy text-white">
         <div className="max-w-7xl mx-auto px-4 flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
               <SectionHeader 
                 centered={false}
                 light
                 badge="The ROI Case"
                 title="Solar is a 20%+ IRR Investment."
                 subtitle="With Jamaica's energy rates, commercial solar installations typically pay for themselves in 3-5 years, providing free power for 20+ years after."
               />
               
               <div className="space-y-8 mb-12">
                  <div className="flex gap-6">
                     <div className="w-14 h-14 bg-white/10 rounded-2xl shrink-0 flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-brand-yellow" />
                     </div>
                     <div>
                        <h4 className="text-xl font-display font-bold mb-1">Accelerated Depreciation</h4>
                        <p className="text-white/50 text-sm">Solar equipment qualifies for tax incentives that improve first-year cash flow.</p>
                     </div>
                  </div>
                  <div className="flex gap-6">
                     <div className="w-14 h-14 bg-white/10 rounded-2xl shrink-0 flex items-center justify-center">
                        <ShieldCheck className="w-6 h-6 text-brand-yellow" />
                     </div>
                     <div>
                        <h4 className="text-xl font-display font-bold mb-1">Risk Mitigation</h4>
                        <p className="text-white/50 text-sm">Hedge against future utility rate hikes and currency fluctuations.</p>
                     </div>
                  </div>
               </div>
               
               <PrimaryButton>Speak to an Energy Strategist</PrimaryButton>
            </div>
            <div className="lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-4">
               {[
                 { label: "Payback Period", val: "3.8 Yrs" },
                 { label: "Avg. 25yr Savings", val: "$45M JMD" },
                 { label: "System Uptime", val: "99.98%" },
                 { label: "Project Life", val: "30 Years" }
               ].map((stat, i) => (
                 <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-3xl text-center">
                    <div className="text-4xl font-display font-bold text-brand-yellow mb-2">{stat.val}</div>
                    <div className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">{stat.label}</div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Commercial Case Study Preview */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
               <div className="max-w-xl">
                  <span className="text-brand-navy font-bold tracking-widest uppercase text-[10px] mb-4 block">Proven Results</span>
                  <h2 className="text-4xl font-display font-bold text-brand-navy">Success at Scale.</h2>
               </div>
               <Link to="/case-studies" className="text-brand-navy font-bold flex items-center gap-2 border-b-2 border-brand-yellow pb-1">View All Case Studies</Link>
            </div>
            
            <div className="group relative rounded-[2.5rem] overflow-hidden shadow-2xl h-[500px]">
               <img src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Warehouse solar" />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/40 to-transparent" />
               <div className="absolute bottom-0 left-0 p-12 text-white max-w-2xl">
                  <div className="flex gap-4 mb-4">
                     <span className="px-3 py-1 bg-brand-yellow text-brand-navy text-[10px] font-bold uppercase rounded-full">Manufacturing</span>
                     <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold uppercase rounded-full">250kW System</span>
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-4">Spanish Town Logistics Center</h3>
                  <p className="text-white/70 mb-8 font-light">Reduced peak-hour grid dependence by 75%, resulting in a monthly saving of $2.4M JMD.</p>
                  <div className="flex items-center gap-12">
                     <div>
                        <div className="text-2xl font-display font-bold text-brand-yellow">$28.8M</div>
                        <div className="text-[10px] uppercase font-bold tracking-widest text-white/40">Annual Savings</div>
                     </div>
                     <div>
                        <div className="text-2xl font-display font-bold text-brand-yellow">-140T</div>
                        <div className="text-[10px] uppercase font-bold tracking-widest text-white/40">CO2 Per Year</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Business Continuity CTA */}
      <section className="py-24 bg-brand-light">
          <div className="max-w-7xl mx-auto px-4 text-center">
             <div className="max-w-3xl mx-auto">
                <h2 className="text-4xl font-display font-bold text-brand-navy mb-6">Never Lose a Working Hour to Grid Failure.</h2>
                <p className="text-lg text-brand-muted mb-10">Our enterprise battery backup systems transition in milliseconds, keeping your servers, machinery, and teams online during outages.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                   <div className="flex items-center gap-3 justify-center mb-4 sm:mb-0">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-bold text-brand-navy">24/7 Monitoring</span>
                   </div>
                   <div className="flex items-center gap-3 justify-center mb-4 sm:mb-0">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-bold text-brand-navy">Rapid ROI</span>
                   </div>
                   <div className="flex items-center gap-3 justify-center">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                      <span className="text-sm font-bold text-brand-navy">Proactive Support</span>
                   </div>
                </div>
                <div className="mt-12">
                    <PrimaryButton to="/book">Schedule a Facility Audit</PrimaryButton>
                </div>
             </div>
          </div>
      </section>
    </Layout>
  );
}
