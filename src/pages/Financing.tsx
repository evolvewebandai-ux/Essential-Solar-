import { Layout } from '../components/Layout';
import { SectionHeader, FeatureCard, PrimaryButton } from '../components/UI';
import { Landmark, CreditCard, PieChart, CheckCircle, Smartphone, Calculator } from 'lucide-react';

export default function Financing() {
  return (
    <Layout transparentNav={true}>
      <section className="pt-32 pb-24 bg-brand-navy text-white relative overflow-hidden">
         <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,#F9C80E,transparent)]" />
         </div>
         <div className="max-w-7xl mx-auto px-4 relative z-10">
            <div className="max-w-3xl">
               <span className="text-brand-yellow font-bold tracking-widest uppercase text-xs mb-4 block">Making Energy Accessible</span>
               <h1 className="text-5xl md:text-7xl font-display font-bold mb-8">Go Solar for <span className="text-brand-yellow">$0 Down.</span></h1>
               <p className="text-xl text-white/70 mb-10 leading-relaxed font-light">
                  Don't let the upfront cost hold you back. We partner with Jamaica's leading financial institutions to provide solar loans where your bill savings cover the loan payments.
               </p>
               <PrimaryButton>Check Eligibility</PrimaryButton>
            </div>
         </div>
      </section>

      {/* Financing Steps */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
           <SectionHeader 
             badge="How It Works"
             title="The Smart Financing Process"
             subtitle="We make it easy to transition from paying rent on power to owning your infrastructure."
           />
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              {[
                { icon: Landmark, title: "Pre-Approval", text: "We work with NCB, Sagicor, and Scotiabank to get you pre-approved within 48 hours." },
                { icon: Smartphone, title: "Zero Out-of-Pocket", text: "Many clients choose plans with no down payment required, keeping your cash for other needs." },
                { icon: PieChart, title: "Self-Funding", text: "The money you WERE paying JPS now pays for your own solar asset. It's a net-zero cost transition." }
              ].map((item, i) => (
                <div key={i} className="group">
                   <div className="w-20 h-20 bg-brand-light rounded-[2rem] flex items-center justify-center mx-auto mb-8 transition-all group-hover:bg-brand-yellow group-hover:scale-110">
                      <item.icon className="w-8 h-8 text-brand-navy" />
                   </div>
                   <h3 className="text-xl font-display font-bold text-brand-navy mb-4">{item.title}</h3>
                   <p className="text-brand-muted leading-relaxed font-light">{item.text}</p>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Comparison Board */}
      <section className="py-24 bg-brand-light">
         <div className="max-w-7xl mx-auto px-4">
            <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col lg:flex-row border border-gray-100">
               <div className="lg:w-1/2 p-12 lg:p-20 bg-brand-navy text-white">
                  <h3 className="text-3xl font-display font-bold mb-8 italic">The Traditional Path</h3>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-white/40 mb-12">Paying JPS for 10 Years</div>
                  <div className="space-y-8">
                     <div className="flex justify-between items-end border-b border-white/10 pb-4">
                        <span className="text-white/60">Estimated Monthly Bill</span>
                        <span className="text-xl font-bold font-display">$65,000</span>
                     </div>
                     <div className="flex justify-between items-end border-b border-white/10 pb-4">
                        <span className="text-white/60">Interest / ROI</span>
                        <span className="text-xl font-bold font-display text-red-400">0% (Lost Money)</span>
                     </div>
                     <div className="flex justify-between items-end">
                        <span className="text-white/60 font-medium">10 Year Total Cost</span>
                        <span className="text-3xl font-bold font-display text-brand-yellow">$7.8M+</span>
                     </div>
                  </div>
                  <p className="mt-12 text-sm text-white/40 leading-relaxed font-light italic text-center">Calculated at current JPS rates with 5% annual inflation.</p>
               </div>
               
               <div className="lg:w-1/2 p-12 lg:p-20 relative">
                  <div className="absolute top-6 right-10 flex gap-2">
                     <div className="w-4 h-4 bg-brand-yellow rounded-full animate-ping" />
                     <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy">Recommended</span>
                  </div>
                  <h3 className="text-3xl font-display font-bold mb-8 text-brand-navy">The Essential Solar Path</h3>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-brand-muted mb-12">Solar Loan for 7 Years</div>
                  <div className="space-y-8">
                     <div className="flex justify-between items-end border-b border-gray-100 pb-4">
                        <span className="text-brand-muted">Monthly Loan Payment</span>
                        <span className="text-xl font-bold font-display text-brand-navy">$58,000</span>
                     </div>
                     <div className="flex justify-between items-end border-b border-gray-100 pb-4">
                        <span className="text-brand-muted">Post-Loan Monthly Cost</span>
                        <span className="text-xl font-bold font-display text-green-600">$0 (Free Power)</span>
                     </div>
                     <div className="flex justify-between items-end">
                        <span className="text-brand-navy font-bold">10 Year Total Cost</span>
                        <span className="text-3xl font-bold font-display text-brand-navy">$4.8M</span>
                     </div>
                  </div>
                  
                  <div className="mt-12 p-8 bg-brand-light rounded-2xl flex items-center gap-6">
                     <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                        <Calculator className="w-6 h-6 text-brand-yellow" />
                     </div>
                     <div>
                        <div className="text-lg font-bold text-green-600 leading-none mb-1">$3,000,000 SAVED</div>
                        <div className="text-xs text-brand-muted">Equity built over 10 years instead of lost rent.</div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Lending Partners */}
      <section className="py-24 bg-white">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-brand-muted mb-12">Our Finance Partners</h3>
            <div className="flex flex-wrap justify-center items-center gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
               <div className="font-display text-3xl font-black italic">NCB</div>
               <div className="font-display text-3xl font-black italic">SAGICOR</div>
               <div className="font-display text-3xl font-black italic">SCOTIABANK</div>
               <div className="font-display text-3xl font-black italic">CIBC</div>
               <div className="font-display text-3xl font-black italic">JN BANK</div>
            </div>
         </div>
      </section>
    </Layout>
  );
}
