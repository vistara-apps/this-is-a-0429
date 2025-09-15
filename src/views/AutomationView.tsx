import React, { useState } from 'react';
import { Zap, Plus, Play, Pause, Settings, BarChart3 } from 'lucide-react';
import RuleBuilder from '../components/RuleBuilder';
import FollowUpScheduler from '../components/FollowUpScheduler';
import { FollowUpSequence } from '../types';

interface AutomationViewProps {
  followUpSequences: FollowUpSequence[];
  onCreateSequence: (sequence: FollowUpSequence) => void;
}

const AutomationView: React.FC<AutomationViewProps> = ({
  followUpSequences,
  onCreateSequence
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'rules' | 'followups'>('overview');
  const [showRuleBuilder, setShowRuleBuilder] = useState(false);
  const [showFollowUpScheduler, setShowFollowUpScheduler] = useState(false);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'rules', label: 'Rules', icon: Settings },
    { id: 'followups', label: 'Follow-ups', icon: Zap }
  ];

  const automationStats = [
    { label: 'Emails Processed', value: '1,247', change: '+12%' },
    { label: 'Time Saved', value: '8.5 hrs', change: '+23%' },
    { label: 'Active Rules', value: '12', change: '+2' },
    { label: 'Follow-ups Sent', value: '89', change: '+18%' }
  ];

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Zap className="w-6 h-6 text-accent" />
          <h1 className="text-2xl font-bold text-text-primary">Email Automation</h1>
        </div>

        {activeTab === 'rules' && (
          <button
            onClick={() => setShowRuleBuilder(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Rule</span>
          </button>
        )}

        {activeTab === 'followups' && (
          <button
            onClick={() => setShowFollowUpScheduler(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Create Sequence</span>
          </button>
        )}
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`
                flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors
                ${activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
                }
              `}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {automationStats.map((stat, index) => (
              <div key={index} className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text-secondary text-sm">{stat.label}</p>
                    <p className="text-2xl font-bold text-text-primary">{stat.value}</p>
                  </div>
                  <div className="text-accent text-sm font-medium">{stat.change}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Automation Activity</h3>
            <div className="space-y-3">
              {[
                { action: 'Categorized email from Sarah Johnson as "Work"', time: '2 minutes ago' },
                { action: 'Sent follow-up email for Client Onboarding sequence', time: '15 minutes ago' },
                { action: 'Applied "urgent" label to email from Mike Chen', time: '1 hour ago' },
                { action: 'Prioritized email with "deadline" keyword', time: '2 hours ago' }
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                  <span className="text-text-primary">{activity.action}</span>
                  <span className="text-text-secondary text-sm">{activity.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'rules' && (
        <div className="space-y-6">
          {showRuleBuilder ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text-primary">Create New Rule</h3>
                <button
                  onClick={() => setShowRuleBuilder(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
              <RuleBuilder
                variant="category"
                onSave={(rule) => {
                  console.log('Rule saved:', rule);
                  setShowRuleBuilder(false);
                }}
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { name: 'Work Emails', type: 'Category', condition: 'Sender contains @company.com', active: true },
                  { name: 'Newsletter Filter', type: 'Category', condition: 'Subject contains "newsletter"', active: true },
                  { name: 'Urgent Priority', type: 'Priority', condition: 'Subject contains "urgent"', active: true },
                  { name: 'Client Emails', type: 'Label', condition: 'Body contains "client"', active: false }
                ].map((rule, index) => (
                  <div key={index} className="card">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-text-primary">{rule.name}</h4>
                      <button className={`p-1 rounded ${rule.active ? 'text-green-500' : 'text-gray-400'}`}>
                        {rule.active ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">{rule.type}</span>
                        <span className={`text-xs px-2 py-1 rounded ${rule.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                          {rule.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <p className="text-text-secondary text-sm">{rule.condition}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'followups' && (
        <div className="space-y-6">
          {showFollowUpScheduler ? (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-text-primary">Create Follow-up Sequence</h3>
                <button
                  onClick={() => setShowFollowUpScheduler(false)}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
              <FollowUpScheduler
                variant="inline"
                onSave={(sequence) => {
                  onCreateSequence(sequence);
                  setShowFollowUpScheduler(false);
                }}
                onClose={() => setShowFollowUpScheduler(false)}
              />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {followUpSequences.map((sequence) => (
                  <div key={sequence.sequenceId} className="card">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-text-primary">{sequence.name}</h4>
                      <button className={`p-1 rounded ${sequence.isActive ? 'text-green-500' : 'text-gray-400'}`}>
                        {sequence.isActive ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                      </button>
                    </div>
                    <div className="space-y-2">
                      <p className="text-text-secondary text-sm">{sequence.triggerCondition}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {sequence.emails.length} emails
                        </span>
                        <span className={`text-xs px-2 py-1 rounded ${sequence.isActive ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>
                          {sequence.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AutomationView;