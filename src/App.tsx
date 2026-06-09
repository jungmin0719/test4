/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Globe, 
  Linkedin, 
  Printer, 
  Eye, 
  Settings, 
  Copy, 
  Check, 
  Sparkles,
  FileDown
} from "lucide-react";
import { defaultResumeData } from "./preset";
import { ResumeData } from "./types";
import { ResumeView } from "./components/ResumeView";
import { ResumeEdit } from "./components/ResumeEdit";
import { motion, AnimatePresence } from "motion/react";

const ACCENTS = {
  olive: {
    primary: "text-emerald-700 bg-emerald-50",
    badge: "bg-emerald-50/70 text-emerald-800 border-emerald-100",
    bar: "bg-emerald-600",
    border: "border-emerald-250",
    hoverBg: "hover:bg-emerald-50",
    bulletDot: "bg-emerald-500 border-emerald-200",
    ring: "ring-emerald-100/40 bg-emerald-100",
    glow: "shadow-emerald-100/50"
  },
  indigo: {
    primary: "text-indigo-700 bg-indigo-50",
    badge: "bg-indigo-50/70 text-indigo-805 border-indigo-100",
    bar: "bg-indigo-600",
    border: "border-indigo-250",
    hoverBg: "hover:bg-indigo-50",
    bulletDot: "bg-indigo-500 border-indigo-200",
    ring: "ring-indigo-100/40 bg-indigo-100",
    glow: "shadow-indigo-100/50"
  },
  terracotta: {
    primary: "text-amber-800 bg-amber-50",
    badge: "bg-amber-50/70 text-amber-900 border-amber-100",
    bar: "bg-amber-600",
    border: "border-amber-250",
    hoverBg: "hover:bg-amber-50",
    bulletDot: "bg-amber-500 border-amber-200",
    ring: "ring-amber-100/40 bg-amber-100",
    glow: "shadow-amber-100/50"
  },
  violet: {
    primary: "text-violet-700 bg-violet-50",
    badge: "bg-violet-50/70 text-violet-800 border-violet-100",
    bar: "bg-violet-600",
    border: "border-violet-250",
    hoverBg: "hover:bg-violet-50",
    bulletDot: "bg-violet-500 border-violet-200",
    ring: "ring-violet-100/40 bg-violet-100",
    glow: "shadow-violet-100/50"
  },
  rose: {
    primary: "text-rose-700 bg-rose-50",
    badge: "bg-rose-50/70 text-rose-800 border-rose-100",
    bar: "bg-rose-600",
    border: "border-rose-250",
    hoverBg: "hover:bg-rose-50",
    bulletDot: "bg-rose-500 border-rose-200",
    ring: "ring-rose-100/40 bg-rose-100",
    glow: "shadow-rose-100/50"
  },
};

