import React, { useState } from 'react';
import { Search, Filter, RefreshCw, Plus } from 'lucide-react';
import EmailCard from '../components/EmailCard';
import EmailComposer from '../components/EmailComposer';
import { Email } from '../types';

interface InboxViewProps {
  emails: Email[];
  onEmailClick: (email: Email) => void;
  onToggleEmailStar: (emailId: string) => void;
  onToggleEmailRead: (emailId: string) => void;
  onSendEmail: (email: { to: string; subject: string; body: string }) => void;
}

const InboxView: React.FC<InboxViewProps> = ({
  emails,
  onEmailClick,
  onToggleEmailStar,
  onToggleEmailRead,
  onSendEmail
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBy, setFilterBy] = useState('all');
  const [showComposer, setShowComposer] = useState(false);

  const filteredEmails = emails.filter(email => {
    const matchesSearch = email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         email.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         email.body.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterBy === 'all' || 
                         (filterBy === 'unread' && !email.isRead) ||
                         (filterBy === 'starred' && email.isStarred) ||
                         (filterBy === 'priority' && email.isPrioritized);

    return matchesSearch && matchesFilter;
  });

  const priorityEmails = filteredEmails.filter(email => email.isPrioritized);
  const regularEmails = filteredEmails.filter(email => !email.isPrioritized);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {showComposer ? (
        <EmailComposer
          variant="assist"
          onClose={() => setShowComposer(false)}
          onSend={(email) => {
            onSendEmail(email);
            setShowComposer(false);
          }}
        />
      ) : (
        <>
          {/* Header Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="flex items-center space-x-4 w-full sm:w-auto">
              <div className="relative flex-1 sm:flex-none sm:w-64">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search emails..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <select
                value={filterBy}
                onChange={(e) => setFilterBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="all">All</option>
                <option value="unread">Unread</option>
                <option value="starred">Starred</option>
                <option value="priority">Priority</option>
              </select>
            </div>

            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-gray-100 rounded-md transition-colors">
                <RefreshCw className="w-4 h-4" />
                <span className="hidden sm:inline">Refresh</span>
              </button>
              
              <button
                onClick={() => setShowComposer(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Compose</span>
              </button>
            </div>
          </div>

          {/* Email List */}
          <div className="space-y-4">
            {/* Priority Emails Section */}
            {priorityEmails.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center space-x-2">
                  <span className="w-3 h-3 bg-accent rounded-full"></span>
                  <span>Priority Emails ({priorityEmails.length})</span>
                </h3>
                <div className="space-y-3">
                  {priorityEmails.map((email) => (
                    <EmailCard
                      key={email.emailId}
                      email={email}
                      variant="prioritized"
                      onClick={() => onEmailClick(email)}
                      onToggleStar={() => onToggleEmailStar(email.emailId)}
                      onToggleRead={() => onToggleEmailRead(email.emailId)}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Regular Emails Section */}
            {regularEmails.length > 0 && (
              <div>
                {priorityEmails.length > 0 && (
                  <h3 className="text-lg font-semibold text-text-primary mb-4 mt-8">
                    Other Emails ({regularEmails.length})
                  </h3>
                )}
                <div className="space-y-3">
                  {regularEmails.map((email) => (
                    <EmailCard
                      key={email.emailId}
                      email={email}
                      onClick={() => onEmailClick(email)}
                      onToggleStar={() => onToggleEmailStar(email.emailId)}
                      onToggleRead={() => onToggleEmailRead(email.emailId)}
                    />
                  ))}
                </div>
              </div>
            )}

            {filteredEmails.length === 0 && (
              <div className="text-center py-12">
                <div className="text-text-secondary text-lg">No emails found</div>
                <p className="text-text-secondary mt-2">
                  {searchQuery ? 'Try adjusting your search terms' : 'Your inbox is empty'}
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default InboxView;