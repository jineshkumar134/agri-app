
import React from 'react';
import { Language } from '../types';

interface FooterProps {
  lang: Language;
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="w-full bg-slate-900 text-slate-400 py-10 px-6 mt-auto">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        
        <div className="flex items-center gap-8 flex-wrap justify-center">
          <div className="flex flex-col items-center grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default">
            <img 
              src="https://upload.wikimedia.org/wikipedia/en/thumb/9/95/Digital_India_logo.svg/1200px-Digital_India_logo.svg.png" 
              alt="Digital India" 
              className="h-10 object-contain brightness-0 invert" 
            />
            <span className="text-[9px] mt-1 font-bold uppercase tracking-widest text-slate-500">Digital India</span>
          </div>
          
          <div className="h-10 w-px bg-slate-800 hidden md:block"></div>

          <div className="flex items-center gap-3 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-default">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/800px-Emblem_of_India.svg.png" 
              alt="Emblem of India" 
              className="h-12 object-contain brightness-0 invert" 
            />
            <div className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-300 leading-tight">MINISTRY OF AGRICULTURE</span>
                <span className="text-[8px] tracking-tight">Department of Agriculture & Farmers Welfare</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex gap-6 text-[11px] font-bold uppercase tracking-wider">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Helpdesk</a>
          </div>
          <p className="text-[10px] text-slate-500 font-medium">
            &copy; 2024 National Agricultural Informatics Centre. All rights reserved.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-slate-800 text-center">
         <p className="text-[9px] leading-relaxed max-w-2xl mx-auto opacity-50">
           The Unified National Agricultural Gateway is a mission-mode project under the National e-Governance Plan. 
           It utilizes enterprise-grade 256-bit encryption for all transactional and sensitive data processing.
         </p>
      </div>
    </footer>
  );
};

export default Footer;
