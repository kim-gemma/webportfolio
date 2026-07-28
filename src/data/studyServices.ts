export type StudyService = {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  status: "available" | "coming-soon";
};

export const STUDY_SERVICES: StudyService[] = [
  {
    id: "speakquest",
    title: "SpeakQuest",
    description: "영어 문장을 게임처럼 암기하고 쉐도잉을 연습하는 영어 학습 서비스",
    icon: "🎮",
    href: "/study/speakquest",
    status: "available",
  },
  {
    id: "information-processing",
    title: "정보처리기사",
    description: "개념 학습, 기출문제, 코드 해석과 오답 복습",
    icon: "💻",
    href: "/study/information-processing",
    status: "coming-soon",
  },
  {
    id: "information-security",
    title: "정보보안기사",
    description: "보안 개념과 기출문제를 반복해서 학습하는 공간",
    icon: "🔐",
    href: "/study/information-security",
    status: "coming-soon",
  },
  {
    id: "sqld",
    title: "SQLD",
    description: "데이터 모델링과 SQL 문제를 학습하는 공간",
    icon: "🗄️",
    href: "/study/sqld",
    status: "coming-soon",
  },
];
