export interface Option {
  value: 'A' | 'B' | 'C' | 'D';
  text: string;
  scoreType: string;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
}

export interface Personality {
  id: string; // e.g. "判官", "学者", "掌柜", "国王", "质检员", "艺术家", "懂王", "乐子人"
  name: string; // e.g. "AI判官", "赛博学者", etc.
  description: string;
  traits: string[];
  quote: string;
  partnerName: string;
  partnerDescription: string;
  partnerModel: string;
  partnerModelDesc: string;
  partnerBubble: string;
  bgGradient: string;
  themeColor: string;
  badgeBg: string;
  badgeText: string;
  avatarUrl: string;
  partnerAvatarUrl: string;
}
