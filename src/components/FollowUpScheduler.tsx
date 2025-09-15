import React, { useState } from 'react';
import { Plus, Trash2, Save, Calendar, Mail, Clock } from 'lucide-react';
import { FollowUpSequence, FollowUpEmail } from '../types';

interface FollowUpSchedulerProps {
  variant?: 'modal' | 'inline';
  onSave?: (sequence: FollowUpSequence) => void;
  onClose?: () => void;
}

const FollowUpScheduler: React.FC<FollowUpSchedulerProps> = ({ 
  variant = 'inline', 
  onSave,
  onClose 
}) => {
  const [sequence, setSequence] = useState<Omit<FollowUpSequence, 'sequenceId' | 'userId'>>({
    name: '',
    triggerCondition: '',
    emails: [{ subject: '', body: '', delayDays: 1 }],
    interval: 24,
    isActive: true
  });

  const addEmail = () => {
    setSequence(prev => ({
      ...prev,
      emails: [...prev.emails, { subject: '', body: '', delayDays: 1 }]
    }));
  };

  const removeEmail = (index: number) => {
    setSequence(prev => ({
      ...prev,
      emails: prev.emails.filter((_, i) => i !== index)
    }));
  };

  const updateEmail = (index: number, field: keyof FollowUpEmail, value: string | number) => {
    setSequence(prev => ({
      ...prev,
      emails: prev.emails.map((email, i) => 
        i === index ? { ...email, [field]: value } : email
      )
    }));
  };

  const handleSave = () => {
    if (!sequence.name || !sequence.triggerCondition || sequence.emails.some(e => !e.subject || !e.body)) {
      return;
    }
    
    const sequenceWithIds: FollowUpSequence = {
      ...sequence,
      sequenceId: Date.now().toString(),
      userId: 'user-1'
    };
    
    onSave?.(sequenceWithIds);
    
    // Reset form
    setSequence({
      name: '',
      triggerCondition: '',
      emails: [{ subject: '', body: '', delayDays: 1 }],
      interval: 24,
      isActive: true
    });
    
    onClose?.();
  };

  const containerClass = variant === 'modal' 
    ? 'card max-w-4xl mx-auto' 
    : 'card';

  return (
    <div className={containerClass}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="text-xl font-semibold text-text-primary">Create Follow-up Sequence</h3>
        </div>
        {variant === 'modal' && onClose && (
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
          >
            <Clock className="w-5 h-5" />
          </button>
        )}
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Sequence Name</label>
            <input
              type="text"
              value={sequence.name}
              onChange={(e) => setSequence(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., Client Onboarding"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">Trigger Condition</label>
            <input
              type="text"
              value={sequence.triggerCondition}
              onChange={(e) => setSequence(prev => ({ ...prev, triggerCondition: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., New client signup"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm font-medium text-text-primary">Follow-up Emails</label>
            <button
              onClick={addEmail}
              className="flex items-center space-x-1 px-3 py-1 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors text-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Email</span>
            </button>
          </div>

          <div className="space-y-4">
            {sequence.emails.map((email, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-primary" />
                    <span className="font-medium text-text-primary">Email #{index + 1}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-text-secondary" />
                      <input
                        type="number"
                        min="0"
                        value={email.delayDays}
                        onChange={(e) => updateEmail(index, 'delayDays', parseInt(e.target.value))}
                        className="w-16 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <span className="text-sm text-text-secondary">days after trigger</span>
                    </div>
                    {sequence.emails.length > 1 && (
                      <button
                        onClick={() => removeEmail(index)}
                        className="p-1 text-red-500 hover:bg-red-50 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">Subject</label>
                    <input
                      type="text"
                      value={email.subject}
                      onChange={(e) => updateEmail(index, 'subject', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                      placeholder="Email subject"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-1">Message</label>
                    <textarea
                      value={email.body}
                      onChange={(e) => updateEmail(index, 'body', e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-vertical"
                      placeholder="Email content"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          {variant === 'modal' && (
            <button
              onClick={onClose}
              className="btn-secondary"
            >
              Cancel
            </button>
          )}
          <button
            onClick={handleSave}
            disabled={!sequence.name || !sequence.triggerCondition || sequence.emails.some(e => !e.subject || !e.body)}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Sequence</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FollowUpScheduler;