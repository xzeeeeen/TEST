
import React, { useState } from 'react';
import { Student, Subject, GradesData, Grade } from '../types';
import { ChevronRight, BookOpen, List, LayoutGrid, Info, Search } from 'lucide-react';

interface Props {
  students: Student[];
  subjects: Subject[];
  grades: GradesData;
  setGrades: React.Dispatch<React.SetStateAction<GradesData>>;
}

const GradingSheet: React.FC<Props> = ({ students, subjects, grades, setGrades }) => {
  const [selectedSub, setSelectedSub] = useState<string | null>(subjects[0]?.id || null);
  const [bulkVal, setBulkVal] = useState('');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  const filteredStudents = students.filter(s => s.nama.toLowerCase().includes(search.toLowerCase()));
  const activeGrades = selectedSub ? (grades[selectedSub] || {}) : {};

  // Local state for immediate UI feedback while typing
  const [localInputs, setLocalInputs] = useState<{[key: string]: string}>({});

  const handleUpdate = (studentId: string, field: keyof Grade, val: string) => {
    if (!selectedSub) return;
    
    const key = `${studentId}-${field}`;
    // Always store as string in local state to allow deleting (empty string)
    setLocalInputs(prev => ({ ...prev, [key]: val }));

    // Update main state only with a valid number or 0 if empty
    const numVal = val === '' ? 0 : Math.max(0, Math.min(100, parseInt(val) || 0));
    
    setGrades(prev => {
      const currentMapelGrades = prev[selectedSub] || {};
      const currentStudentGrade = currentMapelGrades[studentId] || { uh1: 0, uh2: 0, uh3: 0, pts: 0, uas: 0 };
      return {
        ...prev,
        [selectedSub]: {
          ...currentMapelGrades,
          [studentId]: { ...currentStudentGrade, [field]: numVal }
        }
      };
    });
  };

  const handleBulkUpdate = (field: keyof Grade) => {
    if (!selectedSub || !bulkVal) return;
    const val = parseInt(bulkVal) || 0;
    
    setGrades(prev => {
      const currentMapelGrades = { ...prev[selectedSub] || {} };
      students.forEach(stu => {
        const current = currentMapelGrades[stu.id] || { uh1: 0, uh2: 0, uh3: 0, pts: 0, uas: 0 };
        currentMapelGrades[stu.id] = { ...current, [field]: val };
      });
      return { ...prev, [selectedSub]: currentMapelGrades };
    });
    setBulkVal('');
    setLocalInputs({}); // Clear local inputs on bulk update to sync with main state
  };

  const calculateAvg = (g?: Grade) => {
    if (!g) return 0;
    return Math.round((g.uh1 + g.uh2 + g.uh3 + g.pts + g.uas) / 5);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in duration-500 pb-24">
      {/* Sidebar Mapel */}
      <aside className="w-full lg:w-80 shrink-0">
        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-5 ml-4">Mata Pelajaran</h4>
        <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible gap-3 pb-4 lg:pb-0 scrollbar-hide">
          {subjects.map(s => (
            <button
              key={s.id}
              onClick={() => {
                setSelectedSub(s.id);
                setLocalInputs({}); // Clear local inputs when changing subject
              }}
              className={`shrink-0 lg:w-full text-left p-5 rounded-3xl flex items-center justify-between transition-all border-2 ${
                selectedSub === s.id 
                  ? 'bg-[#064e3b] text-white border-emerald-500 shadow-2xl shadow-emerald-900/30' 
                  : 'bg-white border-slate-100 text-slate-600 hover:border-emerald-200 shadow-sm'
              }`}
            >
              <div className="flex items-center gap-4">
                <BookOpen size={20} className={selectedSub === s.id ? 'opacity-100' : 'opacity-40'} />
                <span className="font-black text-sm uppercase tracking-tight truncate max-w-[150px]">{s.nama}</span>
              </div>
              <ChevronRight size={16} className={selectedSub === s.id ? 'opacity-100' : 'opacity-20'} />
            </button>
          ))}
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 space-y-6">
        {/* Toolset & Search */}
        <div className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col xl:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-6 w-full xl:w-auto">
             <div className="bg-slate-50 p-2 rounded-2xl flex gap-1 border border-slate-100">
                <button onClick={() => setViewMode('table')} className={`p-3 rounded-xl transition-all ${viewMode === 'table' ? 'bg-white shadow-md text-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}><List size={22}/></button>
                <button onClick={() => setViewMode('cards')} className={`p-3 rounded-xl transition-all ${viewMode === 'cards' ? 'bg-white shadow-md text-emerald-600' : 'text-slate-400 hover:text-slate-600'}`}><LayoutGrid size={22}/></button>
             </div>
             <div className="relative w-full sm:w-64 group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-500 transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Cari nama santri..." 
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-50 rounded-2xl text-sm font-bold focus:ring-0 focus:border-emerald-500 focus:bg-white outline-none transition-all"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
             </div>
          </div>

          <div className="flex items-center gap-3 w-full xl:w-auto bg-emerald-50/50 p-2.5 rounded-[2rem] border border-emerald-100/50">
             <input 
               type="number" 
               inputMode="numeric"
               placeholder="0" 
               className="w-20 bg-white border-2 border-emerald-100 p-3.5 rounded-2xl text-center font-black text-slate-900 text-lg outline-none focus:border-emerald-500 transition-all"
               value={bulkVal}
               onChange={(e) => setBulkVal(e.target.value)}
             />
             <div className="flex gap-2">
                {['uh1', 'pts', 'uas'].map(f => (
                  <button 
                    key={f}
                    onClick={() => handleBulkUpdate(f as any)}
                    className="whitespace-nowrap px-6 py-3.5 bg-slate-900 text-white text-[10px] font-black rounded-2xl hover:bg-emerald-600 transition shadow-lg uppercase tracking-widest active:scale-95"
                  >
                    Set {f}
                  </button>
                ))}
             </div>
          </div>
        </div>

        {/* Data View */}
        {viewMode === 'table' ? (
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-100">
                  <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest w-12 text-center">No</th>
                  <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Identitas Santri</th>
                  {['UH1', 'UH2', 'UH3', 'PTS', 'UAS'].map(h => (
                    <th key={h} className="px-6 py-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">{h}</th>
                  ))}
                  <th className="px-8 py-6 text-[10px] font-black text-emerald-600 uppercase tracking-widest text-center bg-emerald-50/50">Rata-rata</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredStudents.map((stu, idx) => {
                  const g = activeGrades[stu.id];
                  const avg = calculateAvg(g);
                  return (
                    <tr key={stu.id} className="hover:bg-emerald-50/10 transition-colors group">
                      <td className="px-8 py-5 text-xs font-black text-slate-300 text-center">{idx + 1}</td>
                      <td className="px-8 py-5">
                        <p className="text-sm font-black text-slate-900 uppercase truncate max-w-[250px]">{stu.nama}</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">{stu.nis}</p>
                      </td>
                      {['uh1', 'uh2', 'uh3', 'pts', 'uas'].map(field => {
                        const val = localInputs[`${stu.id}-${field}`] ?? ((g as any)?.[field]?.toString() || "");
                        return (
                          <td key={field} className="px-2 py-5 text-center">
                            <input 
                              type="number"
                              inputMode="numeric"
                              value={val}
                              onChange={(e) => handleUpdate(stu.id, field as keyof Grade, e.target.value)}
                              className={`w-16 h-14 text-center text-lg font-black rounded-2xl border-2 transition-all outline-none focus:ring-4 focus:ring-emerald-500/10 ${
                                parseInt(val || "0") < 75 ? 'bg-rose-50 border-rose-100 text-rose-600' : 'bg-slate-50 border-slate-50 text-slate-900 focus:bg-white focus:border-emerald-500'
                              }`}
                            />
                          </td>
                        );
                      })}
                      <td className="px-8 py-5 text-center bg-emerald-50/20">
                         <div className={`text-xl font-black ${avg < 75 ? 'text-rose-600' : 'text-emerald-700'}`}>{avg}</div>
                      </td>
                    </tr>
                  );
                })}
                {students.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-24 text-center">
                       <Info size={48} className="mx-auto text-slate-200 mb-5" />
                       <p className="text-slate-400 font-black italic uppercase tracking-widest text-xs">Belum Ada Data Santri</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        ) : (
          /* Responsive Card View */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredStudents.map((stu, idx) => {
              const g = activeGrades[stu.id];
              const avg = calculateAvg(g);
              return (
                <div key={stu.id} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl shadow-slate-200/50 space-y-6 hover:-translate-y-1 transition-all">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                       <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center text-xs font-black text-slate-400">{idx+1}</div>
                       <div>
                         <h5 className="font-black text-slate-900 uppercase text-sm">{stu.nama}</h5>
                         <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stu.nis}</p>
                       </div>
                    </div>
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner ${avg < 75 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600'}`}>
                      {avg}
                    </div>
                  </div>
                  <div className="grid grid-cols-5 gap-3">
                    {['uh1', 'uh2', 'uh3', 'pts', 'uas'].map(field => {
                      const val = localInputs[`${stu.id}-${field}`] ?? ((g as any)?.[field]?.toString() || "");
                      return (
                        <div key={field} className="space-y-2">
                          <label className="text-[8px] font-black text-slate-400 uppercase text-center block tracking-tighter">{field}</label>
                          <input 
                            type="number"
                            inputMode="numeric"
                            value={val}
                            onChange={(e) => handleUpdate(stu.id, field as keyof Grade, e.target.value)}
                            className="w-full h-14 text-center text-sm font-black bg-slate-50 border-2 border-slate-50 rounded-2xl focus:border-emerald-500 focus:bg-white outline-none transition-all"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default GradingSheet;
