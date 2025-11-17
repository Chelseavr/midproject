export interface Skill {
  name: string;
  level: number;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface Project {
  name: string;
  tech: string[];
}

export interface Education {
  degree: string;
  university: string;
  period: string;
  gpa: string;
  certifications: string[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

export interface SocialLinks {
  linkedin: string;
  github: string;
  website: string;
}

export interface Profile {
  name: string;
  tagline: string;
  photo: string;
}

export interface CVData {
  profile: Profile;
  summary: string;
  contact: ContactInfo;
  socials: SocialLinks;
  skills: Skill[];
  experiences: Experience[];
  projects: Project[];
  education: Education;
}

export const cvData: CVData = {
  profile: {
    name: "Chelsea Rantung",
    tagline: "Calon Pengembang Front-End",
    photo: "/src/assets/profile-photo.jpg", // Using the path from the old component
  },
  summary:
    "Mahasiswa Ilmu Komputer semester 5 yang antusias dan termotivasi dengan minat kuat pada pengembangan web front-end. Bersemangat untuk menerapkan pengetahuan yang terus berkembang dalam React, TypeScript, dan teknologi web modern untuk menciptakan pengalaman web yang menarik dan ramah pengguna. Seorang pembelajar cepat yang berdedikasi untuk menulis kode yang bersih, efisien, dan berkolaborasi secara efektif dalam lingkungan tim.",
  contact: {
    email: "vristychelsea@gmail.com",
    phone: "+62 812-4450-4645",
    location: "Airmadidi, Universitas Klabat",
  },
  socials: {
    linkedin: "#",
    github: "#",
    website: "#",
  },
  skills: [
    { name: "React", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "Tailwind CSS", level: 95 },
    { name: "JavaScript", level: 90 },
    { name: "HTML/CSS", level: 95 },
    { name: "Git", level: 80 },
  ],
  experiences: [
    {
      title: "Magang Pengembang Front-End",
      company: "Innovatech Solutions",
      period: "Musim Panas 2024",
      description:
        "Membantu dalam pengembangan fitur-fitur antarmuka pengguna untuk aplikasi web menggunakan React dan Tailwind CSS. Memperoleh pengalaman langsung dengan arsitektur berbasis komponen dan kontrol versi (Git).",
    },
    {
      title: "Proyek Akademik: Platform E-Learning",
      company: "Universitas Klabat (Tugas Kuliah)",
      period: "Semester 4, 2024",
      description:
        "Mengembangkan prototipe platform e-learning interaktif menggunakan React, TypeScript, dan API RESTful. Berfokus pada desain antarmuka pengguna, manajemen state, dan tata letak responsif.",
    },
  ],
  projects: [
    { name: "Platform E-Commerce", tech: ["React", "TypeScript", "Stripe"] },
    { name: "Aplikasi Manajemen Tugas", tech: ["React", "Firebase", "Material-UI"] },
    { name: "Dasbor Portofolio", tech: ["React", "D3.js", "Redux"] },
  ],
  education: {
    degree: "Sarjana Ilmu Komputer",
    university: "Universitas Klabat",
    period: "2023 - Sekarang",
    certifications: [
      "Sertifikasi Pengembang Profesional React",
      "Pola JavaScript Tingkat Lanjut",
      "Spesialis Aksesibilitas Web",
    ],
  },
};
