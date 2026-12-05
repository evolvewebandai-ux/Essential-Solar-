import { Layout } from '../components/Layout';
import { SectionHeader, FeatureCard, PrimaryButton } from '../components/UI';
import { motion } from 'motion/react';
import { History, Target, Shield, Users, Sun, Zap, Award } from 'lucide-react';

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-24 bg-white overflow-hidden relative">
         <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-light -z-0" />
         <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
               <span className="text-brand-navy font-bold tracking-widest uppercase text-xs mb-4 block">Our Story</span>
               <h1 className="text-5xl md:text-7xl font-display font-bold text-brand-navy mb-8 leading-[1.1]">Powering Jamaica's <br /><span className="text-brand-yellow">Bright Future.</span></h1>
               <p className="text-xl text-brand-muted mb-10 leading-relaxed font-light">
                  Essential Solar Jamaica was founded with a single mission: to empower Jamaican homeowners and businesses with reliable, affordable, and clean energy.
               </p>
               <div className="grid grid-cols-2 gap-8 mb-12">
                  <div>
                     <div className="text-4xl font-display font-bold text-brand-navy mb-2">15+</div>
                     <div className="text-[10px] uppercase font-bold tracking-widest text-brand-muted">Years Experience</div>
                  </div>
                  <div>
                     <div className="text-4xl font-display font-bold text-brand-navy mb-2">1,500+</div>
                     <div className="text-[10px] uppercase font-bold tracking-widest text-brand-muted">Installs</div>
                  </div>
               </div>
            </div>
            <div className="lg:w-1/2 relative">
               <img src="https://images.unsplash.com/photo-1542332213-31f87348057f?auto=format&fit=crop&q=80&w=1000" className="w-full h-auto md:h-[450px] object-cover rounded-[3rem] shadow-2xl relative z-10" alt="Solar Team" />
               <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-brand-yellow rounded-3xl -z-0" />
            </div>
         </div>
      </section>

      {/* Mission/Vision */}
      <section className="py-24 bg-brand-navy text-white">
         <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
               <div className="p-12 rounded-[3rem] bg-white/5 border border-white/10">
                  <div className="w-16 h-16 bg-brand-yellow/10 rounded-2xl flex items-center justify-center mb-8">
                     <Target className="w-8 h-8 text-brand-yellow" />
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-6">Our Mission</h3>
                  <p className="text-white/60 text-lg leading-relaxed">
                     To eliminate energy anxiety for Jamaicans through high-performance solar systems and world-class customer service. We believe energy independence is a fundamental right.
                  </p>
               </div>
               <div className="p-12 rounded-[3rem] bg-white/5 border border-white/10">
                  <div className="w-16 h-16 bg-brand-yellow/10 rounded-2xl flex items-center justify-center mb-8">
                     <History className="text-brand-yellow w-8 h-8" />
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-6">Our Vision</h3>
                  <p className="text-white/60 text-lg leading-relaxed">
                     To see every rooftop in Jamaica acting as a contributor to a sustainable, stable, and decentralized national energy grid.
                  </p>
               </div>
            </div>
         </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4">
            <SectionHeader 
               badge="The Essential Difference"
               title="Why Jamaican Leaders Choose Us"
               subtitle="We don't just sell panels; we build long-term partnerships in energy."
            />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               <FeatureCard icon={Shield} title="Tier-1 Equipment" description="We only source world-leading brands like Jinko, Victron, and Tesla to ensure your system lasts 25+ years." />
               <FeatureCard icon={Users} title="In-House Engineers" description="We don't use subcontractors. Every Essential Solar system is designed and installed by our certified team." delay={0.1} />
               <FeatureCard icon={Sun} title="Local Expertise" description="We understand Jamaican roof types, weather patterns, and the specific JPS grid requirements better than anyone." delay={0.2} />
               <FeatureCard icon={Zap} title="Rapid Support" description="Our Kingston-based support team is always available to ensure your system is performing at its peak." delay={0.3} />
               <FeatureCard icon={Award} title="Fully Certified" description="Licensed by the Board of Examiners and certified for commercial & residential electrical work island-wide." delay={0.4} />
               <FeatureCard icon={History} title="End-to-End Care" description="From permit applications to JPS net billing setup, we handle the entire process so you don't have to." delay={0.5} />
            </div>
         </div>
      </section>
    </Layout>
  );
}
