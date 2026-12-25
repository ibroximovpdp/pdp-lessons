export type Lang = "uz" | "en";

export type SlideTheme = "dark" | "light";

export interface SlideMeta {
  id: number;
  chapterUz: string;
  chapterEn: string;
  titleUz: string;
  titleEn: string;
  theme: SlideTheme;
  stages: number;
}

export interface SlideProps {
  lang: Lang;
  stage: number;
  setStage: (s: number) => void;
  audienceEstimate: number | null;
  setAudienceEstimate: (val: number | null) => void;
  reducedMotion: boolean;
  goToSlide: (slideIndex: number) => void;
}

export interface SpeakerNote {
  slideId: number;
  titleUz: string;
  titleEn: string;
  conceptsUz: string[];
  conceptsEn: string[];
  scriptUz: string;
  scriptEn: string;
  formulaGuideUz: string;
  formulaGuideEn: string;
  stageCuesUz: string[];
  stageCuesEn: string[];
  pitfallsUz: string;
  pitfallsEn: string;
  transitionUz: string;
  transitionEn: string;
}

export interface QAItem {
  id: number;
  level: "beginner" | "intermediate" | "advanced";
  slideRef: number;
  questionUz: string;
  questionEn: string;
  answerUz: string;
  answerEn: string;
  mathDetail?: string;
}
