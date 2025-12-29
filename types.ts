
export interface Student {
  id: string;
  nama: string;
  nis: string;
}

export interface Subject {
  id: string;
  nama: string;
}

export interface Grade {
  uh1: number;
  uh2: number;
  uh3: number;
  pts: number;
  uas: number;
}

export interface SubjectGrades {
  [studentId: string]: Grade;
}

export interface GradesData {
  [subjectId: string]: SubjectGrades;
}

export interface Behavior {
  spiritual: string;
  social: string;
}

export interface Attendance {
  sakit: number;
  izin: number;
  alpa: number;
}

export interface Extra {
  name: string;
  grade: string;
}

export interface StudentExtra {
  behavior: Behavior;
  attendance: Attendance;
  extra: Extra;
  note: string;
}

export interface ExtrasData {
  [studentId: string]: StudentExtra;
}

export interface Teacher {
  id: string;
  username: string;
  password: string;
  nama: string;
  nip: string;
  isAdmin: boolean;
}

export interface Settings {
  madrasah: string;
  alamat: string;
  kepala: string;
  nipKepala: string;
  tanggal: string;
  kota: string;
  logoLeft: string;
  logoRight: string;
  teachers: Teacher[];
  // Fix: Adding missing properties used in ReportCard
  wali: string;
  nipWali: string;
}

export type Tab = 'dashboard' | 'santri' | 'mapel' | 'grading' | 'behavior' | 'attendance' | 'notes' | 'rapor' | 'settings' | 'teachers' | 'tools';
