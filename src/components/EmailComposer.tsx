import React, { useState } from 'react';
import { Send, Sparkles, X, Clock } from 'lucide-react';
import { SmartReply } from '../types';
import { useAI } from '../hooks/useAI';

interface EmailComposerProps {
  variant?: 'assist' | 'plain';
  replyTo?: {
    subject: string;
    body: string;
    sender: string;
  };
  onClose?: () => void;
  onSend?: (email: { to: string; subject: string; body: string }) => void;
}

const EmailComposer: React.FC<EmailComposerProps> = ({
  variant = 'plain',
  replyTo,
  onClose,
  onSend
}) => {
  const [to, setTo] = useState(replyTo?.sender || '');
  const [subject, setSubject] = useState(replyTo ? `Re: ${replyTo.subject}` : '');
  const [body, setBody] = useState('');
  const [smartReplies, setSmartReplies] = useState<SmartReply[]>([]);
  const [showSmartReplies, setShowSmartReplies] = useState(false);
  
  const { generateSmartReplies, isLoading } = useAI();

  const handleGenerateReplies = async () => {
    if (!replyTo) return;
    
    setShowSmartReplies(true);
    const replies = await generateSmartReplies(replyTo.body);
    setSmartReplies(replies);
  };

  const handleUseReply = (reply: SmartReply) => {
    setBody(reply.text);
    setShowSmartReplies(false);
  };

  const handleSend = () => {
    if (!to || !subject || !body) return;
    
    onSend?.({
      to,
      subject,
      body
    });
    
    // Reset form
    setTo('');
    setSubject('');
    setBody('');
    onClose?.();
  };

  return (
    <div className="card max-w-4xl mx-auto animate-slide-up">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-text-primary">
          {replyTo ? 'Reply' : 'Compose Email'}
        </h3>
        <button 
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {replyTo && (
        <div className="mb-4 p-4 bg-gray-50 rounded-md">
          <div className="text-sm text-text-secondary mb-2">Replying to:</div>
          <div className="font-medium">{replyTo.sender}</div>
          <div className="text-sm text-text-secondary truncate">{replyTo.subject}</div>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">To</label>
          <input
            type="email"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="recipient@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">Subject</label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Email subject"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-text-primary">Message</label>
            {variant === 'assist' && replyTo && (
              <button
                onClick={handleGenerateReplies}
                disabled={isLoading}
                className="flex items-center space-x-2 px-3 py-1 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                <span className="text-sm">AI Assist</span>
                {isLoading && <Clock className="w-4 h-4 animate-spin" />}
              </button>
            )}
          </div>
          
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={10}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-vertical"
            placeholder="Type your message here..."
          />
        </div>

        {showSmartReplies && smartReplies.length > 0 && (
          <div className="p-4 bg-blue-50 rounded-md">
            <h4 className="font-medium text-text-primary mb-3">AI-Generated Replies</h4>
            <div className="space-y-2">
              {smartReplies.map((reply) => (
                <div key={reply.id} className="border border-blue-200 rounded-md p-3 hover:bg-blue-100 cursor-pointer transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-blue-600 uppercase">{reply.tone}</span>
                    <span className="text-xs text-text-secondary">{Math.round(reply.confidence * 100)}% confidence</span>
                  </div>
                  <p 
                    className="text-sm text-text-primary"
                    onClick={() => handleUseReply(reply)}
                  >
                    {reply.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="btn-secondary"
          >
            Cancel
          </button>
          <button
            onClick={handleSend}
            disabled={!to || !subject || !body}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>Send</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailComposer;