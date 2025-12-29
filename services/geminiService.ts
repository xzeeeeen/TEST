
import { GoogleGenAI } from "@google/genai";
import { Student, StudentExtra } from "../types";

export const generateNote = async (
  student: Student,
  grades: { [subjectName: string]: number },
  extra: StudentExtra
) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Anda adalah seorang wali kelas di Madrasah. 
    Buatlah catatan wali kelas yang memotivasi, profesional, dan bersifat personal dalam Bahasa Indonesia untuk santri berikut:
    
    Nama: ${student.nama}
    Rata-rata Nilai Mapel: ${JSON.stringify(grades)}
    Sikap Spiritual: ${extra.behavior.spiritual}
    Sikap Sosial: ${extra.behavior.social}
    Kehadiran (Sakit/Izin/Alpa): ${extra.attendance.sakit}/${extra.attendance.izin}/${extra.attendance.alpa}
    
    Persyaratan:
    1. Maksimal 3 kalimat pendek namun bermakna.
    2. Berikan pujian jika nilai rata-rata bagus (>80) atau motivasi jika ada nilai kurang.
    3. Singgung sedikit tentang aspek perilaku sosial/spiritualnya jika relevan.
    4. Gunakan gaya bahasa yang sopan, membangun, dan tulus.
    
    Kembalikan hanya teks catatan saja tanpa kutipan atau awalan.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "Anda adalah asisten administrasi sekolah yang ahli dalam memberikan umpan balik pedagogis yang positif dan konstruktif.",
        temperature: 0.7,
      }
    });
    return response.text || "Teruslah belajar dengan giat dan tingkatkan prestasimu di semester berikutnya.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Pertahankan semangat belajarmu dan tingkatkan kedisiplinan di masa mendatang.";
  }
};

export const generateDashboardInsight = async (stats: any) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `Berikan satu kalimat motivasi atau insight singkat untuk wali kelas berdasarkan statistik kelas ini: ${JSON.stringify(stats)}. Fokus pada peningkatan kualitas belajar.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch {
    return "Fokus pada pembinaan karakter dan peningkatan literasi santri.";
  }
};
