import React, { useState } from 'react';
import { ArrowLeft, Reply, Star, Archive, Trash2, Forward, MoreVertical } from 'lucide-react';
import EmailComposer from '../components/EmailComposer';
import { Email } from '../types';

interface EmailDetailViewProps {
  email: Email;
  onBack: () => void;
  onReply: (replyEmail: { to: string; subject: string; body: string }) => void;
  onToggleStar: () => void;
  onArchive: () => void;
  onDelete: () => void;
}

const EmailDetailView: React.FC<EmailDetailViewProps> = ({
  email,
  onBack,
  onReply,
  onToggleStar,
  onArchive,
  onDelete
}) => {
  const [showReplyComposer, setShowReplyComposer] = useState(false);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getPriorityBadge = (priority: string) => {
    const colors = {
      high: 'bg-red-100 text-red-800',
      medium: 'bg-yellow-100 text-yellow-800',
      low: 'bg-green-100 text-green-800'
    };
    return colors[priority as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  if (showReplyComposer) {
    return (
      <div className="p-6">
        <EmailComposer
          variant="assist"
          replyTo={{
            subject: email.subject,
            body: email.body,
            sender: email.senderEmail
          }}
          onClose={() => setShowReplyComposer(false)}
          onSend={(replyEmail) => {
            onReply(replyEmail);
            setShowReplyComposer(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Inbox</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={onToggleStar}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <Star className={`w-5 h-5 ${email.isStarred ? 'text-yellow-400 fill-current' : 'text-gray-400'}`} />
          </button>
          
          <button
            onClick={onArchive}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <Archive className="w-5 h-5 text-gray-600" />
          </button>
          
          <button
            onClick={onDelete}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <Trash2 className="w-5 h-5 text-red-500" />
          </button>
          
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <MoreVertical className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Email Content */}
      <div className="card">
        {/* Email Header */}
        <div className="border-b border-gray-200 pb-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-text-primary mb-2">{email.subject}</h1>
              <div className="flex items-center space-x-4 text-text-secondary">
                <span className="font-medium">{email.sender}</span>
                <span>&lt;{email.senderEmail}&gt;</span>
                <span>{formatDate(email.receivedAt)}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {email.isPrioritized && (
                <span className={`px-2 py-1 text-xs rounded-full ${getPriorityBadge(email.priority)}`}>
                  {email.priority.toUpperCase()} PRIORITY
                </span>
              )}
              <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-text-secondary">
                {email.category}
              </span>
            </div>
          </div>

          {email.labels.length > 0 && (
            <div className="flex items-center space-x-2">
              {email.labels.map((label) => (
                <span key={label} className="px-2 py-1 text-xs rounded-full bg-accent/10 text-accent">
                  {label}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Email Body */}
        <div className="prose max-w-none mb-6">
          <div className="whitespace-pre-wrap text-text-primary leading-relaxed">
            {email.body}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 pt-6 border-t border-gray-200">
          <button
            onClick={() => setShowReplyComposer(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Reply className="w-4 h-4" />
            <span>Reply</span>
          </button>
          
          <button className="btn-secondary flex items-center space-x-2">
            <Forward className="w-4 h-4" />
            <span>Forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailDetailView;