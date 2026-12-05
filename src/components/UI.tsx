import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

import { Link } from 'react-router-dom';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  delay?: number;
}

export function FeatureCard({ icon: Icon, title, description, delay = 0 }: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-brand-yellow/5 rounded-full blur-3xl group-hover:bg-brand-yellow/10 transition-colors -z-0" />
      <div className="w-16 h-16 bg-brand-light rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-yellow group-hover:rotate-6 transition-all duration-300 relative z-10 shadow-sm">
        <Icon className="w-8 h-8 text-brand-navy" />
      </div>
      <h3 className="text-2xl font-display font-bold text-brand-navy mb-4 relative z-10 tracking-tight">{title}</h3>
      <p className="text-brand-muted leading-relaxed font-light relative z-10">{description}</p>
    </motion.div>
  );
}

export function SectionHeader({ 
  title, 
  subtitle, 
  badge, 
  light = false,
  centered = true 
}: { 
  title: string; 
  subtitle?: string; 
  badge?: string; 
  light?: boolean;
  centered?: boolean;
}) {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
      {badge && (
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className={`inline-block px-5 py-2 rounded-full text-[10px] font-bold tracking-[0.3em] uppercase mb-6 ${
            light ? 'bg-white/10 text-brand-yellow border border-white/20' : 'bg-brand-yellow/10 text-brand-navy border border-brand-yellow/20'
          }`}
        >
          {badge}
        </motion.span>
      )}
      <h2 className={`text-4xl md:text-6xl font-display font-bold mb-6 leading-[1.15] tracking-tight ${light ? 'text-white' : 'text-brand-navy'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl font-light max-w-2xl ${centered ? 'mx-auto' : ''} ${light ? 'text-white/60' : 'text-brand-muted'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function PrimaryButton({ 
  children, 
  to, 
  onClick, 
  className = '',
  outline = false,
  secondary = false
}: { 
  children: React.ReactNode; 
  to?: string; 
  onClick?: () => void;
  className?: string;
  outline?: boolean;
  secondary?: boolean;
}) {
  const baseClasses = `px-10 py-5 rounded-full font-bold text-xs uppercase tracking-widest transition-all inline-block text-center cursor-pointer`;
  
  let themeClasses = `bg-brand-yellow text-brand-navy shadow-xl shadow-brand-yellow/20 hover:shadow-brand-yellow/40 hover:scale-105 active:scale-95`;
  
  if (outline) {
    themeClasses = `border-2 border-brand-yellow text-brand-yellow hover:bg-brand-yellow hover:text-brand-navy`;
  } else if (secondary) {
    themeClasses = `bg-brand-navy text-white shadow-xl shadow-brand-navy/20 hover:shadow-brand-navy/40 hover:scale-105 active:scale-95`;
  }
    
  if (to) {
    return (
      <Link to={to} className={`${baseClasses} ${themeClasses} ${className}`}>
        {children}
      </Link>
    );
  }

  return (
    <button className={`${baseClasses} ${themeClasses} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}
