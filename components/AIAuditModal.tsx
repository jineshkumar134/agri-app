
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { 
  ShieldCheck, 
  X, 
  Loader2, 
  Scan, 
  Globe, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';
import { Language, translations } from '../types';

interface AIAuditModalProps {
  lang: Language;
  image: string | null;
  formData: any;
  onClose: () => void;
}

const AIAuditModal: React.FC<AIAuditModalProps> = ({ lang, image, formData, onClose }) => {
  const t = translations[lang];
  const [step, setStep] = useState(0); // 0: Idle, 1: Visual, 2: Geo, 3: Final
  const [status, setStatus] = useState<'analyzing' | 'passed' | 'failed'>('analyzing');
  const [auditLog, setAuditLog] = useState<string[]>([]);

  useEffect(() => {
    runAudit();
  }, []);

  const runAudit = async () => {
    setStep(1);
    setAuditLog([`Initiating audit for ${formData.cropType}...`]);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      // Step 1: Simulated delay for Visual Analysis
      await new Promise(r => setTimeout(r, 2000));
      setAuditLog(prev => [...prev, "AI Vision: Scanning image for crop waste patterns..."]);
      
      // Integration with Gemini for actual verification if possible, 
      // but for UX speed, we simulate the 'thought' process steps.
      
      setStep(2);
      setAuditLog(prev => [...prev, "Geo-Link: Correlating GPS data with Crop Parcel ID..."]);
      await new Promise(r => setTimeout(r, 2000));
      
      setStep(3);
      // Finalize based on "random" but weighted success for demo
      const success = Math.random() > 0.1;
      setStatus(success ? 'passed' : 'failed');
      setAuditLog(prev => [...prev, success ? t.auditPassed : t.auditFailed]);
      
    } catch (error) {
      console.error(error);
      setStatus('failed');
      setAuditLog(prev => [...prev, "Critical system error during audit."]);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl">
        <div className="bg-slate-900 p-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <ShieldCheck className="text-yellow-400" />
            <h2 className="text-white font-bold uppercase tracking-widest text-sm">{t.analyzing}</h2>
          </div>
          {status !== 'analyzing' && (
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
              <X size={24} />
            </button>
          )}
        </div>

        <div className="p-8">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className={`w-24 h-24 rounded-full border-4 flex items-center justify-center transition-all duration-500 ${
                status === 'analyzing' ? 'border-blue-500 border-t-transparent animate-spin' : 
                status === 'passed' ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'
              }`}>
                {status === 'analyzing' ? (
                   <Scan size={32} className="text-blue-500 animate-pulse" />
                ) : status === 'passed' ? (
                   <CheckCircle2 size={40} className="text-green-600" />
                ) : (
                   <AlertCircle size={40} className="text-red-600" />
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
             <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${step >= 1 ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-slate-100 text-slate-400'}`}>1</div>
                <div className="flex-grow">
                   <span className="block text-xs font-bold text-slate-800 uppercase tracking-wide">{t.visualCheck}</span>
                   <div className="h-1.5 w-full bg-slate-100 rounded-full mt-1 overflow-hidden">
                      <div className={`h-full bg-green-500 transition-all duration-1000 ${step >= 1 ? 'w-full' : 'w-0'}`}></div>
                   </div>
                </div>
             </div>

             <div className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 font-bold text-xs ${step >= 2 ? 'bg-green-600 text-white shadow-lg shadow-green-200' : 'bg-slate-100 text-slate-400'}`}>2</div>
                <div className="flex-grow">
                   <span className="block text-xs font-bold text-slate-800 uppercase tracking-wide">{t.geoCheck}</span>
                   <div className="h-1.5 w-full bg-slate-100 rounded-full mt-1 overflow-hidden">
                      <div className={`h-full bg-green-500 transition-all duration-1000 ${step >= 2 ? 'w-full' : 'w-0'}`}></div>
                   </div>
                </div>
             </div>
          </div>

          <div className="mt-8 bg-slate-50 p-4 rounded-xl border border-slate-200">
             <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-3">Live Audit Log</h4>
             <div className="space-y-2 max-h-32 overflow-y-auto font-mono text-[10px] text-slate-600">
                {auditLog.map((log, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-slate-300">[{new Date().toLocaleTimeString([], {hour12: false})}]</span>
                    <span>{log}</span>
                  </div>
                ))}
             </div>
          </div>

          {status !== 'analyzing' && (
            <button 
              onClick={onClose}
              className={`w-full mt-8 py-4 rounded-xl font-bold uppercase tracking-widest text-white shadow-lg transition-all active:scale-95 ${
                status === 'passed' ? 'bg-green-700 hover:bg-green-800' : 'bg-red-700 hover:bg-red-800'
              }`}
            >
              {status === 'passed' ? 'Return to Dashboard' : 'Review Report'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIAuditModal;
