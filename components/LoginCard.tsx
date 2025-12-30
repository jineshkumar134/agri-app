
import React, { useState } from 'react';
import { UserRole, Language, translations } from '../types';
import { 
  User, 
  ShoppingBag, 
  ShieldAlert, 
  Fingerprint, 
  Lock, 
  Key, 
  ArrowRight, 
  ExternalLink, 
  ShieldCheck, 
  BadgeCheck, 
  Building2, 
  Mail,
  Activity
} from 'lucide-react';
import FloatingInput from './FloatingInput';

interface LoginCardProps {
  activeRole: UserRole;
  setRole: (role: UserRole) => void;
  lang: Language;
  onLoginSuccess: () => void;
}

const LoginCard: React.FC<LoginCardProps> = ({ activeRole, setRole, lang, onLoginSuccess }) => {
  const t = translations[lang];
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const roleConfigs = {
    [UserRole.FARMER]: {
      color: '#2D5A27',
      label: t.farmer,
      icon: User,
      cta: t.loginFarmer,
      description: "Fast access for agricultural services"
    },
    [UserRole.TRADER]: {
      color: '#1B365D',
      label: t.trader,
      icon: ShoppingBag,
      cta: t.loginTrader,
      description: "Business portal for procurement & logistics"
    },
    [UserRole.OFFICIAL]: {
      color: '#3E4C59',
      label: t.official,
      icon: ShieldAlert,
      cta: t.loginOfficial,
      description: "Secure gateway for administration & audit"
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLoginSuccess();
    }, 1500);
  };

  const triggerOtp = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOtpSent(true);
    }, 800);
  };

  return (
    <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden relative transform transition-all duration-300">
      
      {/* Tab Switcher */}
      <div className="flex bg-slate-100 p-1.5 border-b border-gray-200">
        {(Object.keys(roleConfigs) as UserRole[]).map((role) => {
          const Config = roleConfigs[role];
          const isActive = activeRole === role;
          return (
            <button
              key={role}
              onClick={() => {
                setRole(role);
                setOtpSent(false);
              }}
              className={`flex-1 flex flex-col items-center justify-center py-3 px-2 rounded-lg transition-all duration-200 gap-1.5 ${
                isActive 
                  ? 'bg-white shadow-md text-slate-900' 
                  : 'text-slate-500 hover:bg-white/50'
              }`}
            >
              <Config.icon size={20} style={{ color: isActive ? Config.color : undefined }} />
              <span className="text-[10px] md:text-[11px] font-bold uppercase tracking-tight">
                {Config.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="p-8 relative">
        {/* Official Watermark */}
        {activeRole === UserRole.OFFICIAL && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03] overflow-hidden">
             <img 
               src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/800px-Emblem_of_India.svg.png" 
               alt="Seal"
               className="w-80 h-80 object-contain scale-150 rotate-[-15deg]"
             />
          </div>
        )}

        <div className="mb-8 text-center relative z-10">
          <div className="flex justify-center mb-2">
            {activeRole === UserRole.FARMER && (
               <div className="flex items-center gap-1 bg-green-50 px-2 py-1 rounded border border-green-100">
                  <ShieldCheck size={14} className="text-green-600" />
                  <span className="text-[10px] font-bold text-green-700 uppercase tracking-tighter">{t.uidaiVerified}</span>
               </div>
            )}
            {activeRole === UserRole.TRADER && (
               <div className="flex items-center gap-1 bg-blue-50 px-2 py-1 rounded border border-blue-100">
                  <BadgeCheck size={14} className="text-blue-600" />
                  <span className="text-[10px] font-bold text-blue-700 uppercase tracking-tighter">{t.verifiedMerchant}</span>
               </div>
            )}
            {activeRole === UserRole.OFFICIAL && (
               <div className="flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded border border-slate-200">
                  <Activity size={14} className="text-green-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-slate-700 uppercase tracking-tighter">{t.secureGovServer}</span>
               </div>
            )}
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-1">
            {roleConfigs[activeRole].label} Access
          </h2>
          <p className="text-slate-500 text-xs font-medium">
            {roleConfigs[activeRole].description}
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5 relative z-10">
          {activeRole === UserRole.FARMER && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex gap-2">
                <FloatingInput 
                  id="aadhaar" 
                  label={t.aadhaarNumber} 
                  type="text" 
                  maxLength={12}
                  required 
                  icon={<Fingerprint size={18} className="text-slate-400" />}
                />
                {!otpSent && (
                  <button 
                    type="button"
                    onClick={triggerOtp}
                    className="whitespace-nowrap bg-slate-800 text-white text-xs font-bold px-4 rounded-lg hover:bg-slate-700 transition-colors"
                  >
                    {t.getOtp}
                  </button>
                )}
              </div>
              {otpSent && (
                <FloatingInput 
                  id="otp" 
                  label="Enter 6-digit OTP" 
                  type="text" 
                  maxLength={6}
                  required 
                  autoFocus
                />
              )}
              <div className="bg-green-50 p-3 rounded-lg border border-green-100 flex items-start gap-3">
                <Lock size={14} className="text-green-600 mt-0.5 shrink-0" />
                <p className="text-[11px] text-green-800 leading-tight font-medium">
                  OTP will be sent to the mobile number registered with your Aadhaar (UIDAI).
                </p>
              </div>
            </div>
          )}

          {activeRole === UserRole.TRADER && (
            <div className="space-y-4 animate-fadeIn">
              <FloatingInput 
                id="company" 
                label={t.companyName} 
                required 
                icon={<Building2 size={18} className="text-slate-400" />}
              />
              <FloatingInput 
                id="bizEmail" 
                label={t.businessEmail} 
                type="email" 
                required 
                icon={<Mail size={18} className="text-slate-400" />}
              />
              <FloatingInput 
                id="pass" 
                label={t.password} 
                type="password" 
                required 
              />
              <div className="flex justify-between items-center text-[11px] font-bold px-1">
                <a href="#" className="text-blue-700 hover:underline">{t.marketRates}</a>
                <a href="#" className="text-blue-700 hover:underline">{t.history}</a>
              </div>
            </div>
          )}

          {activeRole === UserRole.OFFICIAL && (
            <div className="space-y-4 animate-fadeIn">
              <FloatingInput 
                id="govEmail" 
                label={t.govEmail} 
                type="email" 
                required 
                icon={<ShieldCheck size={18} className="text-slate-400" />}
              />
              <FloatingInput 
                  id="passOff" 
                  label={t.password} 
                  type="password" 
                  required 
                  icon={<Key size={18} className="text-slate-400" />}
              />
              <div className="p-3 bg-slate-900 rounded-lg flex items-center justify-between shadow-inner">
                <div className="flex items-center gap-2">
                   <ShieldAlert size={16} className="text-yellow-400" />
                   <span className="text-[10px] text-white font-mono uppercase tracking-[0.2em]">Auth Node: DL-772</span>
                </div>
                <div className="flex gap-1">
                   <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                   <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse delay-150"></span>
                </div>
              </div>
            </div>
          )}

          <button
            type="submit"
            disabled={loading || (activeRole === UserRole.FARMER && !otpSent)}
            style={{ backgroundColor: roleConfigs[activeRole].color }}
            className="w-full py-4 rounded-lg text-white font-bold flex items-center justify-center gap-2 shadow-lg hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>
                {roleConfigs[activeRole].cta}
                <ArrowRight size={20} />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4 relative z-10">
          {activeRole === UserRole.FARMER ? (
            <>
              <button className="flex flex-col items-center p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors gap-1 text-slate-700 border border-slate-200">
                <ExternalLink size={16} className="text-green-600" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">{t.kcc}</span>
              </button>
              <button className="flex flex-col items-center p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors gap-1 text-slate-700 border border-slate-200">
                <ExternalLink size={16} className="text-green-600" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">{t.insurance}</span>
              </button>
            </>
          ) : activeRole === UserRole.OFFICIAL ? (
            <>
              <button className="flex flex-col items-center p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors gap-1 text-slate-700 border border-slate-200">
                <ExternalLink size={16} className="text-slate-600" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">{t.dashboard}</span>
              </button>
              <button className="flex flex-col items-center p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors gap-1 text-slate-700 border border-slate-200">
                <ExternalLink size={16} className="text-slate-600" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">{t.approval}</span>
              </button>
            </>
          ) : (
             <div className="col-span-2 text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest bg-slate-50 py-2 rounded border border-dashed border-slate-200">
               Authorized Merchant Network | 256-Bit SSL
             </div>
          )}
        </div>
      </div>
      
      <div className="bg-slate-50 px-8 py-3 flex items-center justify-center gap-2 border-t border-gray-100">
         <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
         <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
           {t.secureAuth}
         </span>
      </div>
    </div>
  );
};

export default LoginCard;
