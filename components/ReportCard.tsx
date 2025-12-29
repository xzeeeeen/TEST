
import React, { useState, useMemo } from 'react';
import { Student, Subject, GradesData, ExtrasData, Settings, Grade } from '../types';
import { Printer, ChevronLeft, FileText, Users, Download, ShieldCheck } from 'lucide-react';

interface Props {
  students: Student[];
  subjects: Subject[];
  grades: GradesData;
  extras: ExtrasData;
  settings: Settings;
}

const ReportCard: React.FC<Props> = ({ students, subjects, grades, extras, settings }) => {
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const calculateAvg = (g?: Grade) => {
    if (!g) return 0;
    return Math.round((g.uh1 + g.uh2 + g.uh3 + g.pts + g.uas) / 5);
  };

  const getPredikat = (score: number) => {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 75) return 'C';
    return 'D';
  };

  const stats = useMemo(() => {
    if (!selectedStudent) return { total: 0, average: "0" };
    let total = 0;
    let count = 0;
    subjects.forEach(sub => {
      const g = grades[sub.id]?.[selectedStudent.id];
      if (g) {
        total += calculateAvg(g);
        count++;
      }
    });
    return { total, average: count > 0 ? (total / count).toFixed(1) : "0" };
  }, [selectedStudent, subjects, grades]);

  const handlePrint = () => {
    // Memastikan UI web disembunyikan total oleh CSS @media print di index.html
    window.print();
  };

  if (selectedStudent) {
    const ex = extras[selectedStudent.id] || {
      behavior: { spiritual: 'B', social: 'B' },
      attendance: { sakit: 0, izin: 0, alpa: 0 },
      extra: { name: '', grade: '' },
      note: ''
    };

    return (
      <div className="animate-in slide-in-from-bottom-4 duration-500 pb-20">
        <div className="no-print mb-8 flex flex-col md:flex-row items-center justify-between gap-4 bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
           <div className="flex items-center gap-4">
              <button 
                onClick={() => setSelectedStudent(null)}
                className="flex items-center gap-2 text-slate-600 hover:text-slate-900 font-bold text-sm px-4 py-2 bg-slate-50 rounded-xl transition"
              >
                <ChevronLeft size={18} /> Kembali
              </button>
              <div className="h-8 w-px bg-slate-200"></div>
              <h4 className="text-sm font-black text-slate-900 truncate max-w-[200px]">{selectedStudent.nama}</h4>
           </div>
           
           <div className="flex gap-3 w-full md:w-auto">
              <button 
                onClick={handlePrint}
                className="flex-1 md:flex-none flex items-center justify-center gap-3 bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl hover:bg-emerald-700 transition active:scale-95"
              >
                <Printer size={18} /> Cetak & Jadikan PDF
              </button>
           </div>
        </div>

        {/* PRINTABLE AREA (A4 Standard) */}
        <div className="rapor-page bg-white shadow-2xl mx-auto print:shadow-none print:m-0 border border-slate-100 p-[20mm] font-serif">
          <div className="text-black">
            
            {/* Kop Madrasah */}
            <div className="flex items-center justify-between border-b-[3pt] border-double border-black pb-4 mb-8">
              <div className="w-24 h-24 flex items-center justify-center">
                {settings.logoLeft && <img src={settings.logoLeft} className="max-w-full max-h-full object-contain" alt="Logo L" />}
              </div>
              <div className="flex-1 text-center px-6">
                <h1 className="text-xl font-bold uppercase mb-1 leading-tight">{settings.madrasah}</h1>
                <p className="text-[10pt] font-bold uppercase mb-1 leading-tight">{settings.alamat}</p>
                <p className="text-[9pt] italic">Email: support@{settings.madrasah.toLowerCase().replace(/\s/g, '')}.sch.id</p>
              </div>
              <div className="w-24 h-24 flex items-center justify-center">
                {settings.logoRight && <img src={settings.logoRight} className="max-w-full max-h-full object-contain" alt="Logo R" />}
              </div>
            </div>

            <h2 className="text-center font-bold text-base uppercase underline mb-8 tracking-widest">LAPORAN HASIL BELAJAR (RAPORT)</h2>

            {/* Identitas Santri */}
            <div className="grid grid-cols-2 gap-x-12 mb-8 text-[11pt] font-semibold leading-relaxed">
               <div className="space-y-1">
                  <div className="flex"><span className="w-32">Nama Santri</span><span>: {selectedStudent.nama.toUpperCase()}</span></div>
                  <div className="flex"><span className="w-32">NISN / NIS</span><span>: {selectedStudent.nis}</span></div>
                  <div className="flex"><span className="w-32">Kelas</span><span>: VII (Tujuh)</span></div>
               </div>
               <div className="space-y-1">
                  <div className="flex"><span className="w-32">Madrasah</span><span>: {settings.madrasah}</span></div>
                  <div className="flex"><span className="w-32">Tahun Pelajaran</span><span>: 2024/2025</span></div>
                  <div className="flex"><span className="w-32">Semester</span><span>: 1 (Ganjil)</span></div>
               </div>
            </div>

            {/* Tabel Nilai Akademik */}
            <div className="mb-8">
              <h3 className="text-[10pt] font-bold uppercase mb-3">A. NILAI CAPAIAN AKADEMIK</h3>
              <table className="w-full border-collapse border border-black text-[10pt]">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-black p-2 w-10 text-center">NO</th>
                    <th className="border border-black p-2 text-left">MATA PELAJARAN</th>
                    <th className="border border-black p-2 w-16 text-center">NILAI</th>
                    <th className="border border-black p-2 w-16 text-center">PRED</th>
                    <th className="border border-black p-2 text-left">DESKRIPSI CAPAIAN</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((sub, idx) => {
                    const g = grades[sub.id]?.[selectedStudent.id];
                    const avg = calculateAvg(g);
                    const pred = getPredikat(avg);
                    return (
                      <tr key={sub.id}>
                        <td className="border border-black p-2 text-center">{idx + 1}</td>
                        <td className="border border-black p-2 font-bold uppercase">{sub.nama}</td>
                        <td className="border border-black p-2 text-center font-bold">{avg || '-'}</td>
                        <td className="border border-black p-2 text-center font-bold">{pred}</td>
                        <td className="border border-black p-2 leading-relaxed text-[9pt]">
                          {avg >= 75 ? `Telah menunjukkan penguasaan yang sangat baik dalam materi ${sub.nama}.` : `Perlu bimbingan lebih lanjut dan peningkatan belajar dalam materi ${sub.nama}.`}
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="font-bold bg-gray-50 uppercase">
                    <td colSpan={2} className="border border-black p-2 text-right">Total Nilai</td>
                    <td className="border border-black p-2 text-center">{stats.total}</td>
                    <td colSpan={2} className="border border-black p-2"></td>
                  </tr>
                  <tr className="font-bold bg-gray-50 uppercase">
                    <td colSpan={2} className="border border-black p-2 text-right">Rerata Akhir</td>
                    <td className="border border-black p-2 text-center">{stats.average}</td>
                    <td colSpan={2} className="border border-black p-2"></td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Sikap & Kehadiran */}
            <div className="grid grid-cols-2 gap-10 mb-8">
               <div>
                  <h3 className="text-[10pt] font-bold uppercase mb-3">B. NILAI SIKAP</h3>
                  <table className="w-full border-collapse border border-black text-[10pt]">
                     <thead><tr className="bg-gray-100"><th className="border border-black p-2 text-left">ASPEK</th><th className="border border-black p-2 text-center">PREDIKAT</th></tr></thead>
                     <tbody>
                        <tr><td className="border border-black p-2">Sikap Spiritual</td><td className="border border-black p-2 text-center font-bold">{ex.behavior.spiritual}</td></tr>
                        <tr><td className="border border-black p-2">Sikap Sosial</td><td className="border border-black p-2 text-center font-bold">{ex.behavior.social}</td></tr>
                     </tbody>
                  </table>
               </div>
               <div>
                  <h3 className="text-[10pt] font-bold uppercase mb-3">C. KEHADIRAN</h3>
                  <table className="w-full border-collapse border border-black text-[10pt]">
                     <thead><tr className="bg-gray-100"><th className="border border-black p-2 text-left">ALASAN</th><th className="border border-black p-2 text-center">HARI</th></tr></thead>
                     <tbody>
                        <tr><td className="border border-black p-2">1. Sakit</td><td className="border border-black p-2 text-center">{ex.attendance.sakit}</td></tr>
                        <tr><td className="border border-black p-2">2. Izin</td><td className="border border-black p-2 text-center">{ex.attendance.izin}</td></tr>
                        <tr><td className="border border-black p-2">3. Tanpa Keterangan</td><td className="border border-black p-2 text-center">{ex.attendance.alpa}</td></tr>
                     </tbody>
                  </table>
               </div>
            </div>

            {/* Catatan */}
            <div className="mb-16">
               <h3 className="text-[10pt] font-bold uppercase mb-2">D. CATATAN WALI KELAS</h3>
               <div className="border border-black p-4 min-h-[80px] text-[10pt] italic leading-relaxed bg-slate-50/50">
                  {ex.note || 'Tingkatkan prestasimu, terus belajar dengan giat dan jangan mudah menyerah demi masa depan yang lebih baik.'}
               </div>
            </div>

            {/* Signatures */}
            <div className="grid grid-cols-3 gap-6 text-[10pt] font-semibold text-center mt-12">
               <div className="space-y-20">
                  <p>Orang Tua / Wali Santri,</p>
                  <p className="border-b border-black w-3/4 mx-auto pt-4"></p>
               </div>
               <div className="space-y-20">
                  <p>Kepala Madrasah,<br/><span className="font-bold uppercase underline mt-2 block">{settings.kepala}</span>NIP. {settings.nipKepala}</p>
               </div>
               <div className="space-y-20">
                  <p>{settings.kota}, {settings.tanggal}<br/>Wali Kelas,</p>
                  <p className="font-bold uppercase underline mt-2 block">{settings.wali}<br/><span className="font-normal no-underline">NIP. {settings.nipWali}</span></p>
               </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex justify-between items-center bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
         <div>
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Cetak Raport Digital</h3>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">Pilih santri untuk mengunduh raport versi cetak</p>
         </div>
         <div className="bg-emerald-50 px-6 py-3 rounded-2xl border border-emerald-100 flex items-center gap-3">
            <ShieldCheck size={18} className="text-emerald-600" />
            <span className="text-xs font-black text-emerald-700 uppercase">{students.length} Santri Aktif</span>
         </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {students.map(stu => {
          let total = 0;
          let count = 0;
          subjects.forEach(sub => {
            const g = grades[sub.id]?.[stu.id];
            if (g) {
              total += calculateAvg(g);
              count++;
            }
          });
          const avgAll = count > 0 ? Math.round(total / count) : 0;

          return (
            <button 
              key={stu.id} 
              onClick={() => setSelectedStudent(stu)}
              className="bg-white p-6 rounded-[2.5rem] border-2 border-slate-50 hover:border-emerald-500 hover:shadow-2xl hover:shadow-emerald-900/10 transition-all text-left group"
            >
              <div className="flex justify-between items-start mb-8">
                 <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-inner">
                    <FileText size={24} />
                 </div>
                 <div className={`px-4 py-1.5 rounded-full text-[10px] font-black shadow-inner border ${avgAll >= 75 ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'}`}>
                    {avgAll}
                 </div>
              </div>
              <h4 className="text-sm font-black text-slate-900 uppercase truncate mb-1">{stu.nama}</h4>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stu.nis}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ReportCard;
