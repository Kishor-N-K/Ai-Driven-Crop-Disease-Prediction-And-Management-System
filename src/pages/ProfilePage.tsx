import { useState } from 'react';
import { User, Mail, Phone, MapPin, Home as HomeIcon, LogOut, Globe, Mic } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { useTranslation } from '../utils/translations';
import type { Profile, LanguageCode } from '../types/database';
import { supabase } from '../lib/supabase';

interface ProfilePageProps {
  profile: Profile;
  onSignOut: () => void;
  onLanguageChange: (lang: LanguageCode) => void;
}

export function ProfilePage({ profile, onSignOut, onLanguageChange }: ProfilePageProps) {
  const { t, lang } = useTranslation(profile.language_preference);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);

  const languages: { code: LanguageCode; name: string; native: string }[] = [
    { code: 'en', name: 'English', native: 'English' },
    { code: 'hi', name: 'Hindi', native: 'हिंदी' },
    { code: 'te', name: 'Telugu', native: 'తెలుగు' },
    { code: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ' },
  ];

  const handleLanguageChange = async (newLang: LanguageCode) => {
    await supabase
      .from('profiles')
      .update({ language_preference: newLang })
      .eq('id', profile.id);
    onLanguageChange(newLang);
    setShowLanguageMenu(false);
  };

  return (
    <div className="pb-20 px-4 pt-4">
      <h1 className="text-2xl font-bold text-neutral-900 high-contrast-text mb-6">
        {t('profile')}
      </h1>

      <Card className="mb-4">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
            <User className="text-primary-600" size={40} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-neutral-900">{profile.full_name}</h2>
            <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-semibold rounded-full mt-1">
              {profile.role.toUpperCase()}
            </span>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-3 text-neutral-700">
            <Mail className="text-neutral-400" size={20} />
            <span>{profile.email}</span>
          </div>

          {profile.phone && (
            <div className="flex items-center gap-3 text-neutral-700">
              <Phone className="text-neutral-400" size={20} />
              <span>{profile.phone}</span>
            </div>
          )}

          {profile.farm_name && (
            <div className="flex items-center gap-3 text-neutral-700">
              <HomeIcon className="text-neutral-400" size={20} />
              <div>
                <p className="font-semibold">{profile.farm_name}</p>
                {profile.farm_size && (
                  <p className="text-sm text-neutral-600">{profile.farm_size} acres</p>
                )}
              </div>
            </div>
          )}

          {profile.location && (
            <div className="flex items-center gap-3 text-neutral-700">
              <MapPin className="text-neutral-400" size={20} />
              <span>{profile.location}</span>
            </div>
          )}
        </div>
      </Card>

      <Card className="mb-4">
        <button
          onClick={() => setShowLanguageMenu(!showLanguageMenu)}
          className="w-full flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <Globe className="text-neutral-400" size={20} />
            <div className="text-left">
              <p className="font-semibold text-neutral-900">Language</p>
              <p className="text-sm text-neutral-600">
                {languages.find((l) => l.code === lang)?.native}
              </p>
            </div>
          </div>
          <span className="text-neutral-400">▼</span>
        </button>

        {showLanguageMenu && (
          <div className="mt-4 space-y-2">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  lang === language.code
                    ? 'bg-primary-100 text-primary-700 font-bold'
                    : 'bg-neutral-50 text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                <span className="font-semibold">{language.native}</span>
                <span className="text-sm text-neutral-600 ml-2">({language.name})</span>
              </button>
            ))}
          </div>
        )}
      </Card>

      <Card className="mb-4">
        <div className="flex items-start gap-3">
          <Mic className="text-neutral-400 flex-shrink-0" size={20} />
          <div>
            <p className="font-semibold text-neutral-900 mb-1">
              {lang === 'hi' ? 'वॉइस असिस्टेंट' : 'Voice Assistant'}
            </p>
            <p className="text-sm text-neutral-600 mb-3">
              {lang === 'hi'
                ? 'हैंड्स-फ्री नेविगेशन के लिए वॉइस कमांड का उपयोग करें। नीचे दाईं ओर माइक्रोफ़ोन बटन टैप करें।'
                : 'Use voice commands for hands-free navigation. Tap the microphone button on the bottom right.'}
            </p>
            <div className="bg-neutral-50 rounded-lg p-3">
              <p className="text-xs font-semibold text-neutral-700 mb-2">
                {lang === 'hi' ? 'उदाहरण कमांड:' : 'Example Commands:'}
              </p>
              <ul className="text-xs text-neutral-600 space-y-1">
                <li>• {lang === 'hi' ? '"होम पर जाओ"' : '"Go home"'}</li>
                <li>• {lang === 'hi' ? '"स्कैन करो"' : '"Scan"'}</li>
                <li>• {lang === 'hi' ? '"योजना दिखाओ"' : '"Show schemes"'}</li>
                <li>• {lang === 'hi' ? '"मौसम बताओ"' : '"Read weather"'}</li>
                <li>• {lang === 'hi' ? '"प्रोफाइल खोलो"' : '"Open profile"'}</li>
              </ul>
              <p className="text-xs text-neutral-500 mt-3 italic">
                {lang === 'hi'
                  ? '* आपकी चयनित भाषा में वॉइस कमांड काम करते हैं'
                  : '* Voice commands work in your selected language'}
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Button
        variant="danger"
        fullWidth
        onClick={onSignOut}
        className="mt-6"
      >
        <LogOut size={20} />
        {t('logout')}
      </Button>

      <div className="mt-8 text-center text-sm text-neutral-500">
        <p>AgriSure v1.0.0</p>
        <p className="mt-1">© 2024 All Rights Reserved</p>
      </div>
    </div>
  );
}
