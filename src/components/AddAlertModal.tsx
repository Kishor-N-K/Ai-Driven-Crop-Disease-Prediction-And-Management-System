import { useState } from 'react';
import { X, Plus, AlertTriangle } from 'lucide-react';
import { Button } from './Button';
import { Input } from './Input';
import { Card } from './Card';
import type { AlertType, AlertSeverity } from '../types/database';

interface AddAlertModalProps {
  onClose: () => void;
  onSave: (alert: {
    title: string;
    message: string;
    alert_type: AlertType;
    severity: AlertSeverity;
    expires_at?: string;
  }) => Promise<void>;
}

export function AddAlertModal({ onClose, onSave }: AddAlertModalProps) {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [alertType, setAlertType] = useState<AlertType>('system');
  const [severity, setSeverity] = useState<AlertSeverity>('info');
  const [expiresAt, setExpiresAt] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !message.trim()) {
      return;
    }

    setSaving(true);
    try {
      await onSave({
        title: title.trim(),
        message: message.trim(),
        alert_type: alertType,
        severity,
        expires_at: expiresAt || undefined,
      });
      onClose();
    } catch (error) {
      console.error('Error saving alert:', error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Plus className="text-primary-600" size={24} />
            <h2 className="text-xl font-bold text-neutral-900">Create Custom Alert</h2>
          </div>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-neutral-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-neutral-700 mb-2">
              Title
            </label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Water crops tomorrow"
              required
              maxLength={100}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral-700 mb-2">
              Message
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Add more details about your reminder..."
              required
              maxLength={500}
              rows={4}
              className="w-full px-4 py-3 border-3 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-neutral-900 font-medium shadow-high-contrast"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral-700 mb-2">
              Type
            </label>
            <select
              value={alertType}
              onChange={(e) => setAlertType(e.target.value as AlertType)}
              className="w-full px-4 py-3 border-3 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-neutral-900 font-medium shadow-high-contrast"
            >
              <option value="system">General Reminder</option>
              <option value="weather">Weather Related</option>
              <option value="pest">Pest Control</option>
              <option value="disease">Disease Prevention</option>
              <option value="community">Community</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral-700 mb-2">
              Priority
            </label>
            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value as AlertSeverity)}
              className="w-full px-4 py-3 border-3 border-neutral-200 rounded-lg focus:outline-none focus:border-primary-500 text-neutral-900 font-medium shadow-high-contrast"
            >
              <option value="info">Low - Information</option>
              <option value="warning">Medium - Warning</option>
              <option value="critical">High - Critical</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-neutral-700 mb-2">
              Expires On (Optional)
            </label>
            <Input
              type="datetime-local"
              value={expiresAt}
              onChange={(e) => setExpiresAt(e.target.value)}
              min={new Date().toISOString().slice(0, 16)}
            />
            <p className="text-xs text-neutral-500 mt-1">
              Alert will automatically disappear after this date
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              fullWidth
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              fullWidth
              loading={saving}
              disabled={!title.trim() || !message.trim()}
            >
              Create Alert
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
