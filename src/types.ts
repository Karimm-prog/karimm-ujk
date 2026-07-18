export interface ChallengeDay {
  day: number;
  task: string;
  category: "Refuse" | "Reduce" | "Reuse" | "Recycle" | "Rot";
  description: string;
}

export interface Pledge {
  id: string;
  name: string;
  action: string;
  date: string;
  likes: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface EducationalArticle {
  title: string;
  category: string;
  readTime: string;
  summary: string;
  content: string;
  impact: string;
}
