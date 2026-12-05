import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calculator, Zap, DollarSign, TrendingUp } from 'lucide-react';

export function SolarCalculator() {
  const [bill, setBill] = useState(50000);
  const [propertyType, setPropertyType] = useState('residential');
  const [savings, setSavings] = useState({ monthly: 0, annual: 0, payback: 0 });

  useEffect(() => {
    const rate = propertyType === 'residential' ? 0.85 : 0.75; // Estimated savings %
    const monthly = bill * rate;
    const annual = monthly * 12;
    const systemCost = bill * 40; // Rough estimate multiplier for system size vs bill
    const payback = Math.round((systemCost / (bill * rate)) / 12 * 10) / 10;
    
    setSavings({ 
      monthly: Math.round(monthly), 
      annual: Math.round(annual), 
      payback: Math.max(payback, 4.5) 
    });
  }, [bill, propertyType]);

  return (
    <div className="bg-brand-navy rounded-[2rem] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
      {/* Decorative background sun */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-yellow/10 rounded-full blur-3xl" />
      
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
            <Calculator className="w-4 h-4 text-brand-yellow" />
            Solar Savings Estimator
          </div>
          <h3 className="text-3xl font-display font-bold mb-6">Estimate your energy freedom.</h3>
          <p className="text-white/60 mb-8 max-w-md">
            See how much you could save by switching to Essential Solar. Our systems are optimized for maximum yield in the Jamaican sun.
          </p>
          
          <div className="space-y-8">
            <div>
              <div className="flex justify-between items-center mb-4">
                <label className="text-sm font-bold uppercase tracking-wider text-white/80">Monthly JPS Bill (JMD)</label>
                <span className="text-2xl font-display font-bold text-brand-yellow">${bill.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="10000" 
                max="500000" 
                step="5000"
                value={bill}
                onChange={(e) => setBill(parseInt(e.target.value))}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer accent-brand-yellow"
              />
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={() => setPropertyType('residential')}
                className={`flex-1 py-3 px-6 rounded-xl font-bold text-sm transition-all ${propertyType === 'residential' ? 'bg-brand-yellow text-brand-navy shadow-lg' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}
              >
                Residential
              </button>
              <button 
                onClick={() => setPropertyType('commercial')}
                className={`flex-1 py-3 px-6 rounded-xl font-bold text-sm transition-all ${propertyType === 'commercial' ? 'bg-brand-yellow text-brand-navy shadow-lg' : 'bg-white/5 border border-white/10 hover:bg-white/10'}`}
              >
                Commercial
              </button>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <motion.div 
            key={`monthly-${savings.monthly}`}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl"
          >
            <div className="flex items-center gap-2 text-brand-yellow mb-3">
              <Zap className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Est. Monthly Savings</span>
            </div>
            <div className="text-3xl font-display font-bold text-white">JMD ${savings.monthly.toLocaleString()}</div>
          </motion.div>
          
          <motion.div 
            key={`annual-${savings.annual}`}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl"
          >
            <div className="flex items-center gap-2 text-brand-yellow mb-3">
              <DollarSign className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-wider">Est. Annual Savings</span>
            </div>
            <div className="text-3xl font-display font-bold text-white">JMD ${savings.annual.toLocaleString()}</div>
          </motion.div>
          
          <motion.div 
            key={`payback-${savings.payback}`}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl sm:col-span-2"
          >
            <div className="flex items-center gap-2 text-brand-yellow mb-3">
              <TrendingUp className="w-5 h-5" />
              <span className="text-[10px] font-bold uppercase tracking-wider">System Payback Period</span>
            </div>
            <div className="text-3xl font-display font-bold text-white">{savings.payback} Years</div>
            <p className="text-[10px] text-white/40 mt-2 uppercase tracking-widest font-bold">Estimated ROI based on Jamaica Energy rates</p>
          </motion.div>

          <button className="sm:col-span-2 mt-4 bg-white text-brand-navy font-bold py-5 rounded-2xl hover:bg-brand-yellow transition-all shadow-xl">
            Download Full Assessment (PDF)
          </button>
        </div>
      </div>
    </div>
  );
}
