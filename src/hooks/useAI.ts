import { useState } from 'react';
import { SmartReply, AICategory } from '../types';

export const useAI = () => {
  const [isLoading, setIsLoading] = useState(false);

  const generateSmartReplies = async (emailBody: string, context?: string): Promise<SmartReply[]> => {
    setIsLoading(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock smart replies based on email content
    const replies: SmartReply[] = [
      {
        id: 'reply-1',
        text: 'Thank you for reaching out. I\'ll review this and get back to you by end of day.',
        tone: 'professional',
        confidence: 0.95
      },
      {
        id: 'reply-2',
        text: 'Got it! Let me check my calendar and confirm the timing.',
        tone: 'friendly',
        confidence: 0.88
      },
      {
        id: 'reply-3',
        text: 'Acknowledged. Will update you shortly.',
        tone: 'brief',
        confidence: 0.92
      }
    ];
    
    setIsLoading(false);
    return replies;
  };

  const categorizeEmail = async (subject: string, body: string): Promise<AICategory> => {
    setIsLoading(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Simple keyword-based categorization for demo
    const text = (subject + ' ' + body).toLowerCase();
    
    let category: AICategory;
    
    if (text.includes('meeting') || text.includes('schedule') || text.includes('urgent')) {
      category = {
        name: 'Work',
        description: 'Work-related communications',
        keywords: ['meeting', 'schedule', 'urgent', 'project'],
        confidence: 0.94
      };
    } else if (text.includes('newsletter') || text.includes('unsubscribe')) {
      category = {
        name: 'Newsletter',
        description: 'Newsletter and subscription emails',
        keywords: ['newsletter', 'unsubscribe', 'weekly'],
        confidence: 0.91
      };
    } else if (text.includes('offer') || text.includes('sale') || text.includes('promotion')) {
      category = {
        name: 'Marketing',
        description: 'Marketing and promotional content',
        keywords: ['offer', 'sale', 'promotion', 'discount'],
        confidence: 0.89
      };
    } else {
      category = {
        name: 'Personal',
        description: 'Personal communications',
        keywords: ['personal', 'family', 'friend'],
        confidence: 0.75
      };
    }
    
    setIsLoading(false);
    return category;
  };

  const prioritizeEmail = async (subject: string, body: string, sender: string): Promise<'high' | 'medium' | 'low'> => {
    setIsLoading(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 600));
    
    const text = (subject + ' ' + body).toLowerCase();
    const isInternalSender = sender.includes('@company.com');
    
    let priority: 'high' | 'medium' | 'low' = 'low';
    
    if (text.includes('urgent') || text.includes('asap') || text.includes('immediate')) {
      priority = 'high';
    } else if (text.includes('important') || text.includes('deadline') || isInternalSender) {
      priority = 'medium';
    } else if (text.includes('fyi') || text.includes('newsletter') || text.includes('promotion')) {
      priority = 'low';
    }
    
    setIsLoading(false);
    return priority;
  };

  return {
    generateSmartReplies,
    categorizeEmail,
    prioritizeEmail,
    isLoading
  };
};