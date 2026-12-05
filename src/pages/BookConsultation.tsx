import { Layout } from '../components/Layout';
import { SectionHeader, PrimaryButton } from '../components/UI';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { CheckCircle, Calendar, Clock, User, ClipboardCheck, ArrowRight, Sun, Zap } from 'lucide-react';

export default function BookConsultation() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    type: '',
    date: '',
    time: '',
    name: '',
    email: '',
    phone: '',
    address: ''
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const StepIndicator = () => (
    <div className="flex justify-between items-center mb-12 max-w-md mx-auto">
       {[1, 2, 3, 4].map(i => (
         <div key={i} className={`relative flex flex-col items-center gap-2 flex-1 group`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm z-10 transition-all duration-500 ${step >= i ? 'bg-brand-yellow text-brand-navy' : 'bg-gray-100 text-gray-400'}`}>
               {step > i ? <CheckCircle className="w-5 h-5" /> : i}
            </div>
            {i < 4 && (
              <div className={`absolute left-1/2 top-5 w-full h-[2px] -z-0 transition-all duration-500 ${step > i ? 'bg-brand-yellow' : 'bg-gray-100'}`} />
            )}
            <span className={`text-[10px] font-bold uppercase tracking-widest ${step >= i ? 'text-brand-navy' : 'text-gray-300'}`}>Step {i}</span>
         </div>
       ))}
    </div>
  );

  return (
    <Layout>
      <section className="pt-32 pb-24 bg-brand-light min-h-[90vh]">
         <div className="max-w-4xl mx-auto px-4">
            <SectionHeader 
               badge="Start Your Journey"
               title="Book Your Free Solar Audit"
               subtitle="Select a time that works for you. Our engineers will visit your site, analyze your consumption, and provide a full proposal."
            />
            
            <StepIndicator />

            <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100">
               <AnimatePresence mode="wait">
                  {step === 1 && (
                    <motion.div
                      key="step1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                       <h3 className="text-2xl font-display font-bold text-brand-navy text-center">What are we looking at today?</h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            { id: 'residential', title: 'Residential Solar', icon: Sun, text: 'For single family homes and townhouses.' },
                            { id: 'commercial', title: 'Commercial Solar', icon: Zap, text: 'For offices, factories, and retail spaces.' },
                            { id: 'battery', title: 'Battery Backup Only', icon: ClipboardCheck, text: 'Adding storage to an existing system.' },
                            { id: 'maintenance', title: 'Maintenance & Service', icon: ClipboardCheck, text: 'Checkups or repairs for systems.' }
                          ].map(opt => (
                            <button 
                              key={opt.id}
                              onClick={() => { setFormData({...formData, service: opt.title}); nextStep(); }}
                              className="p-6 rounded-2xl border-2 border-transparent bg-brand-light hover:bg-brand-yellow/10 hover:border-brand-yellow transition-all text-left flex items-start gap-4"
                            >
                               <div className="p-3 bg-white rounded-xl shadow-sm text-brand-navy">
                                  <opt.icon className="w-6 h-6" />
                               </div>
                               <div>
                                  <div className="font-bold text-brand-navy">{opt.title}</div>
                                  <div className="text-xs text-brand-muted mt-1">{opt.text}</div>
                               </div>
                            </button>
                          ))}
                       </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                       <h3 className="text-2xl font-display font-bold text-brand-navy text-center mb-8">When should we visit?</h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                          <div className="space-y-4">
                             <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Select Date</label>
                             <div className="grid grid-cols-3 gap-2">
                                {[...Array(9)].map((_, i) => (
                                  <button 
                                    key={i}
                                    onClick={() => setFormData({...formData, date: `May ${20+i}`})}
                                    className={`py-3 rounded-xl font-bold text-sm ${formData.date === `May ${20+i}` ? 'bg-brand-navy text-white' : 'bg-brand-light hover:bg-gray-200'}`}
                                  >
                                     {20+i} <br /><span className="text-[10px] opacity-40">MAY</span>
                                  </button>
                                ))}
                             </div>
                          </div>
                          <div className="space-y-4">
                             <label className="text-xs font-bold uppercase tracking-widest text-brand-muted">Select Time Slot</label>
                             <div className="space-y-2">
                                {['09:00 AM', '11:00 AM', '01:00 PM', '03:00 PM'].map(t => (
                                  <button 
                                    key={t}
                                    onClick={() => setFormData({...formData, time: t})}
                                    className={`w-full py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-3 ${formData.time === t ? 'bg-brand-navy text-white' : 'bg-brand-light hover:bg-gray-200'}`}
                                  >
                                     <Clock className="w-4 h-4" /> {t}
                                  </button>
                                ))}
                             </div>
                          </div>
                       </div>
                       <div className="flex justify-between mt-12">
                          <button onClick={prevStep} className="text-brand-navy font-bold">Back</button>
                          <PrimaryButton onClick={nextStep} className={!formData.date || !formData.time ? 'opacity-50 pointer-events-none' : ''}>Next Step</PrimaryButton>
                       </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                       <h3 className="text-2xl font-display font-bold text-brand-navy text-center mb-8">Tell us about yourself</h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <input placeholder="Full Name" className="w-full bg-brand-light p-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-yellow font-medium" onChange={e => setFormData({...formData, name: e.target.value})} />
                           <input placeholder="Email Address" className="w-full bg-brand-light p-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-yellow font-medium" onChange={e => setFormData({...formData, email: e.target.value})} />
                           <input placeholder="Phone Number" className="w-full bg-brand-light p-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-yellow font-medium" onChange={e => setFormData({...formData, phone: e.target.value})} />
                           <input placeholder="Parish / Town" className="w-full bg-brand-light p-4 rounded-xl outline-none focus:ring-2 focus:ring-brand-yellow font-medium" onChange={e => setFormData({...formData, address: e.target.value})} />
                       </div>
                       <div className="flex justify-between mt-12">
                          <button onClick={prevStep} className="text-brand-navy font-bold">Back</button>
                          <PrimaryButton onClick={nextStep} className={!formData.name || !formData.email ? 'opacity-50 pointer-events-none' : ''}>Verify Booking</PrimaryButton>
                       </div>
                    </motion.div>
                  )}

                  {step === 4 && (
                    <motion.div
                      key="step4"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="text-center"
                    >
                       <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                          <ClipboardCheck className="w-10 h-10 text-green-600" />
                       </div>
                       <h3 className="text-3xl font-display font-bold text-brand-navy mb-4">Confirmed!</h3>
                       <p className="text-brand-muted mb-8 leading-relaxed">
                          Your assessment for <span className="text-brand-navy font-bold">{formData.service}</span> is scheduled for <br />
                          <span className="text-brand-navy font-bold">{formData.date} at {formData.time}</span>.
                       </p>
                       <div className="bg-brand-light p-6 rounded-2xl inline-block text-left mb-8">
                          <div className="flex items-center gap-3 mb-2">
                             <User className="w-4 h-4 text-brand-navy" />
                             <span className="text-sm font-bold">{formData.name}</span>
                          </div>
                          <div className="flex items-center gap-3">
                             <Calendar className="w-4 h-4 text-brand-navy" />
                             <span className="text-sm font-bold">A calendar invite has been sent to your email.</span>
                          </div>
                       </div>
                       <div className="block">
                          <PrimaryButton to="/">Return Home</PrimaryButton>
                       </div>
                    </motion.div>
                  )}
               </AnimatePresence>
            </div>
         </div>
      </section>
    </Layout>
  );
}
