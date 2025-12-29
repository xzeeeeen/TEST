
import React, { useState } from 'react';
import { Subject } from '../types';
import { BookOpen, Plus, Trash2, Edit3, X } from 'lucide-react';

interface Props {
  subjects: Subject[];
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
}

const SubjectManager: React.FC<Props> = ({ subjects, setSubjects }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ nama: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama) return;

    if (editingId) {
      setSubjects(prev => prev.map(s => s.id === editingId ? { ...s, ...form } : s));
    } else {
      const newSubject = { id: 'M' + Date.now(), ...form };
      setSubjects(prev => [...prev, newSubject]);
    }
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm({ nama: '' });
  };

  const handleEdit = (s: Subject) => {
    setEditingId(s.id);
    setForm({ nama: s.nama });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Hapus mapel ini? Semua nilai terkait akan hilang.")) {
      setSubjects(prev => prev.filter(s => s.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
         <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">Daftar Mata Pelajaran</h3>
         <button 
           onClick={() => setIsModalOpen(true)}
           className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-lg transition"
         >
           <Plus size={18} /> Tambah Mapel
         </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {subjects.map(s => (
          <div key={s.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition group">
            <div className="flex items-start justify-between">
               <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center transition group-hover:bg-blue-600 group-hover:text-white">
                  <BookOpen size={24} />
               </div>
               <div className="flex items-center gap-1">
                  <button onClick={() => handleEdit(s)} className="p-2 text-slate-400 hover:text-amber-500 transition"><Edit3 size={18} /></button>
                  <button onClick={() => handleDelete(s.id)} className="p-2 text-slate-400 hover:text-rose-500 transition"><Trash2 size={18} /></button>
               </div>
            </div>
            <h4 className="mt-6 font-black text-slate-800 uppercase tracking-tight text-lg">{s.nama}</h4>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Semester Ganjil 2024</p>
          </div>
        ))}
        {subjects.length === 0 && (
          <div className="col-span-full py-20 text-center text-slate-400 italic bg-white rounded-[2rem] border border-dashed">
            Belum ada mata pelajaran. Klik "+ Tambah Mapel".
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl relative animate-in slide-in-from-top-4 duration-300">
            <button onClick={closeModal} className="absolute top-8 right-8 text-slate-300 hover:text-slate-800 transition">
              <X size={24} />
            </button>
            <h3 className="text-2xl font-black text-slate-800 mb-8 uppercase tracking-tighter">
              {editingId ? 'Edit' : 'Tambah'} Mapel
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 mb-1 block">Nama Mata Pelajaran</label>
                <input 
                  autoFocus
                  type="text" 
                  value={form.nama}
                  onChange={(e) => setForm({...form, nama: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-200 p-4 rounded-xl font-bold outline-none focus:border-blue-500" 
                  placeholder="Contoh: Akidah Akhlak" 
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-black uppercase text-xs tracking-widest mt-6 shadow-lg shadow-blue-100 hover:bg-blue-700 transition"
              >
                Simpan Mata Pelajaran
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SubjectManager;
