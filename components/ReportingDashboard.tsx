
import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, 
  MapPin, 
  Trash2, 
  Calendar, 
  Scale, 
  Maximize, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  Image as ImageIcon
} from 'lucide-react';
import { Language, translations, UserRole } from '../types';
import FloatingInput from './FloatingInput';
import AIAuditModal from './AIAuditModal';

interface ReportingDashboardProps {
  lang: Language;
  role: UserRole;
}

const ReportingDashboard: React.FC<ReportingDashboardProps> = ({ lang }) => {
  const t = translations[lang];
  const [location, setLocation] = useState<string>("Detecting...");
  const [photo, setPhoto] = useState<string | null>(null);
  const [showAudit, setShowAudit] = useState(false);
  const [formData, setFormData] = useState({
    cropType: 'Paddy Straw',
    harvestDate: new Date().toISOString().split('T')[0],
    quantity: '',
    landSize: ''
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          // Simulated reverse geocoding
          setLocation("Sangrur, Punjab (Verified)");
        },
        () => setLocation("Location Permission Denied")
      );
    }
  }, []);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!photo) {
      alert("Please capture/upload a photo of the crop waste.");
      return;
    }
    setShowAudit(true);
  };

  return (
    <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-6 animate-fadeIn">
      
      {/* Identity & Status Bar */}
      <div className="md:col-span-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full border-2 border-green-600 p-0.5 shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=100&h=100&fit=crop" 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800">{t.welcome}</h3>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
              <MapPin size={12} className="text-red-500" />
              {location}
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
           <div className="flex items-center gap-2 bg-green-50 px-3 py-1.5 rounded-full border border-green-200">
              <div className="w-2 h-2 rounded-full bg-green-600 animate-pulse"></div>
              <span className="text-[10px] font-bold text-green-700 uppercase tracking-widest">Identity Verified via Aadhaar</span>
           </div>
        </div>
      </div>

      {/* Main Reporting Form Card */}
      <div className="md:col-span-7 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-slate-900 p-4 flex items-center gap-3">
          <Trash2 size={20} className="text-yellow-400" />
          <h2 className="text-white font-bold uppercase tracking-wider text-sm">{t.cropWasteReport}</h2>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Visual Evidence Section */}
          <div className="space-y-3">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center cursor-pointer transition-all hover:bg-slate-50 ${photo ? 'border-green-500 bg-green-50/20' : 'border-slate-300'}`}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                capture="environment"
                onChange={handlePhotoUpload} 
              />
              {photo ? (
                <div className="w-full relative aspect-video">
                  <img src={photo} alt="Waste" className="w-full h-full object-cover rounded-xl shadow-md" />
                  <div className="absolute top-2 right-2 bg-green-600 text-white p-1 rounded-full">
                    <CheckCircle2 size={16} />
                  </div>
                </div>
              ) : (
                <>
                  <div className="bg-slate-100 p-4 rounded-full mb-3 text-slate-400">
                    <Camera size={32} />
                  </div>
                  <span className="text-sm font-bold text-slate-700 text-center">{t.uploadPhoto}</span>
                  <p className="text-[10px] text-slate-400 font-medium text-center mt-1">{t.uploadTip}</p>
                </>
              )}
            </div>
          </div>

          {/* Form Inputs Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase px-1">{t.cropType}</label>
              <select 
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 focus:ring-2 focus:ring-green-500 outline-none"
                value={formData.cropType}
                onChange={(e) => setFormData({...formData, cropType: e.target.value})}
              >
                <option>Paddy Straw</option>
                <option>Wheat Stubble</option>
                <option>Sugarcane Bagasse</option>
                <option>Mustard Husk</option>
                <option>Corn Cob</option>
              </select>
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-slate-500 uppercase px-1">{t.harvestDate}</label>
              <div className="relative">
                <input 
                  type="date" 
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 outline-none"
                  value={formData.harvestDate}
                  onChange={(e) => setFormData({...formData, harvestDate: e.target.value})}
                />
                <Calendar size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <FloatingInput 
              id="quantity" 
              label={t.wasteQuantity} 
              type="number" 
              value={formData.quantity}
              onChange={(e) => setFormData({...formData, quantity: e.target.value})}
              required
              icon={<Scale size={18} className="text-slate-400" />}
            />

            <FloatingInput 
              id="landSize" 
              label={t.landSize} 
              type="number" 
              value={formData.landSize}
              onChange={(e) => setFormData({...formData, landSize: e.target.value})}
              required
              icon={<Maximize size={18} className="text-slate-400" />}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-green-700 text-white py-4 rounded-xl font-bold uppercase tracking-widest shadow-xl hover:bg-green-800 transition-all flex items-center justify-center gap-2 active:scale-95"
          >
            {t.submitReport}
            <CheckCircle2 size={20} />
          </button>
        </form>
      </div>

      {/* Side Info Cards */}
      <div className="md:col-span-5 space-y-6">
        <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
             <AlertCircle size={80} />
          </div>
          <h4 className="text-yellow-400 font-bold uppercase tracking-widest text-xs mb-3">Gov-Tech Engine Notice</h4>
          <p className="text-sm leading-relaxed text-slate-300 font-medium">
            Reports are processed by the <span className="text-white font-bold">Smart Audit System</span>. We cross-verify photos with satellite imagery and historical crop maps for your land parcel.
          </p>
          <div className="mt-6 space-y-3">
             <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                   <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-tight">Step 1</span>
                   <span className="text-xs font-bold text-white uppercase tracking-tight">AI Visual Verification</span>
                </div>
             </div>
             <div className="flex items-center gap-3 bg-white/5 p-3 rounded-lg border border-white/10">
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <MapPin size={18} />
                </div>
                <div>
                   <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-tight">Step 2</span>
                   <span className="text-xs font-bold text-white uppercase tracking-tight">Geo-Spatial Cross-Check</span>
                </div>
             </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
           <div className="flex items-center gap-2 mb-4">
              <ImageIcon size={18} className="text-slate-400" />
              <h5 className="text-xs font-bold text-slate-600 uppercase tracking-wider">Previous Reports</h5>
           </div>
           <div className="space-y-3">
              {[1, 2].map((i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-100">
                   <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded bg-slate-200"></div>
                      <div>
                         <span className="block text-[10px] font-bold text-slate-700">REP-00{i}-2024</span>
                         <span className="text-[9px] text-slate-400 font-medium">Verified on 12 Mar</span>
                      </div>
                   </div>
                   <div className="px-2 py-1 bg-green-100 text-green-700 text-[9px] font-bold rounded uppercase">Approved</div>
                </div>
              ))}
           </div>
        </div>
      </div>

      {showAudit && (
        <AIAuditModal 
          lang={lang} 
          formData={formData} 
          image={photo} 
          onClose={() => setShowAudit(false)} 
        />
      )}
    </div>
  );
};

export default ReportingDashboard;
