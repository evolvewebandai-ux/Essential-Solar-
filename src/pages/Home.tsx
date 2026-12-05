import { motion } from 'motion/react';
import { Layout } from '../components/Layout';
import { SectionHeader, FeatureCard, PrimaryButton } from '../components/UI';
import { SolarCalculator } from '../components/Calculator';
import { Sun, Zap, Shield, Battery, TrendingDown, Users, CheckCircle, ArrowRight, Star, Quote, Briefcase, DollarSign, Calculator } from 'lucide-react';
import { Link } from 'react-router-dom';

import HERO_IMAGE from '../assets/images/hero_jamaica_solar_1779176159681.png';
import FAMILY_IMAGE from '../assets/images/jamaican_family_solar_1779176208579.png';
import COMMERCIAL_IMAGE from '../assets/images/commercial_solar_kingston_1779176176896.png';
import BATTERY_IMAGE from '../assets/images/battery_backup_system_1779176192719.png';

export default function Home() {
  return (
    <Layout transparentNav={true}>
      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center pt-24 pb-12 md:py-0 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={HERO_IMAGE} 
            alt="Luxury Jamaican Villa with Solar" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/90 via-brand-navy/60 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-3 py-1 rounded-full bg-brand-yellow/20 text-brand-yellow text-[9px] md:text-[10px] font-bold tracking-[0.3em] uppercase mb-4 md:mb-6 border border-brand-yellow/30 backdrop-blur-sm">
                Certified Solar Experts Jamaica
              </span>
              <h1 className="text-3xl sm:text-5xl md:text-7xl font-display font-bold text-white leading-[1.1] mb-4 md:mb-6">
                Cut Your JPS Bill. <br />
                <span className="text-brand-yellow">Own Your Energy.</span>
              </h1>
              <p className="text-sm md:text-xl text-white/80 mb-6 md:mb-10 leading-relaxed font-light max-w-lg md:max-w-none">
                Helping Jamaican homes and businesses switch to reliable solar solutions built for Caribbean conditions. Get 24/7 power, even during outages.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <PrimaryButton to="/book" className="!px-6 !py-4 md:!px-10 md:!py-5 w-full sm:w-auto text-center text-xs">Request Free Assessment</PrimaryButton>
                <button 
                  onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center justify-center gap-3 px-6 py-4 md:px-10 md:py-5 rounded-full border border-white/20 text-white font-bold text-xs uppercase tracking-widest bg-white/5 backdrop-blur-sm hover:bg-white/10 cursor-pointer transition-all w-full sm:w-auto"
                >
                  <Calculator className="w-4 h-4 text-brand-yellow" />
                  Savings Calculator
                </button>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Bottom Bar Stats */}
        <div className="absolute bottom-0 left-0 w-full bg-brand-navy/60 backdrop-blur-md border-t border-white/10 py-8 hidden md:block">
           <div className="max-w-7xl mx-auto px-4 flex justify-between">
              {[
                { label: 'Energy Savings', value: 'UP TO 90%', icon: TrendingDown },
                { label: 'In-House Team', value: 'CERTIFIED', icon: Users },
                { label: 'Happy Customers', value: '1,500+', icon: Star },
                { label: 'Local Support', value: 'KINGSTON HQ', icon: CheckCircle }
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-4">
                   <div className="w-10 h-10 bg-brand-yellow/10 rounded-xl flex items-center justify-center border border-brand-yellow/20">
                      <stat.icon className="w-5 h-5 text-brand-yellow" />
                   </div>
                   <div>
                      <div className="text-white font-bold text-xl leading-none mb-1 tracking-tight">{stat.value}</div>
                      <div className="text-white/40 text-[9px] font-bold tracking-[0.2em] uppercase">{stat.label}</div>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Solutions Overview */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader 
            badge="Tailored Solutions"
            title="Premium Solar Systems"
            subtitle="Engineered for reliability, durability, and maximum performance. We provide comprehensive energy solutions for every need."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Sun}
              title="Residential Solar"
              description="Lower your home's electricity costs and protect your family from rising JPS rates with custom rooftop arrays."
            />
            <FeatureCard 
              icon={Briefcase}
              title="Commercial Solar"
              description="Reduce operational overhead and improve business continuity with high-output commercial installations."
              delay={0.1}
            />
            <FeatureCard 
              icon={Battery}
              title="Battery Backup"
              description="Stay powered when the grid goes down. Silent, automatic, and maintenance-free backup energy."
              delay={0.2}
            />
            <FeatureCard 
              icon={DollarSign}
              title="Easy Financing"
              description="Pay for your solar system with your savings. Flexible payment plans designed for budget-friendly adoption."
              delay={0.3}
            />
            <FeatureCard 
              icon={Shield}
              title="Quality Insurance"
              description="Tier-1 equipment with industry-leading warranties. We only install what we trust for our own homes."
              delay={0.4}
            />
            <FeatureCard 
              icon={Zap}
              title="Smart Monitoring"
              description="Track your energy production and savings in real-time from your smartphone, anywhere in the world."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* Problem/Solution Side-by-Side */}
      <section className="py-24 bg-brand-light overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 lg:flex gap-16 items-center">
            <div className="lg:w-1/2 mb-12 lg:mb-0">
               <div className="relative">
                  <img 
                    src={FAMILY_IMAGE} 
                    alt="Happy family" 
                    className="w-full h-auto md:h-[450px] object-cover rounded-[2.5rem] shadow-2xl relative z-10"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-brand-yellow rounded-3xl -z-0" />
               </div>
            </div>
            <div className="lg:w-1/2">
               <SectionHeader 
                 centered={false}
                 badge="The Solar Advantage"
                 title="Tired of High JPS Bills?"
                 subtitle="Electricity costs in Jamaica are some of the highest in the region. Regain control of your household budget with Essential Solar."
               />
               
               <div className="space-y-6 mb-10">
                  {[
                    "Stop renting your power—start owning it.",
                    "Protect your appliances from power surges and grid instability.",
                    "Gain immediate 24/7 backup power for lights and refrigeration.",
                    "Increase your property value significantly."
                  ].map((benefit, i) => (
                    <div key={i} className="flex gap-4 items-start">
                       <div className="bg-green-100 p-1 rounded-full mt-1">
                          <CheckCircle className="w-5 h-5 text-green-600" />
                       </div>
                       <p className="text-brand-navy font-medium leading-tight">{benefit}</p>
                    </div>
                  ))}
               </div>
               
               <PrimaryButton to="/residential">Explore Residential Packages</PrimaryButton>
            </div>
        </div>
      </section>

      {/* Savings Calculator Section */}
      <section id="calculator" className="py-24 bg-white px-4">
        <div className="max-w-6xl mx-auto">
           <SolarCalculator />
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHeader 
            light
            badge="Our Process"
            title="How Energy Freedom Works"
            subtitle="From initial assessment to your first day of free energy, we handle everything."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", text: "We analyze your bill and energy needs to find the perfect fit." },
              { step: "02", title: "System Design", text: "Our engineers create a custom blueprint for maximum efficiency." },
              { step: "03", title: "Expert Install", text: "Certified technicians install your system with surgical precision." },
              { step: "04", title: "Activation", text: "Enjoy clean, free energy and monitor your savings in real-time." }
            ].map((s, i) => (
              <div key={i} className="relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                <span className="text-4xl font-display font-light text-brand-yellow/30 mb-6 block">{s.step}</span>
                <h3 className="text-xl font-display font-bold mb-3">{s.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
         <div className="max-w-7xl mx-auto px-4">
            <SectionHeader 
              badge="Client Voices"
              title="Trusted By Jamaicans"
            />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { name: "Robert Chin", location: "St. Andrew", quote: "My bill dropped from $45,000 to $5,000 monthly. The system paid for itself faster than I expected." },
                 { name: "Michelle Grant", location: "Montego Bay", quote: "When the grid goes down, I don't even notice. Essential Solar provides total peace of mind for my family." },
                 { name: "Dr. Lloyd Williams", location: "Mandeville", quote: "Cleanest installation I've seen. Professional from the first call to the final inspection." }
               ].map((t, i) => (
                 <div key={i} className="bg-brand-light p-10 rounded-[2rem] border border-gray-100 flex flex-col h-full">
                    <Quote className="w-10 h-10 text-brand-yellow/20 mb-6" />
                    <p className="text-brand-navy font-medium text-lg leading-relaxed mb-8 flex-grow">"{t.quote}"</p>
                    <div>
                       <div className="font-display font-bold text-brand-navy">{t.name}</div>
                       <div className="text-brand-muted text-xs font-bold tracking-widest uppercase">{t.location}</div>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-brand-yellow text-brand-navy text-center px-4">
         <motion.div 
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           className="max-w-3xl mx-auto"
         >
           <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">Ready to stop paying the power company?</h2>
           <p className="text-xl mb-12 font-medium opacity-80">Book your free site assessment today and see what solar can do for your home or business.</p>
           <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/book" className="bg-brand-navy text-white px-10 py-5 rounded-full font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all">
                Book My Assessment
              </Link>
              <Link to="/contact" className="bg-white/20 border-2 border-brand-navy/10 px-10 py-5 rounded-full font-bold hover:bg-white/30 transition-all">
                Contact Sales
              </Link>
           </div>
         </motion.div>
      </section>
    </Layout>
  );
}
