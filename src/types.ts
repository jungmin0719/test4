export interface Profile {
  name: string;
  englishName: string;
  role: string;
  motto: string;
  tagline: string;
  bio: string[];
  email: string;
  phone: string;
  location: string;
  github?: string;
  blog?: string;
  linkedin?: string;
  avatarUrl?: string;
  status: string; // e.g., "새로운 도전을 찾고 있습니다" or "협업 가능"
}

export interface Skill {
  id: string;
  name: string;
  category: "Frontend" | "Backend" | "Design" | "Tools & Others";
  proficiency: number; // 0 - 100
}

export interface Experience {
  id: string;
  period: string;
  company: string;
  role: string;
  location?: string;
  bullets: string[];
}

export interface Project {
  id: string;
  title: string;
  period: string;
  shortDesc: string;
  longDesc?: string;
  roleInProject?: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
}

export interface ResumeData {
  profile: Profile;
  skills: Skill[];
  experiences: Experience[];
  projects: Project[];
}
