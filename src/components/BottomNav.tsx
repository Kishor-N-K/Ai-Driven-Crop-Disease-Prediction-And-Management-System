import { Home, ScanLine, User, FileText, Menu } from 'lucide-react';
import { useTranslation } from '../utils/translations';
import type { LanguageCode } from '../types/database';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  language: LanguageCode;
}

export function BottomNav({ activeTab, onTabChange, language }: BottomNavProps) {
  const { t } = useTranslation(language);

  const tabs = [
    { id: 'home', icon: Home, label: t('home') },
    { id: 'scan', icon: ScanLine, label: t('scan') },
    { id: 'schemes', icon: FileText, label: language === 'hi' ? 'योजनाएं' : 'Schemes' },
    { id: 'profile', icon: User, label: t('profile') },
    { id: 'more', icon: Menu, label: 'More' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t-3 border-neutral-200 shadow-high-contrast-lg safe-bottom z-40">
      <div className="flex items-center justify-around h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                isActive
                  ? 'text-primary-600'
                  : 'text-neutral-500 active:text-primary-500'
              }`}
            >
              <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-xs mt-1 font-${isActive ? 'bold' : 'medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
