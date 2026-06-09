import { ResumeData } from "./types";

export const defaultResumeData: ResumeData = {
  profile: {
    name: "김지우",
    englishName: "Jiwoo Kim",
    role: "Senior Frontend Engineer",
    motto: "단순함은 궁극의 정교함이다. (Simplicity is the ultimate sophistication)",
    tagline: "코드와 아름다운 사용자 인터랙션의 조화를 그리는 프론트엔드 엔지니어입니다.",
    bio: [
      "저는 단순히 화면을 구현하는 것을 넘어, 사용자의 여정이 물 흐르듯 자연스럽고 따뜻하도록 섬세한 인터랙션을 설계하는 엔지니어입니다. 웹 성능 최적화와 컴포넌트 아키텍처에 큰 즐거움을 느낍니다.",
      "디자이너의 의도를 존중하고 백엔드의 구조를 이해하며 협업할 때 가장 최선의 결과물이 도출된다는 가치를 믿고 실천하고 있습니다. 끊임없이 진화하는 기술 생태계 속에서 근본적인 원리에 집중합니다."
    ],
    email: "jiwoo.dev@example.com",
    phone: "010-1234-5678",
    location: "서울, 대한민국",
    github: "https://github.com",
    blog: "https://velog.io",
    linkedin: "https://linkedin.com",
    avatarUrl: "",
    status: "열린 대화와 새로운 시도를 언제나 환영합니다 😊"
  },
  skills: [
    { id: "s1", name: "React & Next.js", category: "Frontend", proficiency: 92 },
    { id: "s2", name: "TypeScript", category: "Frontend", proficiency: 90 },
    { id: "s3", name: "Tailwind CSS", category: "Frontend", proficiency: 95 },
    { id: "s4", name: "HTML5 & Semantic Web", category: "Frontend", proficiency: 95 },
    { id: "s5", name: "Node.js & Express", category: "Backend", proficiency: 75 },
    { id: "s6", name: "PostgreSQL & Supabase", category: "Backend", proficiency: 70 },
    { id: "s7", name: "RESTful API Design", category: "Backend", proficiency: 82 },
    { id: "s8", name: "Figma UI/UX Sketching", category: "Design", proficiency: 85 },
    { id: "s9", name: "Layout & Animation", category: "Design", proficiency: 90 },
    { id: "s10", name: "Git & GitHub Action", category: "Tools & Others", proficiency: 88 },
    { id: "s11", name: "Vite & Build Tooling", category: "Tools & Others", proficiency: 80 }
  ],
  experiences: [
    {
      id: "e1",
      period: "2024.03 - 현재",
      company: "시너지 테크랩 (Synergy TechLab)",
      role: "프론트엔드 파트 리드 & 코어 아키텍트",
      location: "서울",
      bullets: [
        "사내 핵심 웹 디자인 시스템 플랫폼 설계 및 전사 공동 모듈 배포 (UI 구성 효율 약 50% 개선)",
        "메인 데이터 인텐시브 대시보드 리액트 렌더링 최적화 작업을 주도하여 초기 로딩 성능 45% 단축",
        "웹 브라우저 기반 동적 자산 플로우그래프 드래그 앤 드롭 캔버스 엔진 기획 및 전담 개발"
      ]
    },
    {
      id: "e2",
      period: "2021.08 - 2024.01",
      company: "웨이브 스튜디오 (Wave Studio)",
      role: "주니어 프론트엔드 엔지니어",
      location: "서울",
      bullets: [
        "SaaS 협업 저작 툴 웹 서비스 퍼포먼스 다듬기 및 상태 관리 경량화 도입 (Zustand 활용)",
        "동적 페이지 최적화와 반응형 레이아웃 리빌딩을 통한 검색 엔진 SEO 점수 최고 등급 달성",
        "개발자와 디자이너 소통을 위한 피그마 토큰과 코드 간 자동 동기화 스크립트 도구 셋 구축"
      ]
    }
  ],
  projects: [
    {
      id: "p1",
      title: "프로젝트 아틀라스 (Project Atlas)",
      period: "2024.08 - 2024.11",
      shortDesc: "대용량 실시간 차트 시각화 및 커스터마이징 가능한 데이터 대시보드 빌더",
      longDesc: "지리 정보 시스템(GIS) 데이터와 복잡한 비즈니스 지표를 연동하여 가상의 흐름도를 그리듯 직관적으로 데이터를 연결하는 캔버스 형태의 솔루션입니다. 렌더링 리소스를 분배하기 위하여 가상 스크롤 기법과 React Canvas 버퍼링을 결합하여 초당 60프레임의 최적 렌더링 성능을 보장합니다.",
      roleInProject: "대시보드 설계, 캔버스 코어 인터랙션, 차트 모듈 개발 총괄",
      tags: ["React", "TypeScript", "D3.js", "Tailwind CSS", "Framer Motion"],
      githubUrl: "https://github.com",
      demoUrl: "https://example.com"
    },
    {
      id: "p2",
      title: "디자인 링크 (DesignSync Link)",
      period: "2023.05 - 2023.09",
      shortDesc: "피그마 변수와 컴포넌트 스타일 정보를 실제 소스 코드와 자동 동기화하는 도구",
      longDesc: "피그마 API를 이용하여 디자인 토큰 변경 사항을 실시간 감지한 후 소스 코드의 테마 사양 파일(JSON, CSS, TS)을 자동으로 패스하고 생성해 줍니다. 디자인과 엔지니어 팀 간 소통 미스 비용을 전면 해소하는 협업 소프트웨어입니다.",
      roleInProject: "피그마 웹훅 파서, 브라우저 확장 인터페이스 개발",
      tags: ["Figma API", "Node.js", "React", "Zustand"],
      githubUrl: "https://github.com"
    }
  ]
};
