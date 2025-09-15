export interface User {
  userId: string;
  emailAddress: string;
  subscription: 'free' | 'pro' | 'business';
  settings: UserSettings;
}

export interface UserSettings {
  autoCategorizationEnabled: boolean;
  aiPrioritizationEnabled: boolean;
  smartRepliesEnabled: boolean;
  followUpSequencesEnabled: boolean;
  categories: string[];
}

export interface Email {
  emailId: string;
  userId: string;
  subject: string;
  body: string;
  sender: string;
  senderEmail: string;
  receivedAt: Date;
  isPrioritized: boolean;
  priority: 'high' | 'medium' | 'low';
  category: string;
  labels: string[];
  isRead: boolean;
  isStarred: boolean;
  hasAttachment: boolean;
}

export interface FollowUpSequence {
  sequenceId: string;
  userId: string;
  name: string;
  triggerCondition: string;
  emails: FollowUpEmail[];
  interval: number;
  isActive: boolean;
}

export interface FollowUpEmail {
  subject: string;
  body: string;
  delayDays: number;
}

export interface SmartReply {
  id: string;
  text: string;
  tone: 'professional' | 'friendly' | 'brief';
  confidence: number;
}

export interface AICategory {
  name: string;
  description: string;
  keywords: string[];
  confidence: number;
}