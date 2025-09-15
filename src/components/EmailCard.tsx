import React from 'react';
import { Star, Paperclip, Clock, AlertCircle, Circle } from 'lucide-react';
import { Email } from '../types';

interface EmailCardProps {
  email: Email;
  variant?: 'default' | 'prioritized';
  onClick?: () => void;
  onToggleStar?: () => void;
  onToggleRead?: () => void;
}

const EmailCard: React.FC<EmailCardProps> = ({
  email,
  variant = 'default',
  onClick,
  onToggleStar,
  onToggleRead
}) => {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-500';
      case 'medium': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-gray-400';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div 
      className={`
        card hover:shadow-lg transition-all duration-200 cursor-pointer animate-fade-in
        ${!email.isRead ? 'border-l-4 border-l-primary' : ''}
        ${variant === 'prioritized' ? 'ring-2 ring-accent ring-opacity-20' : ''}
      `}
      onClick={onClick}
    >
      <div className="flex items-start space-x-4">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleRead?.();
          }}
          className="mt-1"
        >
          <Circle 
            className={`w-4 h-4 ${email.isRead ? 'text-gray-300' : 'text-primary fill-current'}`}
          />
        </button>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <h3 className={`font-semibold truncate ${!email.isRead ? 'text-text-primary' : 'text-text-secondary'}`}>
                {email.sender}
              </h3>
              {email.isPrioritized && (
                <AlertCircle className={`w-4 h-4 ${getPriorityColor(email.priority)}`} />
              )}
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="text-xs text-text-secondary">
                {formatTime(email.receivedAt)}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleStar?.();
                }}
                className="p-1 hover:bg-gray-100 rounded"
              >
                <Star 
                  className={`w-4 h-4 ${email.isStarred ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                />
              </button>
            </div>
          </div>
          
          <h4 className={`text-base mb-2 truncate ${!email.isRead ? 'font-semibold' : 'font-normal'}`}>
            {email.subject}
          </h4>
          
          <p className="text-text-secondary text-sm line-clamp-2 mb-3">
            {email.body}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-1 text-xs rounded-full bg-gray-100 text-text-secondary`}>
                {email.category}
              </span>
              {email.labels.map((label) => (
                <span key={label} className="px-2 py-1 text-xs rounded-full bg-accent/10 text-accent">
                  {label}
                </span>
              ))}
            </div>
            
            <div className="flex items-center space-x-2">
              {email.hasAttachment && (
                <Paperclip className="w-4 h-4 text-text-secondary" />
              )}
              <Clock className={`w-4 h-4 ${getPriorityColor(email.priority)}`} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailCard;