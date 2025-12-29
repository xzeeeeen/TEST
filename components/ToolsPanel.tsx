
import React, { useRef } from 'react';
import { Student, Subject, GradesData, ExtrasData, Settings } from '../types';
import { Download, Upload, Database, FileSpreadsheet, Trash2, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface Props {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  subjects: Subject[];
  setSubjects: React.Dispatch<React.SetStateAction<Subject[]>>;
  grades: GradesData;
  setGrades: React.Dispatch<React.SetStateAction<GradesData>>;
  extras: ExtrasData;
  setExtras: React.Dispatch<React.SetStateAction<ExtrasData>>;
  settings: Settings;
  setSettings: React.Dispatch<React.SetStateAction<Settings>>;
}

const ToolsPanel: React.FC<Props> = ({ 
  students, setStudents, 
  subjects, setSubjects, 
  grades, setGrades, 
  extras, setExtras, 
  settings, setSettings 
}) => {
  const restoreRef = useRef<HTMLInputElement>(null);
  const importExcelRef = useRef<HTMLInputElement>(null);

  const exportJSON = () => {
    const data = { 
      students, subjects, grades, extras, settings, 
      version: '2.0.1', 
      exportDate: new Date().toLocaleString('id-ID') 
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BACKUP_RDM_PRO_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRestore = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string);
        if (confirm("Restore akan menghapus data yang ada saat ini dan menggantinya dengan data backup. Lanjutkan?")) {
          if (data.students) setStudents(data.students);
          if (data.subjects) setSubjects(data.subjects);
          if (data.grades) setGrades(data.grades);
          if (data.extras) setExtras(data.extras);
          if (data.settings) setSettings(data.settings);
          alert("Data berhasil dipulihkan!");
        }
      } catch (err) {
        alert("Gagal memproses file backup. Pastikan format file benar.");
      }
    };
    reader.readAsText(file);
    if(e.target) e.target.value = '';
  };

  const exportExcelStudents = () => {
    if (students.length === 0) return alert("Tidak ada data santri untuk diekspor.");
    const XLSX = (window as any).XLSX;
    const dataToExport = students.map((s, idx) => ({
      No: idx + 1,
      Nama: s.nama,
      NIS: s.nis
    }));
    const ws = XLSX.utils.json_to_sheet(dataToExport);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data Santri");
    XLSX.writeFile(wb, "RDM_DATA_SANTRI.xlsx");
  };

  const handleImportExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const XLSX = (window as any).XLSX;
    const reader = new FileReader();
    reader.onload = (evt: any) => {
      const bstr = evt.target.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws);
      
      const importedStudents: Student[] = data.map((item: any) => ({
        id: 'S' + Math.random().toString(36).substr(2, 9),
        nama: item.Nama || item.nama || "Tanpa Nama",
        nis: String(item.NIS || item.nis || "")
      }));

      if (importedStudents.length > 0) {
        if (confirm(`Ditemukan ${importedStudents.length} santri. Tambahkan ke database?`)) {
          setStudents(prev => [...prev, ...importedStudents]);
          alert("Import Excel Berhasil!");
        }
      }
    };
    reader.readAsBinaryString(file);
    if(e.target) e.target.value = '';
  };

  const resetAll = () => {
    const code = Math.floor(1000 + Math.random() * 9000);
    const confirmCode = prompt(`PERINGATAN! Seluruh data akan dihapus permanen. Ketik kode ini [${code}] untuk mengonfirmasi:`);
    if (confirmCode === String(code)) {
      setStudents([]);
      setSubjects([]);
      setGrades({});
      setExtras({});
      alert("Database telah dibersihkan.");
    } else if (confirmCode !== null) {
      alert("Kode salah. Reset dibatalkan.");
    }
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Card 1: Backup & Restore */}
        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between">
           <div>
              <div className="w-14 h-14 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-600 mb-6">
                 <Database size={28} />
              </div>
              <h4 className="font-black text-slate-800 uppercase tracking-tighter text-xl mb-2">Pencadangan Sistem</h4>
              <p className="text-xs font-medium text-slate-400 mb-8 leading-relaxed">
                Amankan data penilaian dan profil madrasah Anda. File JSON hasil backup dapat digunakan untuk memindahkan data antar perangkat atau sebagai arsip semester.
              </p>
           </div>
           <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={exportJSON}
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95"
              >
                <Download size={18} /> Export JSON
              </button>
              <button 
                onClick={() => restoreRef.current?.click()}
                className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-slate-100 text-slate-700 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
              >
                <Upload size={18} /> Import JSON
              </button>
              <input type="file" ref={restoreRef} onChange={handleRestore} className="hidden" accept=".json" />
           </div>
        </div>

        {/* Card 2: Excel Integration */}
        <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col justify-between">
           <div>
              <div className="w-14 h-14 bg-blue-50 rounded-3xl flex items-center justify-center text-blue-600 mb-6">
                 <FileSpreadsheet size={28} />
              </div>
              <h4 className="font-black text-slate-800 uppercase tracking-tighter text-xl mb-2">Integrasi Excel</h4>
              <p className="text-xs font-medium text-slate-400 mb-8 leading-relaxed">
                Kelola data santri massal lebih mudah. Ekspor data yang ada ke Excel atau impor daftar santri baru dari file spreadsheet Anda.
              </p>
           </div>
           <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={exportExcelStudents}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
              >
                <Download size={18} /> Export XLSX
              </button>
              <button 
                onClick={() => importExcelRef.current?.click()}
                className="flex-1 flex items-center justify-center gap-2 bg-white border-2 border-slate-100 text-slate-700 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-slate-50 transition-all active:scale-95"
              >
                <Upload size={18} /> Import XLSX
              </button>
              <input type="file" ref={importExcelRef} onChange={handleImportExcel} className="hidden" accept=".xlsx, .xls" />
           </div>
        </div>

        {/* Card 3: Danger Zone */}
        <div className="bg-rose-50 p-10 rounded-[3rem] border border-rose-100 shadow-xl shadow-rose-100/30 md:col-span-2">
           <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 shrink-0 animate-pulse">
                 <ShieldAlert size={40} />
              </div>
              <div className="flex-1 text-center md:text-left">
                 <h4 className="font-black text-rose-900 uppercase tracking-tighter text-xl mb-2">Zona Pembersihan Data</h4>
                 <p className="text-sm font-bold text-rose-700/60 leading-relaxed mb-6">
                    Aksi ini bersifat destruktif. Seluruh data nilai, daftar santri, dan pengaturan akan dihapus secara permanen. Pastikan Anda telah melakukan backup sebelum melanjutkan.
                 </p>
                 <button 
                    onClick={resetAll}
                    className="flex items-center justify-center gap-3 bg-rose-600 text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-rose-200 hover:bg-rose-700 transition-all active:scale-95 mx-auto md:mx-0"
                 >
                    <Trash2 size={20} /> Reset Seluruh Database
                 </button>
              </div>
           </div>
        </div>

        {/* Info Card */}
        <div className="md:col-span-2 flex justify-center py-6">
           <div className="flex items-center gap-3 bg-emerald-100/50 px-6 py-3 rounded-full border border-emerald-100">
              <CheckCircle2 className="text-emerald-600" size={16} />
              <span className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">Sistem Berjalan pada RDM Pro v2.0.1 Stable</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default ToolsPanel;
