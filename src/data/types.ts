export type StageKey = 'zero' | 'core' | 'applied' | 'pro' | 'check';

export interface CodeSnippet {
  title: string;
  language: string;
  code: string;
}

export interface CalloutNote {
  tone: 'info' | 'warning' | 'tip';
  title: string;
  body: string;
}

export interface TutorialStage {
  key: StageKey;
  label: string;
  headline: string;
  summary: string;
  bullets: string[];
  code?: CodeSnippet;
  callout?: CalloutNote;
}

export interface TutorialModuleData {
  id: string;
  uowId: string;
  phase: string;
  title: string;
  subtitle: string;
  difficulty: string;
  tags: string[];
  stages: TutorialStage[];
}

export interface NavItem {
  id: string;
  label: string;
  badge?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}
