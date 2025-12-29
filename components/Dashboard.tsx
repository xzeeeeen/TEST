
import React, { useMemo, useState, useEffect } from 'react';
import { Student, Subject, GradesData, Tab } from '../types';
import { Users, BookOpen, Star, TrendingUp, AlertCircle, Sparkles, Trophy, Target, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { generateDashboardInsight } from '../services/geminiService';

interface Props {
  students: Student[];
  subjects: Subject[];
  grades: GradesData;
  onSwitchTab: (tab: Tab) => void;
}

const Dashboard: React.FC<Props> = ({ students, subjects, grades, onSwitchTab }) => {
  const [insight, setInsight] = useState<string>("Menganalisis data akademik...");

  const stats = useMemo(() => {
    let totalScore = 0;
    let entries = 0;
    let underPerforming = 0;
    const studentAverages: {id: string, name: string, avg: number}[] = [];

    students.forEach(stu => {
      let stuTotal = 0;
      let stuCount = 0;
      subjects.forEach(sub => {
        const g = grades[sub.id]?.[stu.id];
        if (g) {
          const avg = (g.uh1 + g.uh2 + g.uh3 + g.pts + g.uas) / 5;
          stuTotal += avg;
          stuCount++;
          totalScore += avg;
          entries++;
          if (avg < 75) underPerforming++;
        }
      });
      if (stuCount > 0) {
        studentAverages.push({ id: stu.id, name: stu.nama, avg: stuTotal / stuCount });
      }
    });

    const averageGrade = entries > 0 ? (totalScore / entries).toFixed(1) : "0";
    const rankings = studentAverages.sort((a, b) => b.avg - a.avg).slice(0, 5);
    
    return {
      averageGrade,
      underPerforming,
      totalStudents: students.length,
      totalSubjects: subjects.length,
      totalEntries: entries,
      rankings
    };
  }, [students, subjects, grades]);

  useEffect(() => {
    if (stats.totalEntries > 0) {
      generateDashboardInsight(stats).then(setInsight);
    }
  }, [stats]);

  const chartData = useMemo(() => {
    return subjects.map(sub => {
      const subGrades = grades[sub.id] || {};
      let subTotal = 0;
      let subEntries = 0;
      students.forEach(stu => {
        const g = subGrades[stu.id];
        if (g) {
          subTotal += (g.uh1 + g.uh2 + g.uh3 + g.pts + g.uas) / 5;
          subEntries++;
        }
      });
      return {
        name: sub.nama.length > 10 ? sub.nama.substring(0, 10) + '..' : sub.nama,
        avg: subEntries > 0 ? Math.round(subTotal / subEntries) : 0
      };
    }).filter(d => d.avg > 0);
  }, [students, subjects, grades]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      {/* Welcome Banner */}
      <div className="bg-emerald-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl shadow-emerald-900/10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30">
              <Sparkles size={14} className="text-emerald-300" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-200">AI Personal Assistant</span>
            </div>
            <h2 className="text-2xl font-bold leading-tight max-w-2xl text-white">
              "{insight}"
            </h2>
          </div>
          <button 
            onClick={() => onSwitchTab('grading')}
            className="shrink-0 bg-white text-emerald-900 px-6 py-3.5 rounded-2xl font-bold text-sm flex items-center gap-2 hover:bg-emerald-50 transition shadow-lg"
          >
            Lengkapi Penilaian <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Santri', val: stats.totalStudents, icon: Users, color: 'blue' },
          { label: 'Mata Pelajaran', val: stats.totalSubjects, icon: BookOpen, color: 'indigo' },
          { label: 'Rerata Kelas', val: stats.averageGrade, icon: Star, color: 'amber' },
          { label: 'Bimbingan', val: stats.underPerforming, icon: AlertCircle, color: 'rose' },
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-all group">
            <div className={`w-12 h-12 bg-${item.color}-50 text-${item.color}-600 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
              <item.icon size={24} />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-1">{item.val}</h3>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Analytics Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h4 className="font-bold text-slate-900 text-lg flex items-center gap-3">
              <TrendingUp size={20} className="text-emerald-600" />
              Capaian Nilai Mapel
            </h4>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-3 py-1 bg-slate-50 rounded-full">Statistik Semester</span>
          </div>
          <div className="h-[300px] w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }}
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontWeight: 700 }}
                  />
                  <Bar dataKey="avg" radius={[10, 10, 10, 10]} barSize={40}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.avg < 75 ? '#ef4444' : '#10b981'} fillOpacity={0.8} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 gap-3 border border-dashed border-slate-200 rounded-3xl">
                <Target size={40} className="opacity-10" />
                <p className="text-sm font-semibold">Belum ada data nilai</p>
              </div>
            )}
          </div>
        </div>

        {/* Top Student Ranking */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
           <h4 className="font-bold text-slate-900 text-lg mb-8 flex items-center gap-3">
              <Trophy className="text-amber-500" size={20} />
              Peringkat Kelas
           </h4>
           <div className="space-y-4">
              {stats.rankings.length > 0 ? stats.rankings.map((rank, i) => (
                <div key={rank.id} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-emerald-200 transition-all group">
                   <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${
                     i === 0 ? 'bg-amber-100 text-amber-600 shadow-sm' : 'bg-slate-200 text-slate-600'
                   }`}>
                     {i + 1}
                   </div>
                   <div className="flex-1 overflow-hidden">
                      <p className="font-bold text-slate-900 truncate group-hover:text-emerald-700">{rank.name}</p>
                      <p className="text-[10px] font-semibold text-slate-500">Skor Akhir: {rank.avg.toFixed(1)}</p>
                   </div>
                </div>
              )) : (
                <p className="text-center py-10 text-slate-400 italic text-sm">Belum ada data</p>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
