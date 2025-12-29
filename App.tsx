
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Student, Subject, GradesData, ExtrasData, Settings, Tab, 
  Teacher 
} from './types';
import Dashboard from './components/Dashboard';
import StudentManager from './components/StudentManager';
import SubjectManager from './components/SubjectManager';
import GradingSheet from './components/GradingSheet';
import ExtraManager from './components/ExtraManager';
import ReportCard from './components/ReportCard';
import SettingsPanel from './components/SettingsPanel';
import ToolsPanel from './components/ToolsPanel';
import TeacherManager from './components/TeacherManager';
import { 
  LayoutDashboard, Users, BookOpen, GraduationCap, 
  Heart, CalendarCheck, FileText, Settings as SettingsIcon, 
  LogOut, Menu, X, Sparkles, UserCog,
  ChevronRight, Database, ShieldCheck, ClipboardCheck
} from 'lucide-react';

const App: React.FC = () => {
  // --- DATABASE HELPERS ---
  const getStored = (key: string, def: any) => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : def;
    } catch { return def; }
  };

  // --- STATE INITIALIZATION ---
  const [students, setStudents] = useState<Student[]>(() => getStored('rdm_pro_students', []));
  const [subjects, setSubjects] = useState<Subject[]>(() => getStored('rdm_pro_subjects', []));
  const [grades, setGrades] = useState<GradesData>(() => getStored('rdm_pro_grades', {}));
  const [extras, setExtras] = useState<ExtrasData>(() => getStored('rdm_pro_extras', {}));
  const [settings, setSettings] = useState<Settings>(() => getStored('rdm_pro_settings', {
    madrasah: "Madrasah Modern Digital",
    alamat: "Jl. Pendidikan No. 45, Jakarta",
    kepala: "Dr. H. Ahmad Fauzi, M.Ag.",
    nipKepala: "197505122000031002",
    tanggal: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
    kota: "Jakarta",
    logoLeft: "",
    logoRight: "",
    teachers: [{ id: 'admin', username: 'admin', password: 'admin', nama: 'Administrator', nip: '-', isAdmin: true }],
    wali: "Nama Wali Kelas",
    nipWali: "-"
  }));

  const [currentUser, setCurrentUser] = useState<Teacher | null>(() => {
    const session = localStorage.getItem('rdm_pro_session');
    return session ? JSON.parse(session) : null;
  });

  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginForm, setLoginForm] = useState({ user: '', pass: '' });
  const [loginError, setLoginError] = useState(false);

  // --- PERSISTENCE EFFECT ---
  useEffect(() => {
    localStorage.setItem('rdm_pro_students', JSON.stringify(students));
    localStorage.setItem('rdm_pro_subjects', JSON.stringify(subjects));
    localStorage.setItem('rdm_pro_grades', JSON.stringify(grades));
    localStorage.setItem('rdm_pro_extras', JSON.stringify(extras));
    localStorage.setItem('rdm_pro_settings', JSON.stringify(settings));
  }, [students, subjects, grades, extras, settings]);

  // --- SESSION PERSISTENCE ---
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('rdm_pro_session', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('rdm_pro_session');
    }
  }, [currentUser]);

  // --- ACTIONS ---
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const found = settings.teachers.find(
      t => t.username.toLowerCase() === loginForm.user.toLowerCase() && t.password === loginForm.pass
    );

    if (found) {
      setCurrentUser(found);
      setLoginError(false);
      setLoginForm({ user: '', pass: '' });
    } else {
      setLoginError(true);
      setTimeout(() => setLoginError(false), 2000);
    }
  };

  const handleLogout = useCallback(() => {
    if (confirm("Apakah Anda yakin ingin keluar dari sistem RDM Pro?")) {
      // Hapus data dari storage dan state secara bersamaan
      localStorage.removeItem('rdm_pro_session');
      setCurrentUser(null);
      setActiveTab('dashboard');
      setMobileMenuOpen(false);
    }
  }, []);

  // --- LOGIN VIEW ---
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#064e3b] flex items-center justify-center p-6 relative overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
        <div className="bg-white w-full max-w-md rounded-[3rem] shadow-2xl p-10 text-center animate-in zoom-in-95 duration-500 border border-emerald-800/20 relative z-10">
          <div className="w-20 h-20 bg-emerald-600 rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl rotate-3">
            <GraduationCap className="text-white w-10 h-10" />
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter mb-1">
            RDM <span className="text-emerald-600">PRO</span>
          </h1>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mb-10">Digital Madrasah Ecosystem</p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Username</label>
              <input 
                type="text" 
                required
                value={loginForm.user} 
                onChange={(e) => setLoginForm({...loginForm, user: e.target.value})}
                className="w-full bg-slate-50 border-2 border-slate-50 p-4 rounded-2xl font-bold outline-none focus:border-emerald-500 focus:bg-white transition-all placeholder:text-slate-300" 
                placeholder="admin / guru" 
              />
            </div>
            <div className="space-y-1 text-left">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-4">Password</label>
              <input 
                type="password" 
                required
                value={loginForm.pass} 
                onChange={(e) => setLoginForm({...loginForm, pass: e.target.value})}
                className="w-full bg-slate-50 border-2 border-slate-50 p-4 rounded-2xl font-bold outline-none focus:border-emerald-500 focus:bg-white transition-all placeholder:text-slate-300" 
                placeholder="••••••••" 
              />
            </div>
            {loginError && (
              <p className="text-rose-600 text-[10px] font-black uppercase bg-rose-50 py-3 rounded-xl border border-rose-100 animate-shake">
                Username atau Password Salah!
              </p>
            )}
            <button 
              type="submit"
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black shadow-xl uppercase tracking-widest mt-6 hover:bg-emerald-600 transition-all active:scale-95"
            >
              Masuk Sistem
            </button>
          </form>
          <div className="mt-10 pt-8 border-t border-slate-100 flex justify-between items-center opacity-50">
             <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">v3.0.0 Pro</span>
             <ShieldCheck size={16} className="text-emerald-500" />
          </div>
        </div>
      </div>
    );
  }

  // --- NAVIGATION COMPONENT ---
  const NavItem: React.FC<{ tab: Tab; icon: React.ReactNode; label: string; adminOnly?: boolean }> = ({ tab, icon, label, adminOnly }) => {
    if (adminOnly && !currentUser.isAdmin) return null;
    const isActive = activeTab === tab;
    return (
      <button
        onClick={() => {
          setActiveTab(tab);
          setMobileMenuOpen(false);
        }}
        className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold text-sm transition-all group ${
          isActive 
            ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-900/40' 
            : 'text-emerald-100/40 hover:text-white hover:bg-white/5'
        }`}
      >
        <div className={`transition-transform duration-300 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`}>
           {icon}
        </div>
        {sidebarOpen && <span className="truncate">{label}</span>}
      </button>
    );
  };

  return (
    <div className="flex h-screen bg-[#f8fafc] overflow-hidden font-sans">
      {/* SIDEBAR (TASKBAR) */}
      <aside className={`no-print hidden lg:flex flex-col bg-[#064e3b] sidebar-transition ${sidebarOpen ? 'w-80' : 'w-24'} p-6 relative z-50 shadow-2xl`}>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center shrink-0 shadow-lg rotate-3 group-hover:rotate-0 transition-all">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          {sidebarOpen && <span className="font-black text-white text-2xl tracking-tighter">RDM<span className="text-emerald-400">PRO</span></span>}
        </div>

        <div className="flex-1 space-y-1.5 overflow-y-auto custom-scrollbar pr-2">
          <NavItem tab="dashboard" icon={<LayoutDashboard size={20}/>} label="Dashboard" />
          
          <div className={`pt-6 pb-2 text-[10px] font-black text-emerald-400/30 uppercase tracking-[0.3em] ${sidebarOpen ? 'ml-4' : 'text-center'}`}>
            {sidebarOpen ? 'Manajemen Data' : '•••'}
          </div>
          <NavItem tab="santri" icon={<Users size={20}/>} label="Data Santri" />
          <NavItem tab="mapel" icon={<BookOpen size={20}/>} label="Mata Pelajaran" />
          
          <div className={`pt-6 pb-2 text-[10px] font-black text-emerald-400/30 uppercase tracking-[0.3em] ${sidebarOpen ? 'ml-4' : 'text-center'}`}>
            {sidebarOpen ? 'Akademik' : '•••'}
          </div>
          <NavItem tab="grading" icon={<GraduationCap size={20}/>} label="Input Nilai" />
          <NavItem tab="behavior" icon={<Heart size={20}/>} label="Sikap & Karakter" />
          <NavItem tab="attendance" icon={<CalendarCheck size={20}/>} label="Absensi" />
          <NavItem tab="notes" icon={<ClipboardCheck size={20}/>} label="Catatan Wali" />

          <div className={`pt-6 pb-2 text-[10px] font-black text-emerald-400/30 uppercase tracking-[0.3em] ${sidebarOpen ? 'ml-4' : 'text-center'}`}>
            {sidebarOpen ? 'Output & Sistem' : '•••'}
          </div>
          <NavItem tab="rapor" icon={<FileText size={20}/>} label="Cetak Raport" />
          <NavItem tab="teachers" icon={<UserCog size={20}/>} label="Manajemen Guru" adminOnly />
          <NavItem tab="settings" icon={<SettingsIcon size={20}/>} label="Pengaturan" />
          <NavItem tab="tools" icon={<Database size={20}/>} label="Database" adminOnly />
        </div>

        <div className="mt-8 pt-8 border-t border-white/10">
           <button 
             onClick={handleLogout} 
             className="flex items-center gap-4 w-full p-4 rounded-2xl font-black text-xs text-rose-300 hover:bg-rose-500/20 transition-all uppercase tracking-widest group"
           >
             <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
             {sidebarOpen && <span>Keluar Sesi</span>}
           </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        <header className="no-print h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 lg:px-10 shrink-0 z-40">
          <div className="flex items-center gap-6">
            <button onClick={() => setMobileMenuOpen(true)} className="lg:hidden p-3 text-slate-600 bg-slate-50 rounded-2xl"><Menu size={20} /></button>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="hidden lg:flex p-3 text-slate-400 hover:text-emerald-600 transition bg-slate-50 rounded-xl"><Menu size={18} /></button>
            <div className="hidden sm:block">
               <h2 className="font-black text-slate-900 text-lg tracking-tight uppercase">{activeTab}</h2>
               <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-0.5">{settings.madrasah}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-sm font-black text-slate-900 uppercase">{currentUser.nama}</p>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{currentUser.isAdmin ? 'Level Administrator' : 'Level Wali Kelas'}</p>
            </div>
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center border border-emerald-100 shadow-sm">
               <UserCog className="text-emerald-600 w-6 h-6" />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-10 custom-scrollbar bg-[#f8fafc]">
          {activeTab === 'dashboard' && <Dashboard students={students} subjects={subjects} grades={grades} onSwitchTab={setActiveTab} />}
          {activeTab === 'santri' && <StudentManager students={students} setStudents={setStudents} />}
          {activeTab === 'mapel' && <SubjectManager subjects={subjects} setSubjects={setSubjects} />}
          {activeTab === 'grading' && <GradingSheet students={students} subjects={subjects} grades={grades} setGrades={setGrades} />}
          {activeTab === 'behavior' && <ExtraManager type="behavior" students={students} extras={extras} setExtras={setExtras} />}
          {activeTab === 'attendance' && <ExtraManager type="attendance" students={students} extras={extras} setExtras={setExtras} />}
          {activeTab === 'notes' && <ExtraManager type="notes" students={students} extras={extras} setExtras={setExtras} subjects={subjects} grades={grades} />}
          {activeTab === 'rapor' && <ReportCard students={students} subjects={subjects} grades={grades} extras={extras} settings={settings} />}
          {activeTab === 'teachers' && <TeacherManager settings={settings} setSettings={setSettings} />}
          {activeTab === 'settings' && <SettingsPanel settings={settings} setSettings={setSettings} />}
          {activeTab === 'tools' && (
            <ToolsPanel 
              students={students} setStudents={setStudents} 
              subjects={subjects} setSubjects={setSubjects} 
              grades={grades} setGrades={setGrades} 
              extras={extras} setExtras={setExtras} 
              settings={settings} setSettings={setSettings} 
            />
          )}
        </div>
      </main>

      {/* MOBILE OVERLAY */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-emerald-950/98 p-10 animate-in fade-in duration-300 flex flex-col">
          <div className="flex justify-between items-center mb-12">
            <span className="font-black text-white text-2xl tracking-tighter">RDM<span className="text-emerald-400">PRO</span></span>
            <button onClick={() => setMobileMenuOpen(false)} className="text-white bg-white/10 p-4 rounded-2xl"><X size={24} /></button>
          </div>
          <div className="space-y-4 flex-1 overflow-y-auto pr-4">
            <NavItem tab="dashboard" icon={<LayoutDashboard size={20}/>} label="Dashboard" />
            <NavItem tab="santri" icon={<Users size={20}/>} label="Data Santri" />
            <NavItem tab="grading" icon={<GraduationCap size={20}/>} label="Input Nilai" />
            <NavItem tab="rapor" icon={<FileText size={20}/>} label="Cetak Raport" />
          </div>
          <button onClick={handleLogout} className="mt-8 p-5 bg-rose-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs">Keluar Sistem</button>
        </div>
      )}
    </div>
  );
};

export default App;
