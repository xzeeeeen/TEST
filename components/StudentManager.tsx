
import React, { useState } from 'react';
import { Student } from '../types';
import { Plus, Search, Trash2, Edit3, UserPlus, X, User, Users } from 'lucide-react';

interface Props {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
}

const StudentManager: React.FC<Props> = ({ students, setStudents }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ nama: '', nis: '' });

  const filteredStudents = students.filter(s => 
    s.nama.toLowerCase().includes(search.toLowerCase()) || s.nis.includes(search)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.nama) return;

    if (editingId) {
      setStudents(prev => prev.map(s => s.id === editingId ? { ...s, ...form } : s));
    } else {
      const newStudent = { id: 'S' + Date.now(), ...form };
      setStudents(prev => [...prev, newStudent]);
    }
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setForm({ nama: '', nis: '' });
  };

  const handleEdit = (s: Student) => {
    setEditingId(s.id);
    setForm({ nama: s.nama, nis: s.nis });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Hapus data santri ini secara permanen?")) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-3xl border border-slate-200 shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Cari santri..." 
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border-none rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 font-semibold text-sm text-slate-900 placeholder:text-slate-400"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="w-full md:w-auto flex items-center justify-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-900/10 hover:bg-emerald-700 transition active:scale-95"
        >
          <UserPlus size={18} /> Tambah Santri
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-100">
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest w-20">No</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Nama Lengkap</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Nomor Induk</th>
              <th className="px-6 py-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredStudents.length > 0 ? (
              filteredStudents.map((s, idx) => (
                <tr key={s.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 text-sm font-semibold text-slate-400">{idx + 1}</td>
                  <td className="px-6 py-4">
                     <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center text-slate-500 group-hover:bg-emerald-100 group-hover:text-emerald-600 transition-colors">
                           <User size={18} />
                        </div>
                        <span className="text-sm font-bold text-slate-900 uppercase tracking-tight">{s.nama}</span>
                     </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-semibold text-slate-600">{s.nis}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => handleEdit(s)}
                        className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition"
                      >
                        <Edit3 size={18} />
                      </button>
                      <button 
                        onClick={() => handleDelete(s.id)}
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="p-20 text-center">
                  <p className="text-slate-400 font-semibold italic text-sm">Tidak ada santri yang sesuai pencarian.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl border border-slate-100 relative animate-in zoom-in-95 duration-300">
            <button onClick={closeModal} className="absolute top-6 right-6 text-slate-400 hover:text-slate-900 transition">
              <X size={24} />
            </button>
            <div className="mb-8">
              <h3 className="text-xl font-bold text-slate-900">
                {editingId ? 'Edit Data Santri' : 'Tambah Santri Baru'}
              </h3>
              <p className="text-xs font-semibold text-slate-500 mt-1 uppercase tracking-wider">Identitas Akademik Santri</p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Nama Lengkap</label>
                <input 
                  autoFocus
                  type="text" 
                  value={form.nama}
                  onChange={(e) => setForm({...form, nama: e.target.value})}
                  className="w-full bg-slate-50 border-none p-4 rounded-2xl font-bold text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500 text-sm" 
                  placeholder="Masukkan nama lengkap..." 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Nomor Induk (NIS)</label>
                <input 
                  type="text" 
                  value={form.nis}
                  onChange={(e) => setForm({...form, nis: e.target.value})}
                  className="w-full bg-slate-50 border-none p-4 rounded-2xl font-bold text-slate-900 outline-none focus:ring-2 focus:ring-emerald-500 text-sm" 
                  placeholder="Masukkan NIS..." 
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold uppercase text-xs tracking-widest mt-4 shadow-xl hover:bg-slate-800 transition active:scale-95"
              >
                Simpan Perubahan
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentManager;
