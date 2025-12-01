import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ToastProvider } from './components/Toast';
import { BottomNav } from './components/BottomNav';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
import { FarmerDashboard } from './pages/FarmerDashboard';
import { ScanPage } from './pages/ScanPage';
import { AlertsPage } from './pages/AlertsPage';
import { ProfilePage } from './pages/ProfilePage';
import { SensorSimulator } from './pages/SensorSimulator';
import { MorePage } from './pages/MorePage';
import { CommunityPage } from './pages/CommunityPage';
import { ScanHistoryPage } from './pages/ScanHistoryPage';
import { SchemesPage } from './pages/SchemesPage';
import { VoiceAssistant } from './components/VoiceAssistant';
import { VoiceButton } from './components/VoiceButton';
import { seedInitialAlerts } from './utils/seedData';
import type { VoiceCommand } from './utils/voiceCommands';
import type { LanguageCode } from './types/database';

type AuthScreen = 'login' | 'register';
type AppScreen = 'home' | 'scan' | 'alerts' | 'profile' | 'more' | 'sensors' | 'community' | 'history' | 'schemes';

function AppContent() {
  const { user, profile, loading, signOut } = useAuth();
  const [authScreen, setAuthScreen] = useState<AuthScreen>('login');
  const [activeScreen, setActiveScreen] = useState<AppScreen>('home');
  const [selectedScanId, setSelectedScanId] = useState<string | undefined>(undefined);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);
  const [voiceAction, setVoiceAction] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setLanguage(profile.language_preference);
      seedInitialAlerts();
    }
  }, [profile]);

  if (loading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-600 font-medium">Loading AgriSure...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    if (authScreen === 'register') {
      return (
        <RegisterPage
          onRegisterSuccess={() => setAuthScreen('login')}
          onNavigateToLogin={() => setAuthScreen('login')}
        />
      );
    }

    return (
      <LoginPage
        onLoginSuccess={() => {}}
        onNavigateToRegister={() => setAuthScreen('register')}
      />
    );
  }

  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return (
          <FarmerDashboard
            userId={user.id}
            language={language}
            onNavigateToScan={() => setActiveScreen('scan')}
            onNavigateToAlerts={() => setActiveScreen('alerts')}
            onNavigateToHistory={(scanId) => {
              setSelectedScanId(scanId);
              setActiveScreen('history');
            }}
          />
        );
      case 'scan':
        return <ScanPage userId={user.id} language={language} voiceAction={voiceAction} onActionComplete={() => setVoiceAction(null)} />;
      case 'alerts':
        return <AlertsPage userId={user.id} language={language} />;
      case 'profile':
        return (
          <ProfilePage
            profile={profile}
            onSignOut={signOut}
            onLanguageChange={setLanguage}
          />
        );
      case 'sensors':
        return <SensorSimulator userId={user.id} language={language} />;
      case 'community':
        return <CommunityPage userId={user.id} language={language} />;
      case 'history':
        return <ScanHistoryPage userId={user.id} language={language} initialScanId={selectedScanId} />;
      case 'schemes':
        return <SchemesPage language={language} />;
      case 'more':
        return (
          <MorePage
            language={language}
            onNavigateToSensors={() => setActiveScreen('sensors')}
            onNavigateToHistory={() => {
              setSelectedScanId(undefined);
              setActiveScreen('history');
            }}
            onNavigateToCommunity={() => setActiveScreen('community')}
            onNavigateToAlerts={() => setActiveScreen('alerts')}
          />
        );
      default:
        return null;
    }
  };

  const handleVoiceCommand = (command: VoiceCommand) => {
    if (command.action === 'navigate' && command.screen) {
      setActiveScreen(command.screen as AppScreen);
      setTimeout(() => setIsVoiceOpen(false), 1000);
    } else if (command.action === 'help') {
      // Help is handled by speaking in VoiceAssistant
    } else if (command.context === 'scan' && activeScreen === 'scan') {
      // Pass action to ScanPage
      setVoiceAction(command.action);
      setTimeout(() => setIsVoiceOpen(false), 1000);
    } else if (command.context && command.context !== activeScreen) {
      // If command requires different screen, navigate there first
      setActiveScreen(command.context as AppScreen);
      setTimeout(() => {
        setVoiceAction(command.action);
        setIsVoiceOpen(false);
      }, 500);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {renderScreen()}
      <BottomNav
        activeTab={activeScreen}
        onTabChange={(tab) => {
          if (tab !== 'history' && tab !== 'schemes') {
            setSelectedScanId(undefined);
          }
          setActiveScreen(tab as AppScreen);
        }}
        language={language}
      />
      <VoiceButton onClick={() => setIsVoiceOpen(true)} />
      <VoiceAssistant
        language={language}
        isOpen={isVoiceOpen}
        onClose={() => setIsVoiceOpen(false)}
        onCommand={handleVoiceCommand}
        currentScreen={activeScreen}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <AppContent />
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
