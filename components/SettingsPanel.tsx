
import React, { useState } from 'react';
import { Settings } from '../types';
import { Building, User, MapPin, Calendar, Camera, Save, Map } from 'lucide-react';

interface Props {
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
}

const SettingsPanel: React.FC<Props> = ({ settings, setSettings }) => {
  const [success, setSuccess] = useState(false);

  const handleLogo = (e: React.ChangeEvent<HTMLInputElement>, side: 'left' | 'right') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      setSettings(prev => ({ ...prev, [side === 'left' ? 'logoLeft' : 'logoRight']: ev.target?.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = () => {
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-700 pb-20">
      {/* Institution Info */}
      <div className="bg-white p-10 md:p-14 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full -mr-32 -mt-32 opacity-30"></div>
        <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-12 pb-8 border-b border-slate-50 flex items-center gap-4">
          <Building className="text-emerald-500" size={28} />
          Identitas Madrasah
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
           <div className="text-center space-y-5">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Instansi / Yayasan</p>
              <div className="w-40 h-40 mx-auto bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden relative group hover:border-emerald-300 transition-all cursor-pointer">
                 {settings.logoLeft ? (
                   <img src={settings.logoLeft} className="w-full h-full object-contain p-4" alt="Logo L" />
                 ) : (
                   <Camera className="text-slate-300" size={40} />
                 )}
                 <input type="file" onChange={(e) => handleLogo(e, 'left')} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
           </div>
           <div className="text-center space-y-5">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Logo Madrasah</p>
              <div className="w-40 h-40 mx-auto bg-slate-50 rounded-[2.5rem] border-2 border-dashed border-slate-200 flex items-center justify-center overflow-hidden relative group hover:border-emerald-300 transition-all cursor-pointer">
                 {settings.logoRight ? (
                   <img src={settings.logoRight} className="w-full h-full object-contain p-4" alt="Logo R" />
                 ) : (
                   <Camera className="text-slate-300" size={40} />
                 )}
                 <input type="file" onChange={(e) => handleLogo(e, 'right')} className="absolute inset-0 opacity-0 cursor-pointer" />
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
           <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Nama Madrasah</label>
                <div className="relative group">
                  <Building size={18} className="absolute left-5 top-5 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                  <input type="text" value={settings.madrasah} onChange={(e) => setSettings({...settings, madrasah: e.target.value})} className="w-full pl-14 p-5 bg-slate-50 border-none rounded-3xl font-black text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Alamat Lengkap</label>
                <div className="relative group">
                  <Map size={18} className="absolute left-5 top-5 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                  <input type="text" value={settings.alamat} onChange={(e) => setSettings({...settings, alamat: e.target.value})} className="w-full pl-14 p-5 bg-slate-50 border-none rounded-3xl font-black text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/10" />
                </div>
              </div>
           </div>

           <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Kepala Madrasah</label>
                <div className="relative group">
                  <User size={18} className="absolute left-5 top-5 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                  <input type="text" value={settings.kepala} onChange={(e) => setSettings({...settings, kepala: e.target.value})} className="w-full pl-14 p-5 bg-slate-50 border-none rounded-3xl font-black text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">NIP Kepala Madrasah</label>
                <input type="text" value={settings.nipKepala} onChange={(e) => setSettings({...settings, nipKepala: e.target.value})} className="w-full p-5 bg-slate-50 border-none rounded-3xl font-black text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/10" />
              </div>
           </div>

           <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-slate-50 pt-10">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Kabupaten / Kota</label>
                <div className="relative group">
                  <MapPin size={18} className="absolute left-5 top-5 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                  <input type="text" value={settings.kota} onChange={(e) => setSettings({...settings, kota: e.target.value})} className="w-full pl-14 p-5 bg-slate-50 border-none rounded-3xl font-black text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Tanggal Raport</label>
                <div className="relative group">
                  <Calendar size={18} className="absolute left-5 top-5 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                  <input type="text" value={settings.tanggal} onChange={(e) => setSettings({...settings, tanggal: e.target.value})} className="w-full pl-14 p-5 bg-slate-50 border-none rounded-3xl font-black text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/10" />
                </div>
              </div>
              {/* Fix: Adding inputs for Wali Kelas information used in Rapor */}
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Nama Wali Kelas</label>
                <div className="relative group">
                  <User size={18} className="absolute left-5 top-5 text-slate-300 group-focus-within:text-emerald-500 transition-colors" />
                  <input type="text" value={settings.wali} onChange={(e) => setSettings({...settings, wali: e.target.value})} className="w-full pl-14 p-5 bg-slate-50 border-none rounded-3xl font-black text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/10" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">NIP Wali Kelas</label>
                <input type="text" value={settings.nipWali} onChange={(e) => setSettings({...settings, nipWali: e.target.value})} className="w-full p-5 bg-slate-50 border-none rounded-3xl font-black text-slate-900 outline-none focus:ring-4 focus:ring-emerald-500/10" />
              </div>
           </div>
        </div>
      </div>

      <button 
        onClick={handleSave}
        className={`w-full py-6 rounded-[2.5rem] font-black uppercase text-xs tracking-[0.3em] shadow-2xl transition-all flex items-center justify-center gap-4 active:scale-95 ${
          success ? 'bg-emerald-500 text-white' : 'bg-slate-900 text-white hover:bg-emerald-600'
        }`}
      >
        {success ? <><Save size={24} /> Sinkronisasi Berhasil!</> : <><Save size={24} /> Simpan Perubahan Global</>}
      </button>
    </div>
  );
};

export default SettingsPanel;
