
import React, { useState } from 'react';
import { Student, ExtrasData, Subject, GradesData } from '../types';
import { Sparkles, Save, UserCheck, MessageSquare, AlertCircle, Loader2 } from 'lucide-react';
import { generateNote } from '../services/geminiService';

interface Props {
  type: 'behavior' | 'attendance' | 'notes';
  students: Student[];
  extras: ExtrasData;
  setExtras: React.Dispatch<React.SetStateAction<ExtrasData>>;
  subjects?: Subject[];
  grades?: GradesData;
}

const ExtraManager: React.FC<Props> = ({ type, students, extras, setExtras, subjects, grades }) => {
  const [loadingAI, setLoadingAI] = useState<string | null>(null);

  const updateExtra = (studentId: string, path: string[], val: any) => {
    setExtras(prev => {
      const current = prev[studentId] || {
        behavior: { spiritual: 'B', social: 'B' },
        attendance: { sakit: 0, izin: 0, alpa: 0 },
        extra: { name: '', grade: '' },
        note: ''
      };

      const updated = { ...current };
      let temp: any = updated;
      for (let i = 0; i < path.length - 1; i++) {
        temp = temp[path[i]];
      }
      temp[path[path.length - 1]] = val;

      return { ...prev, [studentId]: updated };
    });
  };

  const handleGenerateNote = async (stu: Student) => {
    if (!subjects || !grades) return;
    setLoadingAI(stu.id);
    
    // Prepare data for AI
    const stuGrades: { [name: string]: number } = {};
    subjects.forEach(sub => {
      const g = grades[sub.id]?.[stu.id];
      if (g) {
        stuGrades[sub.nama] = Math.round((g.uh1 + g.uh2 + g.uh3 + g.pts + g.uas) / 5);
      }
    });

    const note = await generateNote(stu, stuGrades, extras[stu.id] || {
      behavior: { spiritual: 'B', social: 'B' },
      attendance: { sakit: 0, izin: 0, alpa: 0 },
      extra: { name: '', grade: '' },
      note: ''
    });

    updateExtra(stu.id, ['note'], note);
    setLoadingAI(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex items-center justify-between mb-8">
           <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter flex items-center gap-3">
             {type === 'behavior' && <UserCheck className="text-emerald-500" />}
             {type === 'attendance' && <AlertCircle className="text-emerald-500" />}
             {type === 'notes' && <MessageSquare className="text-emerald-500" />}
             Kelola {type === 'behavior' ? 'Nilai Sikap' : type === 'attendance' ? 'Presensi' : 'Catatan Santri'}
           </h3>
           <div className="flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-widest">
              <Save size={16} />
              Realtime Sync
           </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-slate-50">
                <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest w-12">No</th>
                <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Identitas Santri</th>
                {type === 'behavior' && (
                  <>
                    <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Spiritual</th>
                    <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Sosial</th>
                  </>
                )}
                {type === 'attendance' && (
                  <>
                    <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Sakit</th>
                    <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Izin</th>
                    <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Alpa</th>
                  </>
                )}
                {type === 'notes' && (
                  <th className="pb-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Uraian Catatan Wali Kelas</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {students.map((stu, idx) => {
                const ex = extras[stu.id] || {
                  behavior: { spiritual: 'B', social: 'B' },
                  attendance: { sakit: 0, izin: 0, alpa: 0 },
                  extra: { name: '', grade: '' },
                  note: ''
                };
                return (
                  <tr key={stu.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-6 text-xs font-bold text-slate-400">{idx + 1}</td>
                    <td className="py-6">
                      <p className="text-sm font-bold text-slate-800 uppercase">{stu.nama}</p>
                      <p className="text-[10px] font-medium text-slate-400">{stu.nis}</p>
                    </td>
                    
                    {type === 'behavior' && (
                      <>
                        <td className="py-6 text-center">
                          <select 
                            value={ex.behavior.spiritual}
                            onChange={(e) => updateExtra(stu.id, ['behavior', 'spiritual'], e.target.value)}
                            className="bg-slate-50 border-none p-2 rounded-xl text-sm font-black focus:ring-2 focus:ring-emerald-500 outline-none"
                          >
                            <option value="A">A (Sangat Baik)</option>
                            <option value="B">B (Baik)</option>
                            <option value="C">C (Cukup)</option>
                            <option value="D">D (Kurang)</option>
                          </select>
                        </td>
                        <td className="py-6 text-center">
                          <select 
                            value={ex.behavior.social}
                            onChange={(e) => updateExtra(stu.id, ['behavior', 'social'], e.target.value)}
                            className="bg-slate-50 border-none p-2 rounded-xl text-sm font-black focus:ring-2 focus:ring-emerald-500 outline-none"
                          >
                            <option value="A">A (Sangat Baik)</option>
                            <option value="B">B (Baik)</option>
                            <option value="C">C (Cukup)</option>
                            <option value="D">D (Kurang)</option>
                          </select>
                        </td>
                      </>
                    )}

                    {type === 'attendance' && (
                      <>
                        {['sakit', 'izin', 'alpa'].map(f => (
                          <td key={f} className="py-6 text-center">
                            <input 
                              type="number"
                              min="0"
                              value={(ex.attendance as any)[f]}
                              onChange={(e) => updateExtra(stu.id, ['attendance', f], parseInt(e.target.value) || 0)}
                              className="w-16 bg-slate-50 border-none p-2 rounded-xl text-center text-sm font-bold focus:ring-2 focus:ring-emerald-500 outline-none"
                            />
                          </td>
                        ))}
                      </>
                    )}

                    {type === 'notes' && (
                      <td className="py-6">
                        <div className="flex flex-col gap-2">
                           <textarea 
                              value={ex.note}
                              onChange={(e) => updateExtra(stu.id, ['note'], e.target.value)}
                              placeholder="Ketik catatan di sini..."
                              className="w-full bg-slate-50 border-none p-4 rounded-2xl text-xs font-medium focus:ring-2 focus:ring-emerald-500 outline-none h-20 resize-none"
                           />
                           <button 
                              onClick={() => handleGenerateNote(stu)}
                              disabled={loadingAI === stu.id}
                              className="self-end flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-100 transition disabled:opacity-50"
                           >
                              {loadingAI === stu.id ? <Loader2 className="animate-spin" size={12} /> : <Sparkles size={12} />}
                              Saran AI Gemini
                           </button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExtraManager;
