import { Email, User, FollowUpSequence } from '../types';

export const mockUser: User = {
  userId: 'user-1',
  emailAddress: 'john.doe@company.com',
  subscription: 'pro',
  settings: {
    autoCategorizationEnabled: true,
    aiPrioritizationEnabled: true,
    smartRepliesEnabled: true,
    followUpSequencesEnabled: true,
    categories: ['Work', 'Personal', 'Marketing', 'Support', 'Newsletter']
  }
};

export const mockEmails: Email[] = [
  {
    emailId: 'email-1',
    userId: 'user-1',
    subject: 'Q4 Budget Review Meeting - Action Required',
    body: 'Hi John, We need to schedule the Q4 budget review meeting. Please confirm your availability for next week. This is urgent as we need to finalize the numbers before the board meeting.',
    sender: 'Sarah Johnson',
    senderEmail: 'sarah.johnson@company.com',
    receivedAt: new Date('2024-01-15T09:30:00'),
    isPrioritized: true,
    priority: 'high',
    category: 'Work',
    labels: ['urgent', 'meeting'],
    isRead: false,
    isStarred: true,
    hasAttachment: false
  },
  {
    emailId: 'email-2',
    userId: 'user-1',
    subject: 'New Feature Request from Client',
    body: 'Our biggest client has requested a new dashboard feature. Can we discuss implementation timeline and resource allocation?',
    sender: 'Mike Chen',
    senderEmail: 'mike.chen@company.com',
    receivedAt: new Date('2024-01-15T08:45:00'),
    isPrioritized: true,
    priority: 'high',
    category: 'Work',
    labels: ['client', 'feature-request'],
    isRead: false,
    isStarred: false,
    hasAttachment: true
  },
  {
    emailId: 'email-3',
    userId: 'user-1',
    subject: 'Weekly Newsletter - Tech Trends',
    body: 'This week in tech: AI advancements, new frameworks, and industry insights.',
    sender: 'Tech Weekly',
    senderEmail: 'newsletter@techweekly.com',
    receivedAt: new Date('2024-01-15T07:00:00'),
    isPrioritized: false,
    priority: 'low',
    category: 'Newsletter',
    labels: ['newsletter', 'tech'],
    isRead: true,
    isStarred: false,
    hasAttachment: false
  },
  {
    emailId: 'email-4',
    userId: 'user-1',
    subject: 'Project Status Update Required',
    body: 'Hi John, Please provide an update on the current project status. The client is asking for a progress report.',
    sender: 'Lisa Wang',
    senderEmail: 'lisa.wang@company.com',
    receivedAt: new Date('2024-01-15T06:30:00'),
    isPrioritized: true,
    priority: 'medium',
    category: 'Work',
    labels: ['project', 'status-update'],
    isRead: false,
    isStarred: false,
    hasAttachment: false
  },
  {
    emailId: 'email-5',
    userId: 'user-1',
    subject: 'Special Offer: 50% Off Premium Plan',
    body: 'Limited time offer! Upgrade to our premium plan and save 50%. Offer expires soon.',
    sender: 'Marketing Team',
    senderEmail: 'marketing@service.com',
    receivedAt: new Date('2024-01-14T16:20:00'),
    isPrioritized: false,
    priority: 'low',
    category: 'Marketing',
    labels: ['promotion', 'offer'],
    isRead: true,
    isStarred: false,
    hasAttachment: false
  }
];

export const mockFollowUpSequences: FollowUpSequence[] = [
  {
    sequenceId: 'seq-1',
    userId: 'user-1',
    name: 'Meeting Follow-up',
    triggerCondition: 'After sending meeting invite',
    emails: [
      {
        subject: 'Meeting Reminder - Tomorrow',
        body: 'Just a friendly reminder about our meeting tomorrow.',
        delayDays: 1
      },
      {
        subject: 'Meeting Follow-up',
        body: 'Thank you for the productive meeting. Here are the action items we discussed.',
        delayDays: 1
      }
    ],
    interval: 24,
    isActive: true
  },
  {
    sequenceId: 'seq-2',
    userId: 'user-1',
    name: 'Client Onboarding',
    triggerCondition: 'New client signup',
    emails: [
      {
        subject: 'Welcome to Our Service!',
        body: 'Thank you for choosing us. Here\'s everything you need to get started.',
        delayDays: 0
      },
      {
        subject: 'Getting Started Guide',
        body: 'Here are some tips to help you make the most of our platform.',
        delayDays: 3
      },
      {
        subject: 'How are you finding everything?',
        body: 'We\'d love to hear about your experience so far.',
        delayDays: 7
      }
    ],
    interval: 24,
    isActive: true
  }
];