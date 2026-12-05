import { Layout } from '../components/Layout';
import { SectionHeader, PrimaryButton } from '../components/UI';
import { motion } from 'motion/react';
import { CheckCircle, Zap, Shield, Sun, Droplets, ArrowRight } from 'lucide-react';

import RESIDENTIAL_HERO from '../assets/images/hero_jamaica_solar_1779176159681.png';

export default function Residential() {
  return (
    <Layout transparentNav={true}>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-brand-navy">
        <div className="absolute inset-0 opacity-20">
           <img src={RESIDENTIAL_HERO} className="w-full h-full object-cover" alt="Solar" />
        </div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
           <div className="max-w-3xl">
              <span className="text-brand-yellow font-bold tracking-widest uppercase text-xs mb-4 block">Sustainable Living</span>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">Residential <span className="text-brand-yellow">Energy Freedom.</span></h1>
              <p className="text-xl text-white/70 mb-10 leading-relaxed">
                Transform your home into a clean power plant. Reduce JPS bills by up to 90% and provide your family with 24/7 energy security.
              </p>
              <PrimaryButton>Get A Custom Quote</PrimaryButton>
           </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                 <SectionHeader 
                   centered={false}
                   badge="Why Go Solar"
                   title="Built for the modern Jamaican home."
                   subtitle="Our residential systems are designed to handle high temperatures, coastal air, and the specific energy profiles of Caribbean families."
                 />
                 
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
                    {[
                      { icon: Zap, title: "Bill Reduction", text: "Slash your monthly expenses immediately after installation." },
                      { icon: Shield, title: "Grid Independence", text: "Ignore outages and maintain normal life with backup power." },
                      { icon: Sun, title: "Property Value", text: "Solar homes sell faster and for premium prices in Jamaica." },
                      { icon: Droplets, title: "Sustainability", text: "Reduce your family's carbon footprint and help Jamaica's green goals." }
                    ].map((item, i) => (
                      <div key={i}>
                         <item.icon className="w-10 h-10 text-brand-yellow mb-4" />
                         <h4 className="font-display font-bold text-brand-navy mb-2">{item.title}</h4>
                         <p className="text-sm text-brand-muted leading-relaxed">{item.text}</p>
                      </div>
                    ))}
                 </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-4 pt-12">
                     <img src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&q=80&w=600" className="w-full h-44 sm:h-56 lg:h-64 object-cover rounded-3xl shadow-lg" alt="Solar panel close up" />
                     <img src="https://images.unsplash.com/photo-1611365892117-00ac5ef43c90?auto=format&fit=crop&q=80&w=600" className="w-full h-44 sm:h-56 lg:h-64 object-cover rounded-3xl shadow-lg" alt="Jamaican villa" />
                 </div>
                 <div className="space-y-4">
                     <img src="https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=600" className="w-full h-44 sm:h-56 lg:h-64 object-cover rounded-3xl shadow-lg" alt="Modern home" />
                     <img src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600" className="w-full h-44 sm:h-56 lg:h-64 object-cover rounded-3xl shadow-lg" alt="Installation" />
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Package Cards */}
      <section className="py-24 bg-brand-light">
         <div className="max-w-7xl mx-auto px-4">
            <SectionHeader 
               badge="Solar Packages"
               title="Choose Your Path to Freedom"
               subtitle="Every home is different. We offer flexible tiers to match your budget and energy needs."
            />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { 
                   name: "Starter", 
                   price: "From $850k JMD", 
                   desc: "Perfect for small homes or those starting their solar journey.",
                   features: ["3kW Solar Array", "Hybrid Solar Inverter", "Smart System Monitoring", "Full Installation", "Net Billing Ready"]
                 },
                 { 
                   name: "Energy Freedom", 
                   price: "From $1.8M JMD", 
                   featured: true,
                   desc: "Our most popular package. Full independence for the average family.",
                   features: ["5kW-8kW Solar Array", "LFP High-Cycle Battery Backup", "Critical Load Backup", "Priority 24/7 Support", "Annual Efficiency Check"]
                 },
                 { 
                   name: "Villa Elite", 
                   price: "Custom Pricing", 
                   desc: "Comprehensive power for large luxury properties and high-usage homes.",
                   features: ["12kW+ High-Output Array", "Dual Battery Backup (24h+)", "Whole-Home Backup Planning", "EV Charging Integration", "Concierge Maintenance"]
                 }
               ].map((pkg, i) => (
                 <div key={i} className={`relative p-10 rounded-[2.5rem] flex flex-col h-full transition-all ${pkg.featured ? 'bg-brand-navy text-white shadow-2xl scale-105 z-10' : 'bg-white border border-gray-100 hover:shadow-xl'}`}>
                    {pkg.featured && (
                      <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-yellow text-brand-navy px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase">Most Popular</span>
                    )}
                    <h3 className="text-2xl font-display font-bold mb-2">{pkg.name}</h3>
                    <div className={`text-xl font-bold mb-6 ${pkg.featured ? 'text-brand-yellow' : 'text-brand-navy'}`}>{pkg.price}</div>
                    <p className={`text-sm mb-8 ${pkg.featured ? 'text-white/60' : 'text-brand-muted'}`}>{pkg.desc}</p>
                    
                    <ul className="space-y-4 mb-10 flex-grow">
                       {pkg.features.map((f, j) => (
                         <li key={j} className="flex items-center gap-3 text-sm font-medium">
                            <CheckCircle className={`w-4 h-4 ${pkg.featured ? 'text-brand-yellow' : 'text-green-500'}`} />
                            <span>{f}</span>
                         </li>
                       ))}
                    </ul>
                    
                    <button className={`w-full py-4 rounded-full font-bold text-sm transition-all ${pkg.featured ? 'bg-brand-yellow text-brand-navy' : 'bg-brand-navy text-white hover:bg-brand-navy/90'}`}>
                       Request Details
                    </button>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Financing Teaser */}
      <section className="py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 bg-brand-navy rounded-[3rem] p-12 text-white flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-yellow opacity-10 rounded-full blur-[100px]" />
             <div className="md:w-3/5 relative z-10">
                <h3 className="text-3xl md:text-4xl font-display font-bold mb-6 italic">Convert your JPS bill into an investment.</h3>
                <p className="text-white/60 text-lg mb-8">With our 100% financing options, you can go solar for ZERO down. Your monthly payment is typically lower than your current electricity bill.</p>
                <div className="flex gap-4">
                   <PrimaryButton>View Financing Plans</PrimaryButton>
                </div>
             </div>
             <div className="md:w-2/5 grid grid-cols-2 gap-4 relative z-10 text-center">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                   <div className="text-brand-yellow font-bold text-2xl">0%</div>
                   <div className="text-[10px] uppercase font-bold tracking-widest text-white/40">Interest Options</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                   <div className="text-brand-yellow font-bold text-2xl">84mo</div>
                   <div className="text-[10px] uppercase font-bold tracking-widest text-white/40">Max Terms</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                   <div className="text-brand-yellow font-bold text-2xl">24h</div>
                   <div className="text-[10px] uppercase font-bold tracking-widest text-white/40">Approval</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                   <div className="text-brand-yellow font-bold text-2xl">Easy</div>
                   <div className="text-[10px] uppercase font-bold tracking-widest text-white/40">Apply Online</div>
                </div>
             </div>
          </div>
      </section>
    </Layout>
  );
}
