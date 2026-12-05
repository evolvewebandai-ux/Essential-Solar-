import { Layout } from '../components/Layout';
import { SectionHeader, PrimaryButton } from '../components/UI';
import { motion } from 'motion/react';
import { Battery, Zap, ShieldCheck, Moon, Sun, Wind, House, CheckCircle } from 'lucide-react';

import BATTERY_HERO from '../assets/images/battery_backup_system_1779176192719.png';

export default function BatteryPage() {
  return (
    <Layout transparentNav={true}>
      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-brand-navy min-h-[80vh] flex items-center">
         <div className="absolute inset-0 opacity-40 mix-blend-overlay">
            <img src={BATTERY_HERO} alt="Battery" className="w-full h-full object-cover" />
         </div>
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
               <span className="text-brand-yellow font-bold tracking-widest uppercase text-xs mb-4 block">Outage Protection</span>
              <h1 className="text-5xl md:text-7xl font-display font-bold text-white mb-6">Stay Powered. <br /><span className="text-brand-yellow">Stay Calm.</span></h1>
              <p className="text-xl text-white/70 mb-10 leading-relaxed font-light">
                When the grid fails, your life doesn't have to. Our intelligent battery systems provide seamless, automatic backup power for your home or business.
              </p>
              <div className="flex gap-4">
                 <PrimaryButton>Explore Backup Solutions</PrimaryButton>
              </div>
            </div>
         </div>
      </section>

      {/* Comparison: Generator vs Battery */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4">
            <SectionHeader 
               badge="The Smart Choice"
               title="Generator vs. Battery Backup"
               subtitle="Compare the old way of backup power with the clean, modern Essential Solar approach."
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {/* Generator Column */}
               <div className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100 opacity-60">
                  <div className="flex items-center gap-3 mb-8">
                     <Wind className="w-8 h-8 text-brand-navy" />
                     <h3 className="text-2xl font-display font-bold text-brand-navy">Traditional Generators</h3>
                  </div>
                  <ul className="space-y-6">
                     {[
                       "Noisy and disruptive to neighbors",
                       "Requires constant fuel refills & storage",
                       "Delayed start—brief power cut occurs",
                       "High maintenance costs & oil changes",
                       "Emits CO2 and toxic fumes"
                     ].map((item, i) => (
                       <li key={i} className="flex gap-3 text-brand-muted">
                          <XIcon className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                       </li>
                     ))}
                  </ul>
               </div>
               
               {/* Battery Column */}
               <div className="p-10 rounded-[2.5rem] bg-brand-navy text-white shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow opacity-10 rounded-full blur-3xl" />
                  <div className="flex items-center gap-3 mb-8">
                     <Battery className="w-8 h-8 text-brand-yellow" />
                     <h3 className="text-2xl font-display font-bold">Solar Battery Backup</h3>
                  </div>
                  <ul className="space-y-6">
                     {[
                       "Completely silent operation",
                       "Maintenance-free design",
                       "Automatic, sub-20ms seamless transition",
                       "Zero emissions—clean, indoor-safe",
                       "Charges for free from the sun daily"
                     ].map((item, i) => (
                       <li key={i} className="flex gap-3 text-white/80">
                          <CheckCircle className="w-5 h-5 text-brand-yellow shrink-0 mt-0.5" />
                          <span className="font-medium">{item}</span>
                       </li>
                     ))}
                  </ul>
                  <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
                     <div className="text-sm font-bold uppercase tracking-widest text-brand-yellow mb-2">The Winner</div>
                     <p className="text-sm text-white/60 font-light">Lower cost of ownership over 10 years by over 40% vs. fuel generics.</p>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* How it works visuals */}
      <section className="py-24 bg-brand-light">
          <div className="max-w-7xl mx-auto px-4">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1">
                   <div className="relative">
                      <div className="bg-brand-navy rounded-[3rem] p-8 text-white relative z-10 shadow-2xl">
                         <div className="flex items-center justify-between mb-8">
                            <span className="text-xs font-bold uppercase tracking-widest text-white/40">Power Source</span>
                            <div className="flex items-center gap-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-[10px] font-bold">
                               <Zap className="w-3 h-3" /> Grid Down
                            </div>
                         </div>
                         <div className="space-y-6">
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                               <div className="flex items-center gap-3">
                                  <House className="w-5 h-5 text-brand-yellow" />
                                  <span className="text-sm font-bold">Fridge & Lights</span>
                                </div>
                                <span className="text-xs font-bold text-green-400">ACTIVE</span>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                               <div className="flex items-center gap-3">
                                  <Zap className="w-5 h-5 text-brand-yellow" />
                                  <span className="text-sm font-bold">Internet / Wi-Fi</span>
                                </div>
                                <span className="text-xs font-bold text-green-400">ACTIVE</span>
                            </div>
                            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10">
                               <div className="flex items-center gap-3">
                                  <Moon className="w-5 h-5 text-brand-yellow" />
                                  <span className="text-sm font-bold">AC Systems</span>
                                </div>
                                <span className="text-xs font-bold text-brand-yellow/50 italic">LIMITED</span>
                            </div>
                         </div>
                         <div className="mt-8 pt-8 border-t border-white/10 flex justify-between items-end">
                            <div>
                               <div className="text-xs font-bold uppercase text-white/40 mb-1">Battery Level</div>
                               <div className="text-4xl font-display font-bold">84%</div>
                            </div>
                            <div className="text-right">
                               <div className="text-xs font-bold uppercase text-white/40 mb-1">Time Remaining</div>
                               <div className="text-xl font-display font-medium">14h 22m</div>
                            </div>
                         </div>
                      </div>
                      {/* Decorative elements */}
                      <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-yellow/20 rounded-full blur-3xl -z-0" />
                   </div>
                </div>
                <div className="order-1 lg:order-2">
                   <SectionHeader 
                     centered={false}
                     badge="Intelligent Energy"
                     title="Seamless Transition. Zero Stress."
                     subtitle="Our smart inverters detect a grid failure in less than 20 milliseconds—faster than you can blink. Your computers won't restart, and your lights won't even flicker."
                   />
                   <div className="space-y-6 mb-10">
                      {[
                        "Automatic operation—no manual switches needed.",
                        "Prioritize critical loads like medical equipment or servers.",
                        "Quietly recharge via solar even while the grid is down.",
                        "Expandable capacity—add more batteries anytime."
                      ].map((text, i) => (
                        <div key={i} className="flex gap-4">
                           <ShieldCheck className="w-6 h-6 text-brand-navy" />
                           <p className="text-brand-navy font-medium">{text}</p>
                        </div>
                      ))}
                   </div>
                   <PrimaryButton>Request Backup Design</PrimaryButton>
                </div>
             </div>
          </div>
      </section>
    </Layout>
  );
}

function XIcon(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
  );
}
