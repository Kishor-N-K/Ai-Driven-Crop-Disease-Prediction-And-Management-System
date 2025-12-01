import { Gauge, History, Users, FileText, Settings, Bell } from 'lucide-react';
import { Card } from '../components/Card';
import { useTranslation } from '../utils/translations';
import type { LanguageCode } from '../types/database';

interface MorePageProps {
  language: LanguageCode;
  onNavigateToSensors: () => void;
  onNavigateToHistory: () => void;
  onNavigateToCommunity: () => void;
  onNavigateToAlerts: () => void;
}

export function MorePage({
  language,
  onNavigateToSensors,
  onNavigateToHistory,
  onNavigateToCommunity,
  onNavigateToAlerts,
}: MorePageProps) {
  const { t } = useTranslation(language);

  const menuItems = [
    {
      icon: Bell,
      title: t('alerts'),
      description: 'Manage alerts and create custom reminders',
      onClick: onNavigateToAlerts,
      color: 'text-warning',
    },
    {
      icon: Gauge,
      title: t('sensors') + ' Simulator',
      description: 'Monitor and control IoT sensors',
      onClick: onNavigateToSensors,
      color: 'text-primary-600',
    },
    {
      icon: History,
      title: t('scan_history'),
      description: 'View all previous disease scans',
      onClick: onNavigateToHistory,
      color: 'text-secondary-600',
    },
    {
      icon: Users,
      title: t('community'),
      description: 'Share knowledge with other farmers',
      onClick: onNavigateToCommunity,
      color: 'text-success',
    },
    {
      icon: FileText,
      title: t('reports'),
      description: 'Generate farm health reports',
      onClick: () => {},
      color: 'text-info',
      disabled: true,
    },
    {
      icon: Settings,
      title: 'Settings',
      description: 'App preferences and notifications',
      onClick: () => {},
      color: 'text-neutral-600',
      disabled: true,
    },
  ];

  return (
    <div className="pb-20 px-4 pt-4">
      <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text mb-6">
        More Options
      </h1>

      <div className="space-y-3">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <Card
              key={index}
              onClick={item.disabled ? undefined : item.onClick}
              className={`relative ${item.disabled ? 'opacity-50' : ''}`}
            >
              <div className="flex items-center gap-4">
                <div className={`${item.color}`}>
                  <Icon size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-neutral-900">{item.title}</h3>
                  <p className="text-sm text-neutral-600 mt-1">{item.description}</p>
                </div>
                <span className="text-neutral-400">›</span>
              </div>
              {item.disabled && (
                <span className="absolute top-2 right-2 bg-secondary-500 text-white text-xs px-2 py-1 rounded">
                  {t('coming_soon')}
                </span>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
