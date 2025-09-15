import React, { useState } from 'react';
import { Plus, Trash2, Save, Tag, Folder } from 'lucide-react';

interface Rule {
  id: string;
  name: string;
  conditions: {
    field: 'sender' | 'subject' | 'body';
    operator: 'contains' | 'equals' | 'starts_with' | 'ends_with';
    value: string;
  }[];
  actions: {
    type: 'category' | 'label' | 'priority';
    value: string;
  }[];
}

interface RuleBuilderProps {
  variant?: 'category' | 'label';
  onSave?: (rule: Rule) => void;
}

const RuleBuilder: React.FC<RuleBuilderProps> = ({ variant = 'category', onSave }) => {
  const [rule, setRule] = useState<Rule>({
    id: '',
    name: '',
    conditions: [{ field: 'sender', operator: 'contains', value: '' }],
    actions: [{ type: variant, value: '' }]
  });

  const addCondition = () => {
    setRule(prev => ({
      ...prev,
      conditions: [...prev.conditions, { field: 'sender', operator: 'contains', value: '' }]
    }));
  };

  const removeCondition = (index: number) => {
    setRule(prev => ({
      ...prev,
      conditions: prev.conditions.filter((_, i) => i !== index)
    }));
  };

  const updateCondition = (index: number, field: keyof Rule['conditions'][0], value: string) => {
    setRule(prev => ({
      ...prev,
      conditions: prev.conditions.map((condition, i) => 
        i === index ? { ...condition, [field]: value } : condition
      )
    }));
  };

  const updateAction = (index: number, field: keyof Rule['actions'][0], value: string) => {
    setRule(prev => ({
      ...prev,
      actions: prev.actions.map((action, i) => 
        i === index ? { ...action, [field]: value } : action
      )
    }));
  };

  const handleSave = () => {
    if (!rule.name || rule.conditions.some(c => !c.value) || rule.actions.some(a => !a.value)) {
      return;
    }
    
    const ruleWithId = { ...rule, id: Date.now().toString() };
    onSave?.(ruleWithId);
    
    // Reset form
    setRule({
      id: '',
      name: '',
      conditions: [{ field: 'sender', operator: 'contains', value: '' }],
      actions: [{ type: variant, value: '' }]
    });
  };

  return (
    <div className="card max-w-2xl">
      <div className="flex items-center space-x-2 mb-6">
        {variant === 'category' ? (
          <Folder className="w-5 h-5 text-primary" />
        ) : (
          <Tag className="w-5 h-5 text-primary" />
        )}
        <h3 className="text-xl font-semibold text-text-primary">
          Create {variant === 'category' ? 'Category' : 'Label'} Rule
        </h3>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">Rule Name</label>
          <input
            type="text"
            value={rule.name}
            onChange={(e) => setRule(prev => ({ ...prev, name: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="Enter rule name"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <label className="block text-sm font-medium text-text-primary">Conditions</label>
            <button
              onClick={addCondition}
              className="flex items-center space-x-1 px-3 py-1 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors text-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Condition</span>
            </button>
          </div>

          <div className="space-y-3">
            {rule.conditions.map((condition, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-md">
                <select
                  value={condition.field}
                  onChange={(e) => updateCondition(index, 'field', e.target.value)}
                  className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="sender">Sender</option>
                  <option value="subject">Subject</option>
                  <option value="body">Body</option>
                </select>

                <select
                  value={condition.operator}
                  onChange={(e) => updateCondition(index, 'operator', e.target.value)}
                  className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="contains">contains</option>
                  <option value="equals">equals</option>
                  <option value="starts_with">starts with</option>
                  <option value="ends_with">ends with</option>
                </select>

                <input
                  type="text"
                  value={condition.value}
                  onChange={(e) => updateCondition(index, 'value', e.target.value)}
                  placeholder="Value"
                  className="flex-1 px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />

                {rule.conditions.length > 1 && (
                  <button
                    onClick={() => removeCondition(index)}
                    className="p-1 text-red-500 hover:bg-red-50 rounded"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">Action</label>
          <div className="flex items-center space-x-3">
            <span className="text-sm text-text-secondary">
              Assign {variant}:
            </span>
            <input
              type="text"
              value={rule.actions[0]?.value || ''}
              onChange={(e) => updateAction(0, 'value', e.target.value)}
              placeholder={variant === 'category' ? 'e.g., Work, Personal' : 'e.g., urgent, follow-up'}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200">
          <button
            onClick={handleSave}
            disabled={!rule.name || rule.conditions.some(c => !c.value) || rule.actions.some(a => !a.value)}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Rule</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RuleBuilder;