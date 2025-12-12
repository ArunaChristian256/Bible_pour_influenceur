export enum Screen {
  ONBOARDING = 'ONBOARDING',
  DASHBOARD = 'DASHBOARD',
  MEDITATION = 'MEDITATION',
  CHAT = 'CHAT',
  PLAN = 'PLAN',
  COMMUNITY = 'COMMUNITY',
  PROFILE = 'PROFILE',
  BIBLE = 'BIBLE',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  unlocked: boolean;
}