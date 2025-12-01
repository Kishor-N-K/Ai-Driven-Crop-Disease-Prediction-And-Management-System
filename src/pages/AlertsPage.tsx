import { useEffect, useState } from 'react';
import { AlertTriangle, Bell, CloudRain, Bug, Leaf, Info, Plus, Trash2 } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { AddAlertModal } from '../components/AddAlertModal';
import { useTranslation } from '../utils/translations';
import { supabase } from '../lib/supabase';
import type { LanguageCode, Alert } from '../types/database';

interface AlertsPageProps {
  userId: string;
  language: LanguageCode;
}

export function AlertsPage({ userId, language }: AlertsPageProps) {
  const { t } = useTranslation(language);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    loadAlerts();
  }, []);

  const loadAlerts = async () => {
    const { data } = await supabase
      .from('alerts')
      .select('*')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (data) {
      setAlerts(data);
      data.forEach(async (alert) => {
        await supabase
          .from('user_alerts')
          .upsert(
            { user_id: userId, alert_id: alert.id, is_read: false },
            { onConflict: 'user_id,alert_id' }
          );
      });
    }
    setLoading(false);
  };

  const markAsRead = async (alertId: string) => {
    await supabase
      .from('user_alerts')
      .update({ is_read: true, read_at: new Date().toISOString() })
      .eq('user_id', userId)
      .eq('alert_id', alertId);
  };

  const handleAddAlert = async (alertData: {
    title: string;
    message: string;
    alert_type: string;
    severity: string;
    expires_at?: string;
  }) => {
    const { error } = await supabase.from('alerts').insert({
      ...alertData,
      user_id: userId,
      is_custom: true,
      is_active: true,
    });

    if (!error) {
      loadAlerts();
    }
  };

  const handleDeleteAlert = async (alertId: string) => {
    const { error } = await supabase
      .from('alerts')
      .delete()
      .eq('id', alertId)
      .eq('user_id', userId);

    if (!error) {
      setAlerts(alerts.filter((a) => a.id !== alertId));
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'weather':
        return <CloudRain className="text-info" size={24} />;
      case 'pest':
        return <Bug className="text-danger" size={24} />;
      case 'disease':
        return <Leaf className="text-warning" size={24} />;
      default:
        return <Bell className="text-neutral-600" size={24} />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'border-l-danger bg-danger-light';
      case 'warning':
        return 'border-l-warning bg-warning-light';
      default:
        return 'border-l-info bg-info-light';
    }
  };

  if (loading) {
    return (
      <div className="pb-20 px-4 pt-4">
        <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text mb-6">
          {t('alerts')}
        </h1>
        <Card>
          <p className="text-center text-neutral-500 py-8">Loading alerts...</p>
        </Card>
      </div>
    );
  }

  return (
    <div className="pb-20 px-4 pt-4">
      <div className="flex items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text">
          {t('alerts')}
        </h1>
        <Button
          size="sm"
          variant="primary"
          onClick={() => setShowAddModal(true)}
          className="shrink-0"
        >
          <Plus size={18} />
          <span>Add</span>
        </Button>
      </div>

      {alerts.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <Bell className="mx-auto text-neutral-300 mb-4" size={64} />
            <p className="text-neutral-500 font-medium">{t('no_alerts')}</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {alerts.map((alert) => (
            <Card
              key={alert.id}
              className={`border-l-4 ${getSeverityColor(alert.severity)}`}
              onClick={() => markAsRead(alert.id)}
            >
              <div className="flex items-start gap-3">
                {getAlertIcon(alert.alert_type)}
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-neutral-900 mb-1">{alert.title}</h3>
                    {alert.is_custom && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteAlert(alert.id);
                        }}
                        className="text-neutral-400 hover:text-danger transition-colors"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                  <p className="text-sm text-neutral-700 mb-2">{alert.message}</p>
                  {alert.region && (
                    <div className="flex items-center gap-1 text-xs text-neutral-600">
                      <Info size={12} />
                      <span>Region: {alert.region}</span>
                    </div>
                  )}
                  {alert.is_custom && (
                    <div className="flex items-center gap-1 text-xs text-primary-600 font-semibold">
                      <Bell size={12} />
                      <span>Custom Alert</span>
                    </div>
                  )}
                  <p className="text-xs text-neutral-500 mt-2">
                    {new Date(alert.created_at).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
                <span
                  className={`text-xs font-bold px-2 py-1 rounded ${
                    alert.severity === 'critical'
                      ? 'bg-danger text-white'
                      : alert.severity === 'warning'
                      ? 'bg-warning text-white'
                      : 'bg-info text-white'
                  }`}
                >
                  {alert.severity.toUpperCase()}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {showAddModal && (
        <AddAlertModal
          onClose={() => setShowAddModal(false)}
          onSave={handleAddAlert}
        />
      )}
    </div>
  );
}
