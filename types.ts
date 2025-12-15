
export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  remainingSupply: number;
  totalSupply: number;
  nextDose: string;
  image: string;
}

export interface BPReading {
  id: string;
  date: string;
  systolic: number;
  diastolic: number;
  pulse: number;
}

export interface GlucoseReading {
  id: string;
  date: string;
  value: number; // mg/dL
  context: 'Fasting' | 'Post-Meal' | 'Random';
}

export interface RewardTransaction {
  id: string;
  date: string;
  description: string;
  points: number;
  type: 'EARNED' | 'REDEEMED';
}

export interface RewardItem {
  id: string;
  title: string;
  cost: number;
  description: string;
  icon: string;
}

export interface CommunicationPreferences {
  language: string;
  channels: {
    whatsapp: boolean;
    sms: boolean;
    voice: boolean;
    email: boolean;
  };
}

export interface UserProfile {
  name: string;
  loyaltyPoints: number;
  tier: 'Bronze' | 'Silver' | 'Gold';
  preferences: CommunicationPreferences;
  rewardHistory: RewardTransaction[];
  hasConsented: boolean; // Added for onboarding
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface AppNotification {
  id: string;
  type: 'MEDICATION' | 'REFILL' | 'HEALTH' | 'SYSTEM' | 'VOICE' | 'SURVEY';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionId?: string;
}

export interface SurveyQuestion {
  id: string;
  question: string;
  type: 'RATING' | 'TEXT';
}

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  MEDICATIONS = 'MEDICATIONS',
  HEALTH = 'HEALTH',
  AI_ASSISTANT = 'AI_ASSISTANT',
  REWARDS = 'REWARDS',
  PROFILE = 'PROFILE',
  SUPPORT = 'SUPPORT' // New view
}
