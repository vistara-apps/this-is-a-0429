import React, { useState, useEffect } from 'react';
import AppShell from './components/AppShell';
import InboxView from './views/InboxView';
import EmailDetailView from './views/EmailDetailView';
import AutomationView from './views/AutomationView';
import { Email, FollowUpSequence } from './types';
import { mockEmails, mockFollowUpSequences } from './data/mockData';
import { useAI } from './hooks/useAI';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('inbox');
  const [emails, setEmails] = useState<Email[]>(mockEmails);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [followUpSequences, setFollowUpSequences] = useState<FollowUpSequence[]>(mockFollowUpSequences);
  
  const { categorizeEmail, prioritizeEmail } = useAI();

  // Simulate AI processing for new emails
  useEffect(() => {
    const processEmailsWithAI = async () => {
      const unprocessedEmails = emails.filter(email => !email.isPrioritized && email.category === 'Personal');
      
      for (const email of unprocessedEmails) {
        try {
          // AI Categorization
          const category = await categorizeEmail(email.subject, email.body);
          
          // AI Prioritization  
          const priority = await prioritizeEmail(email.subject, email.body, email.senderEmail);
          
          setEmails(prev => prev.map(e => 
            e.emailId === email.emailId 
              ? { 
                  ...e, 
                  category: category.name,
                  priority,
                  isPrioritized: priority === 'high' || priority === 'medium'
                }
              : e
          ));
          
          // Small delay to simulate real-time processing
          await new Promise(resolve => setTimeout(resolve, 1000));
        } catch (error) {
          console.error('AI processing failed for email:', email.emailId, error);
        }
      }
    };

    // Only process if we have unprocessed emails
    const hasUnprocessed = emails.some(email => !email.isPrioritized && email.category === 'Personal');
    if (hasUnprocessed) {
      processEmailsWithAI();
    }
  }, [emails, categorizeEmail, prioritizeEmail]);

  const handleEmailClick = (email: Email) => {
    setSelectedEmail(email);
    setCurrentView('email-detail');
    
    // Mark as read
    setEmails(prev => prev.map(e => 
      e.emailId === email.emailId ? { ...e, isRead: true } : e
    ));
  };

  const handleToggleEmailStar = (emailId: string) => {
    setEmails(prev => prev.map(email => 
      email.emailId === emailId ? { ...email, isStarred: !email.isStarred } : email
    ));
  };

  const handleToggleEmailRead = (emailId: string) => {
    setEmails(prev => prev.map(email => 
      email.emailId === emailId ? { ...email, isRead: !email.isRead } : email
    ));
  };

  const handleSendEmail = (newEmail: { to: string; subject: string; body: string }) => {
    console.log('Sending email:', newEmail);
    // In a real app, this would call an API to send the email
    // For demo purposes, we'll just log it
  };

  const handleBackToInbox = () => {
    setSelectedEmail(null);
    setCurrentView('inbox');
  };

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    setSelectedEmail(null);
  };

  const handleCreateFollowUpSequence = (sequence: FollowUpSequence) => {
    setFollowUpSequences(prev => [...prev, sequence]);
  };

  const getFilteredEmails = () => {
    switch (currentView) {
      case 'starred':
        return emails.filter(email => email.isStarred);
      case 'sent':
        return []; // Would contain sent emails in a real app
      case 'archive':
        return []; // Would contain archived emails in a real app
      default:
        return emails.filter(email => !email.isRead || currentView === 'inbox');
    }
  };

  const renderCurrentView = () => {
    if (currentView === 'email-detail' && selectedEmail) {
      return (
        <EmailDetailView
          email={selectedEmail}
          onBack={handleBackToInbox}
          onReply={handleSendEmail}
          onToggleStar={() => handleToggleEmailStar(selectedEmail.emailId)}
          onArchive={() => {
            console.log('Archive email:', selectedEmail.emailId);
            handleBackToInbox();
          }}
          onDelete={() => {
            console.log('Delete email:', selectedEmail.emailId);
            setEmails(prev => prev.filter(e => e.emailId !== selectedEmail.emailId));
            handleBackToInbox();
          }}
        />
      );
    }

    if (currentView === 'automation') {
      return (
        <AutomationView
          followUpSequences={followUpSequences}
          onCreateSequence={handleCreateFollowUpSequence}
        />
      );
    }

    if (currentView === 'settings') {
      return (
        <div className="p-6 max-w-4xl mx-auto">
          <div className="card">
            <h2 className="text-2xl font-bold text-text-primary mb-6">Settings</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-3">AI Features</h3>
                <div className="space-y-3">
                  {[
                    { name: 'AI-Powered Prioritization', description: 'Automatically identify high-priority emails', enabled: true },
                    { name: 'Auto Categorization', description: 'Organize emails into categories automatically', enabled: true },
                    { name: 'Smart Replies', description: 'Generate contextual reply suggestions', enabled: true },
                    { name: 'Follow-up Sequences', description: 'Automate follow-up email sequences', enabled: true }
                  ].map((feature, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border border-gray-200 rounded-md">
                      <div>
                        <div className="font-medium text-text-primary">{feature.name}</div>
                        <div className="text-text-secondary text-sm">{feature.description}</div>
                      </div>
                      <button className={`w-12 h-6 rounded-full ${feature.enabled ? 'bg-accent' : 'bg-gray-300'} relative transition-colors`}>
                        <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${feature.enabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default to inbox-like views
    return (
      <InboxView
        emails={getFilteredEmails()}
        onEmailClick={handleEmailClick}
        onToggleEmailStar={handleToggleEmailStar}
        onToggleEmailRead={handleToggleEmailRead}
        onSendEmail={handleSendEmail}
      />
    );
  };

  return (
    <AppShell currentView={currentView} onViewChange={handleViewChange}>
      {renderCurrentView()}
    </AppShell>
  );
};

export default App;