import React, { useState } from "react";
import { 
  User, 
  Sparkles, 
  Code2, 
  Briefcase, 
  Terminal, 
  Trash2, 
  Plus, 
  Save, 
  PlusCircle, 
  FileCheck,
  RotateCcw,
  PlusSquare
} from "lucide-react";
import { ResumeData, Skill, Experience, Project } from "../types";

interface ResumeEditProps {
  data: ResumeData;
  onChange: (newData: ResumeData) => void;
  onReset: () => void;
  onImport: (importedData: ResumeData) => void;
}

type TabType = "profile" | "bio" | "skills" | "experience" | "projects";

export const ResumeEdit: React.FC<ResumeEditProps> = ({ data, onChange, onReset, onImport }) => {
  const [activeTab, setActiveTab] = useState<TabType>("profile");

  // Temporary item creation states
  const [newSkill, setNewSkill] = useState<{ name: string; category: Skill["category"]; proficiency: number }>({
    name: "",
    category: "Frontend",
    proficiency: 80
  });

  const [newExperience, setNewExperience] = useState<{ 
    company: string; 
    role: string; 
    period: string; 
    location: string;
    bullets: string[] 
  }>({
    company: "",
    role: "",
    period: "",
    location: "",
    bullets: [""]
  });

  const [newProject, setNewProject] = useState<{
    title: string;
    period: string;
    shortDesc: string;
    longDesc: string;
    roleInProject: string;
    tagsString: string;
    githubUrl: string;
    demoUrl: string;
  }>({
    title: "",
    period: "",
    shortDesc: "",
    longDesc: "",
    roleInProject: "",
    tagsString: "",
    githubUrl: "",
    demoUrl: ""
  });

  // State update helpers
  const updateProfile = (field: keyof typeof data.profile, value: string | string[]) => {
    const updated = {
      ...data,
      profile: {
        ...data.profile,
        [field]: value
      }
    };
    onChange(updated);
  };

  // Bio specific helper
  const handleBioTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    const paragraphs = text.split("\n\n").filter(p => p.trim() !== "");
    updateProfile("bio", paragraphs);
  };

  // Skill Handlers
  const handleAddSkill = () => {
    if (!newSkill.name.trim()) return;
    const skillItem: Skill = {
      id: "s_" + Date.now(),
      name: newSkill.name.trim(),
      category: newSkill.category,
      proficiency: newSkill.proficiency
    };
    onChange({
      ...data,
      skills: [...data.skills, skillItem]
    });
    setNewSkill({ name: "", category: "Frontend", proficiency: 80 });
  };

  const handleDeleteSkill = (id: string) => {
    onChange({
      ...data,
      skills: data.skills.filter(s => s.id !== id)
    });
  };

  const handleUpdateSkillProficiency = (id: string, value: number) => {
    onChange({
      ...data,
      skills: data.skills.map(s => s.id === id ? { ...s, proficiency: value } : s)
    });
  };

  // Experience Handlers
  const handleAddExperience = () => {
    if (!newExperience.company.trim() || !newExperience.role.trim()) return;
    
    const expItem: Experience = {
      id: "e_" + Date.now(),
      company: newExperience.company.trim(),
      role: newExperience.role.trim(),
      period: newExperience.period.trim() || "2024 - 현재",
      location: newExperience.location.trim() || undefined,
      bullets: newExperience.bullets.filter(b => b.trim() !== "")
    };

    onChange({
      ...data,
      experiences: [...data.experiences, expItem]
    });

    setNewExperience({
      company: "",
      role: "",
      period: "",
      location: "",
      bullets: [""]
    });
  };

  const handleDeleteExperience = (id: string) => {
    onChange({
      ...data,
      experiences: data.experiences.filter(e => e.id !== id)
    });
  };

  const handleExperienceBulletAdd = () => {
    setNewExperience({
      ...newExperience,
      bullets: [...newExperience.bullets, ""]
    });
  };

  const handleExperienceBulletChange = (index: number, val: string) => {
    const newBullets = [...newExperience.bullets];
    newBullets[index] = val;
    setNewExperience({
      ...newExperience,
      bullets: newBullets
    });
  };

  const handleExperienceBulletDelete = (index: number) => {
    if (newExperience.bullets.length === 1) return;
    setNewExperience({
      ...newExperience,
      bullets: newExperience.bullets.filter((_, i) => i !== index)
    });
  };

  // Project Handlers
  const handleAddProject = () => {
    if (!newProject.title.trim()) return;

    const projItem: Project = {
      id: "p_" + Date.now(),
      title: newProject.title.trim(),
      period: newProject.period.trim() || "2024",
      shortDesc: newProject.shortDesc.trim() || "간단한 프로젝트 설명이 입력되지 않았습니다.",
      longDesc: newProject.longDesc.trim() || undefined,
      roleInProject: newProject.roleInProject.trim() || undefined,
      tags: newProject.tagsString.split(",").map(t => t.trim()).filter(t => t !== ""),
      githubUrl: newProject.githubUrl.trim() || undefined,
      demoUrl: newProject.demoUrl.trim() || undefined
    };

    onChange({
      ...data,
      projects: [...data.projects, projItem]
    });

    setNewProject({
      title: "",
      period: "",
      shortDesc: "",
      longDesc: "",
      roleInProject: "",
      tagsString: "",
      githubUrl: "",
      demoUrl: ""
    });
  };

  const handleDeleteProject = (id: string) => {
    onChange({
      ...data,
      projects: data.projects.filter(p => p.id !== id)
    });
  };

  // JSON Export / Import Helper
  const handleExportJSON = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(data, null, 2)
    )}`;
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", `portfolio_resume_${data.profile.englishName || "my"}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          if (event.target?.result) {
            const parsed = JSON.parse(event.target.result as string) as ResumeData;
            if (parsed.profile && Array.isArray(parsed.skills) && Array.isArray(parsed.experiences) && Array.isArray(parsed.projects)) {
              onImport(parsed);
              alert("데이터 파일이 성공적으로 불러와졌습니다!");
            } else {
              alert("올바르지 않은 백업 파일 고유 키를 감지했습니다.");
            }
          }
        } catch (err) {
          alert("파일 파싱 실패. 유효한 JSON 형식 파일을 사용해 주세요.");
        }
      };
    }
  };

  const tabs = [
    { id: "profile" as TabType, label: "기본 프로필", icon: User },
    { id: "bio" as TabType, label: "자기소개글", icon: Sparkles },
    { id: "skills" as TabType, label: "기능/기술", icon: Code2 },
    { id: "experience" as TabType, label: "경력 이력", icon: Briefcase },
    { id: "projects" as TabType, label: "프로젝트", icon: Terminal }
  ];

  return (
    <div className="bg-white border border-zinc-100 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
      {/* Upper bar: Backup & File triggers */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-5">
        <div>
          <h3 className="font-bold text-zinc-900 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
            프로필 에디터 실시간 작동 중
          </h3>
          <p className="text-2xs text-zinc-400 mt-0.5">내용을 입력하시면 오른쪽 페이지에 실시간 반영되며 보관됩니다.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button 
            onClick={handleExportJSON}
            title="현재 작성한 포트폴리오를 JSON 파일로 백업합니다."
            className="text-xs bg-zinc-50 hover:bg-zinc-100 border border-zinc-250 text-zinc-600 px-3 py-1.5 rounded-xl font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            내보내기 (Export)
          </button>
          
          <label className="text-xs bg-zinc-50 hover:bg-zinc-100 border border-zinc-250 text-zinc-600 px-3 py-1.5 rounded-xl font-medium flex items-center gap-1.5 transition-colors cursor-pointer">
            불러오기 (Import)
            <input 
              type="file" 
              accept=".json" 
              onChange={handleImportJSON} 
              className="hidden" 
            />
          </label>
          
          <button 
            onClick={() => {
              if (confirm("초기 샘플 데이터로 복구하시겠습니까? 현재 작성 중이던 내역은 초기화됩니다.")) {
                onReset();
              }
            }}
            title="기본 샘플 데이터로 복원합니다."
            className="text-xs bg-red-50 hover:bg-red-100 text-red-700 border border-red-100 px-3 py-1.5 rounded-xl font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            초기화
          </button>
        </div>
      </div>

      {/* Embedded Settings Tabs Navigation */}
      <div className="flex overflow-x-auto gap-1 border-b border-zinc-100 pb-1.5 -mx-2 px-2 scrollbar-none">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs md:text-sm font-medium rounded-xl whitespace-nowrap transition-all duration-300 cursor-pointer shrink-0 ${
                isActive 
                  ? "bg-zinc-900 text-white shadow-xs" 
                  : "text-zinc-500 hover:text-zinc-800 hover:bg-zinc-50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      <div className="space-y-6 pt-2">
        {/* TAB 1: Profile Information */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1 md:col-span-1">
              <label className="text-xs font-semibold text-zinc-500 block">이름 (Korean Name)</label>
              <input 
                type="text" 
                value={data.profile.name} 
                onChange={(e) => updateProfile("name", e.target.value)} 
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
              />
            </div>

            <div className="space-y-1 md:col-span-1">
              <label className="text-xs font-semibold text-zinc-500 block">이름 (English Name)</label>
              <input 
                type="text" 
                value={data.profile.englishName} 
                onChange={(e) => updateProfile("englishName", e.target.value)} 
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
              />
            </div>

            <div className="space-y-1 md:col-span-1">
              <label className="text-xs font-semibold text-zinc-500 block">직무 / 주요 역할 (Role)</label>
              <input 
                type="text" 
                value={data.profile.role} 
                onChange={(e) => updateProfile("role", e.target.value)} 
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
                placeholder="예: Frontend Developer"
              />
            </div>

            <div className="space-y-1 md:col-span-1">
              <label className="text-xs font-semibold text-zinc-500 block">현황 한 줄 태그 (Status Status)</label>
              <input 
                type="text" 
                value={data.profile.status} 
                onChange={(e) => updateProfile("status", e.target.value)} 
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
                placeholder="예: 자유로운 소통 대기 중"
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-semibold text-zinc-500 block">핵심 좌우명 / 슬로건 (Motto)</label>
              <input 
                type="text" 
                value={data.profile.motto} 
                onChange={(e) => updateProfile("motto", e.target.value)} 
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
                placeholder="인상적인 격언이나 신념을 작성하세요."
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-semibold text-zinc-500 block">나를 나타내는 짧은 문구 (Tagline)</label>
              <input 
                type="text" 
                value={data.profile.tagline} 
                onChange={(e) => updateProfile("tagline", e.target.value)} 
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
              />
            </div>

            <div className="space-y-1 md:col-span-1">
              <label className="text-xs font-semibold text-zinc-500 block">이메일 주소 (Email)</label>
              <input 
                type="email" 
                value={data.profile.email} 
                onChange={(e) => updateProfile("email", e.target.value)} 
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
              />
            </div>

            <div className="space-y-1 md:col-span-1">
              <label className="text-xs font-semibold text-zinc-500 block">연락처 (Phone)</label>
              <input 
                type="text" 
                value={data.profile.phone} 
                onChange={(e) => updateProfile("phone", e.target.value)} 
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
              />
            </div>

            <div className="space-y-1 md:col-span-1">
              <label className="text-xs font-semibold text-zinc-500 block">활동 지역 (Location)</label>
              <input 
                type="text" 
                value={data.profile.location} 
                onChange={(e) => updateProfile("location", e.target.value)} 
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
              />
            </div>

            <div className="space-y-1 md:col-span-1">
              <label className="text-xs font-semibold text-zinc-500 block">프로필 아바타 이미지 주소 (Avatar Image URL)</label>
              <input 
                type="text" 
                value={data.profile.avatarUrl} 
                onChange={(e) => updateProfile("avatarUrl", e.target.value)} 
                placeholder="공란 제출 시 이니셜 약어로 자동 배치됩니다."
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
              />
            </div>

            <div className="space-y-1 md:col-span-1">
              <label className="text-xs font-semibold text-zinc-500 block">GitHub 주소</label>
              <input 
                type="text" 
                value={data.profile.github || ""} 
                onChange={(e) => updateProfile("github", e.target.value)} 
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
              />
            </div>

            <div className="space-y-1 md:col-span-1">
              <label className="text-xs font-semibold text-zinc-500 block">블로그 주소</label>
              <input 
                type="text" 
                value={data.profile.blog || ""} 
                onChange={(e) => updateProfile("blog", e.target.value)} 
                className="w-full text-sm border border-zinc-200 rounded-xl px-3 py-2.5 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50"
              />
            </div>
          </div>
        )}

        {/* TAB 2: Biography Text */}
        {activeTab === "bio" && (
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-zinc-500 block">자기소개 본문내용 (Biography)</label>
              <span className="text-[10px] text-zinc-400 font-mono">단락 구분은 한 칸의 줄바꿈 문자(Enter 2회)를 치시면 적용됩니다.</span>
            </div>
            <textarea
              rows={8}
              value={data.profile.bio.join("\n\n")}
              onChange={handleBioTextChange}
              placeholder="자유롭게 본인의 역량과 자세, 개발 철학에 관한 심화 스토리를 풀어나가 주세요."
              className="w-full text-sm border border-zinc-200 rounded-2xl p-4 outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400 bg-zinc-50/50 leading-relaxed font-sans"
            />
          </div>
        )}

        {/* TAB 3: Skill List */}
        {activeTab === "skills" && (
          <div className="space-y-6">
            {/* Add New Skill Row */}
            <div className="p-4 bg-zinc-50/50 border border-zinc-150 rounded-2xl space-y-3">
              <div className="font-semibold text-xs text-zinc-700 flex items-center gap-1.5">
                <PlusCircle className="w-3.5 h-3.5 text-zinc-500" />
                새로운 매트릭스 기술 등록
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
                <div className="sm:col-span-5 space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400">기술 이름</label>
                  <input 
                    type="text" 
                    value={newSkill.name}
                    onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                    placeholder="예: React Native, Docker..."
                    className="w-full text-xs border border-zinc-200 rounded-lg px-2.5 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400">카테고리</label>
                  <select 
                    value={newSkill.category}
                    onChange={(e) => setNewSkill({ ...newSkill, category: e.target.value as Skill["category"] })}
                    className="w-full text-xs border border-zinc-200 rounded-lg px-2 py-2 outline-none focus:border-zinc-500 bg-white"
                  >
                    <option value="Frontend">Frontend (프론트)</option>
                    <option value="Backend">Backend (백엔드)</option>
                    <option value="Design">Design (디자인)</option>
                    <option value="Tools & Others">Tools & Others (기타 툴)</option>
                  </select>
                </div>

                <div className="sm:col-span-3">
                  <button 
                    onClick={handleAddSkill}
                    className="w-full text-xs bg-zinc-900 border border-zinc-900 text-white font-medium p-2 rounded-lg hover:bg-zinc-800 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    추가
                  </button>
                </div>
              </div>

              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[10px] uppercase tracking-wider font-semibold text-zinc-400">
                  <span>익숙도 레벨 지정</span>
                  <span className="font-mono">{newSkill.proficiency}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <input 
                    type="range" 
                    min="10" 
                    max="100" 
                    step="5"
                    value={newSkill.proficiency}
                    onChange={(e) => setNewSkill({ ...newSkill, proficiency: parseInt(e.target.value) })}
                    className="w-full accent-zinc-800"
                  />
                </div>
              </div>
            </div>

            {/* Existing Skills Manage List */}
            <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block mb-1">보유 스펙 관리 ({data.skills.length})</span>
              {data.skills.map((skill) => (
                <div key={skill.id} className="flex flex-wrap items-center justify-between gap-2 p-2 px-3 border border-zinc-100 rounded-xl hover:bg-zinc-50 transition-colors text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 font-semibold text-[9px] uppercase tracking-wider border border-zinc-150 rounded bg-zinc-100 text-zinc-600">
                      {skill.category}
                    </span>
                    <span className="font-medium text-zinc-800">{skill.name}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1">
                      <input 
                        type="range" 
                        min="10" 
                        max="100" 
                        step="5" 
                        value={skill.proficiency}
                        onChange={(e) => handleUpdateSkillProficiency(skill.id, parseInt(e.target.value))}
                        className="w-20 accent-zinc-800"
                      />
                      <span className="font-mono text-[10px] text-zinc-400 w-8 text-right">{skill.proficiency}%</span>
                    </div>

                    <button 
                      onClick={() => handleDeleteSkill(skill.id)}
                      className="p-1 rounded text-red-500 hover:bg-red-50 transition-colors cursor-pointer"
                      title="삭제"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Work Experience */}
        {activeTab === "experience" && (
          <div className="space-y-6">
            {/* Add New Experience Panel */}
            <div className="p-4 bg-zinc-50/50 border border-zinc-150 rounded-2xl space-y-4">
              <div className="font-semibold text-xs text-zinc-700 flex items-center gap-1.5 border-b border-zinc-100 pb-2">
                <PlusCircle className="w-4 h-4 text-zinc-500" />
                신규 소속 기관 및 경력 등록
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">기관/회사명</label>
                  <input 
                    type="text" 
                    value={newExperience.company}
                    onChange={(e) => setNewExperience({ ...newExperience, company: e.target.value })}
                    placeholder="예: 알파컴퍼니"
                    className="w-full text-xs border border-zinc-200 rounded-lg px-2.5 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">담당 역할 및 직무</label>
                  <input 
                    type="text" 
                    value={newExperience.role}
                    onChange={(e) => setNewExperience({ ...newExperience, role: e.target.value })}
                    placeholder="예: UI/UX Front Engineer"
                    className="w-full text-xs border border-zinc-200 rounded-lg px-2.5 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">근무 기간</label>
                  <input 
                    type="text" 
                    value={newExperience.period}
                    onChange={(e) => setNewExperience({ ...newExperience, period: e.target.value })}
                    placeholder="예: 2023.01 - 2024.05"
                    className="w-full text-xs border border-zinc-200 rounded-lg px-2.5 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">지역 (선택사항)</label>
                  <input 
                    type="text" 
                    value={newExperience.location}
                    onChange={(e) => setNewExperience({ ...newExperience, location: e.target.value })}
                    placeholder="예: 서울"
                    className="w-full text-xs border border-zinc-200 rounded-lg px-2.5 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>
              </div>

              {/* Dynamic bullets for details */}
              <div className="space-y-2">
                <div className="flex items-center justify-between border-t border-zinc-100 pt-2">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">핵심 업무 성과 리스트</label>
                  <button 
                    onClick={handleExperienceBulletAdd}
                    className="text-[10px] bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-semibold px-2 py-1 rounded flex items-center gap-1 cursor-pointer"
                  >
                    성과 문장 추가
                  </button>
                </div>

                <div className="space-y-2">
                  {newExperience.bullets.map((bullet, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <span className="text-zinc-300 font-mono text-[10px] shrink-0">#{idx+1}</span>
                      <input 
                        type="text" 
                        value={bullet}
                        onChange={(e) => handleExperienceBulletChange(idx, e.target.value)}
                        placeholder="예: 메인 관리자 대시보드 렌더 최적화"
                        className="w-full text-xs border border-zinc-250 rounded px-2.5 py-1.5 focus:border-zinc-500"
                      />
                      <button 
                        onClick={() => handleExperienceBulletDelete(idx)}
                        disabled={newExperience.bullets.length === 1}
                        className="p-1 rounded text-zinc-400 hover:text-red-500 transition-colors disabled:opacity-30 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleAddExperience}
                className="w-full text-xs bg-zinc-900 border border-zinc-900 text-white font-medium py-2 rounded-lg hover:bg-zinc-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                신규 경력 추가 완료
              </button>
            </div>

            {/* List of existing experiences */}
            <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block mb-1">등록된 경력 히스토리 ({data.experiences.length})</span>
              {data.experiences.map((exp) => (
                <div key={exp.id} className="p-3 border border-zinc-150 rounded-xl hover:bg-zinc-50 transition-colors flex justify-between items-start text-xs gap-4">
                  <div className="space-y-1 select-none">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold text-zinc-800">{exp.company}</span>
                      <span className="text-zinc-400">|</span>
                      <span className="text-zinc-600 font-medium">{exp.role}</span>
                    </div>
                    <p className="text-[10px] text-zinc-400 font-mono">{exp.period} {exp.location ? `(${exp.location})` : ""}</p>
                    <p className="text-[10px] text-zinc-500 truncate max-w-[300px]">{exp.bullets[0] || ""} 외 {exp.bullets.length - 1}개 내용</p>
                  </div>

                  <button 
                    onClick={() => handleDeleteExperience(exp.id)}
                    className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer self-center"
                    title="기록 소거"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Projects */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            {/* Add New Project Card */}
            <div className="p-4 bg-zinc-50/50 border border-zinc-150 rounded-2xl space-y-4">
              <div className="font-semibold text-xs text-zinc-700 flex items-center gap-1.5 border-b border-zinc-100 pb-2">
                <PlusCircle className="w-4 h-4 text-zinc-500" />
                신규 프로젝트 등록
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">프로젝트명</label>
                  <input 
                    type="text" 
                    value={newProject.title}
                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                    placeholder="예: 디자인링크"
                    className="w-full text-xs border border-zinc-200 rounded-lg px-25 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">프로젝트 기간</label>
                  <input 
                    type="text" 
                    value={newProject.period}
                    onChange={(e) => setNewProject({ ...newProject, period: e.target.value })}
                    placeholder="예: 2024.08 - 2024.11"
                    className="w-full text-xs border border-zinc-200 rounded-lg px-25 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">한 줄 제원 성격</label>
                  <input 
                    type="text" 
                    value={newProject.shortDesc}
                    onChange={(e) => setNewProject({ ...newProject, shortDesc: e.target.value })}
                    placeholder="예: 피그마 스타일과 리액트 자동 스타일을 싱크하는 플랫폼 개발"
                    className="w-full text-xs border border-zinc-200 rounded-lg px-25 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">본인 역할 (Role)</label>
                  <input 
                    type="text" 
                    value={newProject.roleInProject}
                    onChange={(e) => setNewProject({ ...newProject, roleInProject: e.target.value })}
                    placeholder="예: 총괄 기획 설계, Figma API 연동 구조 개발"
                    className="w-full text-xs border border-zinc-200 rounded-lg px-25 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">사용 기술 스택 (쉼표구분)</label>
                  <input 
                    type="text" 
                    value={newProject.tagsString}
                    onChange={(e) => setNewProject({ ...newProject, tagsString: e.target.value })}
                    placeholder="예: React, TypeScript, Node.js"
                    className="w-full text-xs border border-zinc-200 rounded-lg px-25 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">GitHub 링크</label>
                  <input 
                    type="text" 
                    value={newProject.githubUrl}
                    onChange={(e) => setNewProject({ ...newProject, githubUrl: e.target.value })}
                    placeholder="https://github.com..."
                    className="w-full text-xs border border-zinc-200 rounded-lg px-25 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">웹사이트/데모 사이트 링크</label>
                  <input 
                    type="text" 
                    value={newProject.demoUrl}
                    onChange={(e) => setNewProject({ ...newProject, demoUrl: e.target.value })}
                    placeholder="https://example.com..."
                    className="w-full text-xs border border-zinc-200 rounded-lg px-25 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block">세부 기술 기여 성과 (Long Description)</label>
                  <textarea 
                    rows={2}
                    value={newProject.longDesc}
                    onChange={(e) => setNewProject({ ...newProject, longDesc: e.target.value })}
                    placeholder="자부심을 가진 세부 성과와 해결했던 도전 과제를 기입하세요."
                    className="w-full text-xs border border-zinc-200 rounded-lg px-2.5 py-2 outline-none focus:border-zinc-500 bg-white"
                  />
                </div>
              </div>

              <button 
                onClick={handleAddProject}
                className="w-full text-xs bg-zinc-900 border border-zinc-900 text-white font-medium py-2 rounded-lg hover:bg-zinc-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                이 프로젝트 카드 등록 완료
              </button>
            </div>

            {/* List of existing projects */}
            <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
              <span className="text-[10px] uppercase tracking-wider font-semibold text-zinc-400 block mb-1">등록된 포트폴리오 산출물 ({data.projects.length})</span>
              {data.projects.map((proj) => (
                <div key={proj.id} className="p-3 border border-zinc-150 rounded-xl hover:bg-zinc-50 transition-colors flex justify-between items-start text-xs gap-4">
                  <div className="space-y-1 select-none">
                    <span className="font-bold text-zinc-800">{proj.title}</span>
                    <span className="text-zinc-400 font-mono text-[9px] block mb-0.5">{proj.period}</span>
                    <p className="text-[10px] text-zinc-500 truncate max-w-[320px]">{proj.shortDesc}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {proj.tags.map(t => (
                        <span key={t} className="text-[8px] bg-zinc-100 text-zinc-500 px-1 py-0.2 rounded font-mono border border-zinc-150">{t}</span>
                      ))}
                    </div>
                  </div>

                  <button 
                    onClick={() => handleDeleteProject(proj.id)}
                    className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer self-center"
                    title="프로젝트 삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
