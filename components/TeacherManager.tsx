
import React, { useState } from 'react';
import { Settings, Teacher } from '../types';
import { UserPlus, Trash2, ShieldCheck, UserCog, X, Edit3, Key } from 'lucide-react';

interface Props {
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
}

const TeacherManager: React.FC<Props> = ({ settings, setSettings }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Teacher, 'id'>>({
    username: '',
    password: '',
    nama: '',
    nip: '',
    isAdmin: false
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setSettings(prev => ({
        ...prev,
        teachers: prev.teachers.map(t => t.id === editingId ? { ...t, ...form } : t)
      }));
    } else {
      const newTeacher: Teacher = { id: 'T' + Date.now(), ...form };
      setSettings(prev => ({ ...prev, teachers: [...prev.teachers, newTeacher] }));
    }
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm({ username: '', password: '', nama: '', nip: '', isAdmin: false });
  };

  const handleEdit = (t: Teacher) => {
    setEditingId(t.id);
    setForm({ ...t });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (id === 'admin') return alert("Admin utama tidak bisa dihapus!");
    if (confirm("Hapus akun guru ini dari sistem?")) {
      setSettings(prev => ({ ...prev, teachers: prev.teachers.filter(t => t.id !== id) }));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-center bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600">
               <UserCog size={24} />
            </div>
            <div>
               <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Manajemen Guru</h3>
               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Daftar Wali Kelas Aktif</p>
            </div>
         </div>
         <button 
           onClick={() => setIsModalOpen(true)}
           className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-emerald-600 transition active:scale-95 flex items-center gap-2"
         >
           <UserPlus size={18} /> Tambah Guru
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {settings.teachers.map(t => (
          <div key={t.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 hover:shadow-emerald-900/5 transition group relative overflow-hidden">
            {t.isAdmin && <div className="absolute top-4 right-4 bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest">Administrator</div>}
            
            <div className="w-14 h-14 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
               <Key size={24} />
            </div>

            <h4 className="text-lg font-black text-slate-900 uppercase truncate mb-1">{t.nama}</h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-6">NIP: {t.nip}</p>
            
            <div className="bg-slate-50 p-4 rounded-2xl mb-8">
               <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                 <span className="text-slate-400">Username:</span>
                 <span className="text-slate-900">{t.username}</span>
               </div>
               <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                 <span className="text-slate-400">Password:</span>
                 <span className="text-slate-900">••••••••</span>
               </div>
            </div>

            <div className="flex gap-2">
               <button onClick={() => handleEdit(t)} className="flex-1 py-3.5 bg-slate-50 text-slate-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-amber-50 hover:text-amber-600 transition flex items-center justify-center gap-2">
                  <Edit3 size={14} /> Edit Akun
               </button>
               <button onClick={() => handleDelete(t.id)} className="flex-1 py-3.5 bg-slate-50 text-slate-600 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-50 hover:text-rose-600 transition flex items-center justify-center gap-2">
                  <Trash2 size={14} /> Hapus
               </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-lg rounded-[3rem] p-10 shadow-2xl relative animate-in zoom-in-95 duration-300">
            <button onClick={closeModal} className="absolute top-8 right-8 text-slate-300 hover:text-slate-800 transition"><X size={24} /></button>
            <h3 className="text-2xl font-black text-slate-900 mb-8 uppercase tracking-tighter">Profil Guru Baru</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                 <div className="space-y-1.5 col-span-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Nama Lengkap Wali Kelas</label>
                   <input required type="text" value={form.nama} onChange={(e) => setForm({...form, nama: e.target.value})} className="w-full bg-slate-50 p-4 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500" placeholder="Ustadz/Ustadzah..." />
                 </div>
                 <div className="space-y-1.5">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Username Login</label>
                   <input required type="text" value={form.username} onChange={(e) => setForm({...form, username: e.target.value})} className="w-full bg-slate-50 p-4 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500" placeholder="username_guru" />
                 </div>
                 <div className="space-y-1.5">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Password</label>
                   <input required type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} className="w-full bg-slate-50 p-4 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500" placeholder="••••••••" />
                 </div>
                 <div className="space-y-1.5 col-span-2">
                   <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">NIP / NIY</label>
                   <input type="text" value={form.nip} onChange={(e) => setForm({...form, nip: e.target.value})} className="w-full bg-slate-50 p-4 rounded-2xl font-bold outline-none focus:ring-2 focus:ring-emerald-500" placeholder="19880101..." />
                 </div>
                 <div className="col-span-2 flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border-2 border-slate-50">
                    <input type="checkbox" checked={form.isAdmin} onChange={(e) => setForm({...form, isAdmin: e.target.checked})} className="w-5 h-5 rounded-lg accent-emerald-600" id="isAdmin" />
                    <label htmlFor="isAdmin" className="text-xs font-black text-slate-700 uppercase tracking-wider cursor-pointer">Jadikan Administrator Sistem</label>
                 </div>
              </div>
              <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl hover:bg-emerald-600 transition-all active:scale-95 mt-4">Simpan Profil Guru</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TeacherManager;