export default function App() {
  // State initialization with localStorage fallback
  const [resumeData, setResumeData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem("portfolio_builder_data");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return defaultResumeData;
      }
    }
    return defaultResumeData;
  });

  const [accentKey, setAccentKey] = useState<keyof typeof ACCENTS>(() => {
    const saved = localStorage.getItem("portfolio_builder_accent");
    return (saved && saved in ACCENTS ? saved : "olive") as keyof typeof ACCENTS;
  });

  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // Trigger auto-save inside memory storage
  const handleDataChange = (newData: ResumeData) => {
    setResumeData(newData);
    localStorage.setItem("portfolio_builder_data", JSON.stringify(newData));
  };

  const handleAccentChange = (key: keyof typeof ACCENTS) => {
    setAccentKey(key);
    localStorage.setItem("portfolio_builder_accent", key);
  };

  const handleResetData = () => {
    setResumeData(defaultResumeData);
    localStorage.setItem("portfolio_builder_data", JSON.stringify(defaultResumeData));
  };

  const handleImportData = (importedData: ResumeData) => {
    setResumeData(importedData);
    localStorage.setItem("portfolio_builder_data", JSON.stringify(importedData));
  };

  // Quick Copy Event Helper
  const handleCopyText = (text: string, identifier: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(identifier);
    setTimeout(() => setCopiedField(null), 1800);
  };

  const activeAccent = ACCENTS[accentKey];
  const { profile } = resumeData;

  const getInitials = (name: string) => {
    if (!name) return "Intro";
    return name.slice(0, 2);
  };

  const getAvatarGradient = (key: string) => {
    switch (key) {
      case "olive": return "from-emerald-600 via-teal-600 to-emerald-800";
      case "indigo": return "from-indigo-600 via-blue-600 to-indigo-850";
      case "terracotta": return "from-amber-600 via-orange-600 to-red-800";
      case "violet": return "from-violet-600 via-fuchsia-600 to-violet-850";
      case "rose": return "from-rose-600 via-pink-600 to-rose-800";
      default: return "from-zinc-700 via-zinc-600 to-zinc-800";
    }
  };

  // Auto trigger body class matching during Print routines
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FBFBF9] text-zinc-800 font-sans p-4 sm:p-6 lg:p-10 select-text flex flex-col justify-start">
      <div className="w-full max-w-7xl mx-auto flex flex-col gap-6 print-full-width">
        
        {/* UPPER STATUS & LOGO PANEL - HIDDEN IN PRINT */}
        <header className="no-print flex flex-col md:flex-row items-center justify-between border border-zinc-150/80 bg-white rounded-2xl p-4 shadow-2xs gap-4">
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className={`p-2 rounded-xl border ${activeAccent.badge}`}>
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-sm sm:text-base text-zinc-900 tracking-tight flex items-center gap-1.5">
                자기소개 포트폴리오 메이커
                <span className="text-[10px] font-normal px-2 py-0.5 rounded-full border border-zinc-150 text-zinc-400 font-mono">Bento UI</span>
              </h1>
              <p className="hidden sm:block text-[10px] text-zinc-400 font-sans">실시간 반응형 원페이지 소개서 & 고해상도 PDF 스펙 인쇄 연계</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-4 w-full md:w-auto">
            {/* Inline Theme Accent Swapper */}
            <div className="flex items-center gap-2 border border-zinc-150 bg-zinc-50 px-3 py-1.5 rounded-xl">
              <span className="text-[9px] uppercase font-bold text-zinc-400 tracking-wider font-mono mr-1">Accent</span>
              <div className="flex items-center gap-1.5">
                {(Object.keys(ACCENTS) as Array<keyof typeof ACCENTS>).map((key) => (
                  <button
                    key={key}
                    onClick={() => handleAccentChange(key)}
                    className={`w-4 h-4 rounded-full border transition-all duration-300 cursor-pointer relative ${
                      key === "olive" ? "bg-emerald-600" :
                      key === "indigo" ? "bg-indigo-600" :
                      key === "terracotta" ? "bg-amber-600" :
                      key === "violet" ? "bg-violet-600" :
                      "bg-rose-600"
                    } ${
                      accentKey === key 
                        ? "scale-125 border-zinc-905 ring-2 ring-zinc-200" 
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                    title={`${key} 컬러 테마`}
                  />
                ))}
              </div>
            </div>

            {/* Main view triggers */}
            <div className="bg-zinc-100 p-1 rounded-xl flex items-center border border-zinc-200">
              <button 
                onClick={() => setIsEditMode(false)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all duration-300 ${
                  !isEditMode 
                    ? "bg-white text-zinc-900 shadow-3xs" 
                    : "text-zinc-500 hover:text-zinc-800"
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                보기 모드
              </button>
              <button 
                onClick={() => setIsEditMode(true)}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all duration-300 ${
                  isEditMode 
                    ? "bg-zinc-900 text-white shadow-3xs" 
                    : "text-zinc-500 hover:text-zinc-800"
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                에디터 열기
              </button>
            </div>

            {/* Print Trigger */}
            <button 
              onClick={handlePrint}
              title="A4 규격 용지 인쇄창을 엽니다."
              className="p-2 rounded-xl border border-zinc-200 bg-white text-zinc-650 hover:bg-zinc-50 transition-colors shadow-2xs hover:shadow-xs cursor-pointer flex items-center justify-center w-9 h-9"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* WORKSPACE AREA */}
        <div className="print-layout">
          {!isEditMode ? (
            /* 1. VIEW MODE: STANDARD PROFILE + PORTFOLIO LAYOUT (Full width Bento grid) */
            <main className="w-full print-main-content">
              <ResumeView data={resumeData} activeAccent={activeAccent} />
            </main>
          ) : (
            /* 2. EDIT WORKSPACE: SPLIT GRID (EDITOR LEFT + LIVE PREVIEW RIGHT) */
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              
              {/* Left Column Mobile Tab Selector */}
              <div className="lg:hidden flex items-center justify-center p-1 bg-zinc-100 border border-zinc-200 rounded-xl no-print">
                <button
                  onClick={() => setMobileTab("edit")}
                  className={`w-1/2 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                    mobileTab === "edit" ? "bg-white text-zinc-900 shadow-2xs" : "text-zinc-500"
                  }`}
                >
                  기록 에디터 폼
                </button>
                <button
                  onClick={() => setMobileTab("preview")}
                  className={`w-1/2 py-2 text-xs font-semibold rounded-lg cursor-pointer ${
                    mobileTab === "preview" ? "bg-white text-zinc-900 shadow-2xs" : "text-zinc-500"
                  }`}
                >
                  실시간 결과 미리보기
                </button>
              </div>

              {/* Left Column: Form Editor (Always visible on desktop, tabbed on mobile) */}
              <div className={`${mobileTab === "edit" ? "block" : "hidden lg:block"} space-y-6 lg:sticky lg:top-8 lg:max-h-[calc(100vh-160px)] lg:overflow-y-auto pr-1`}>
                <ResumeEdit 
                  data={resumeData} 
                  onChange={handleDataChange} 
                  onReset={handleResetData}
                  onImport={handleImportData}
                />
              </div>

              {/* Right Column: Live Render View (Always visible on desktop, tabbed on mobile) */}
              <div className={`${mobileTab === "preview" ? "block" : "hidden lg:block"} space-y-6 lg:max-h-[calc(100vh-160px)] lg:overflow-y-auto pr-1`}>
                <div className="bg-amber-50/50 border border-amber-200/60 p-4 rounded-2xl flex items-center justify-between no-print mb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 block"></span>
                    <p className="text-2xs font-semibold text-amber-900">오른쪽은 인지식 라이브 실시간 정밀 도화 화면입니다.</p>
                  </div>
                  <button 
                    onClick={() => setIsEditMode(false)}
                    className="text-[10px] bg-zinc-900 text-white px-2.5 py-1 rounded-lg font-medium hover:bg-zinc-850 cursor-pointer"
                  >
                    편집창 끄기
                  </button>
                </div>
                
                <div className="border border-zinc-100 bg-white rounded-3xl p-6 md:p-8 shadow-xs relative">
                  <ResumeView data={resumeData} activeAccent={activeAccent} />
                </div>
              </div>

            </div>
          )}
        </div>

        {/* COMPREHENSIVE FOOTER */}
        <footer className="no-print mt-10 border-t border-zinc-150 pt-6 pb-12 text-center space-y-2">
          <p className="text-xs text-zinc-400 font-medium">제공된 양식은 언제든지 웹브라우저 메모리 영역에 비파괴 저장 및 유지됩니다.</p>
          <div className="flex items-center justify-center gap-4 text-[10px] text-zinc-300 font-semibold select-none">
            <span>A4 인쇄 호환형</span>
            <span>•</span>
            <span>JSON 포맷 추출/이식 지원</span>
            <span>•</span>
            <span>반응형 대형 가로 규격 지원</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
