import type { LanguageCode } from '../types/database';

export const translations: Record<LanguageCode, Record<string, string>> = {
  en: {
    app_name: 'AgriSure',
    tagline: 'AI-Driven Crop Disease Detection',

    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    email: 'Email',
    password: 'Password',
    forgot_password: 'Forgot Password?',
    full_name: 'Full Name',
    phone: 'Phone Number',
    farm_name: 'Farm Name',
    farm_size: 'Farm Size (acres)',
    location: 'Location',

    scan_crop: 'Scan Crop',
    take_photo: 'Take Photo',
    upload_from_gallery: 'Upload from Gallery',
    scanning: 'Scanning...',
    analyzing: 'Analyzing image...',

    home: 'Home',
    scan: 'Scan',
    alerts: 'Alerts',
    profile: 'Profile',
    sensors: 'Sensors',
    community: 'Community',
    reports: 'Reports',

    disease_detected: 'Disease Detected',
    confidence: 'Confidence',
    severity: 'Severity',
    recommended_treatments: 'Recommended Treatments',
    scan_history: 'Scan History',

    temperature: 'Temperature',
    soil_moisture: 'Soil Moisture',
    ph_level: 'pH Level',

    low: 'Low',
    medium: 'Medium',
    high: 'High',

    weather: 'Weather',
    recent_scans: 'Recent Scans',
    sensor_status: 'Sensor Status',
    active_alerts: 'Active Alerts',

    report_disease: 'Report Disease',
    disease_type: 'Disease Type',
    crop_type: 'Crop Type',
    description: 'Description',
    submit_report: 'Submit Report',

    no_alerts: 'No active alerts',
    no_scans: 'No scans yet',

    coming_soon: 'Coming Soon',
    mobile_otp_login: 'Mobile OTP Login',
    biometric_login: 'Biometric Login',
  },
  hi: {
    app_name: 'एग्रीश्योर',
    tagline: 'एआई-संचालित फसल रोग पहचान',

    login: 'लॉगिन',
    register: 'पंजीकरण',
    logout: 'लॉगआउट',
    email: 'ईमेल',
    password: 'पासवर्ड',
    forgot_password: 'पासवर्ड भूल गए?',
    full_name: 'पूरा नाम',
    phone: 'फ़ोन नंबर',
    farm_name: 'खेत का नाम',
    farm_size: 'खेत का आकार (एकड़)',
    location: 'स्थान',

    scan_crop: 'फसल स्कैन करें',
    take_photo: 'फोटो लें',
    upload_from_gallery: 'गैलरी से अपलोड करें',
    scanning: 'स्कैन हो रहा है...',
    analyzing: 'छवि का विश्लेषण...',

    home: 'होम',
    scan: 'स्कैन',
    alerts: 'अलर्ट',
    profile: 'प्रोफाइल',
    sensors: 'सेंसर',
    community: 'समुदाय',
    reports: 'रिपोर्ट',

    disease_detected: 'रोग का पता चला',
    confidence: 'विश्वास',
    severity: 'गंभीरता',
    recommended_treatments: 'अनुशंसित उपचार',
    scan_history: 'स्कैन इतिहास',

    temperature: 'तापमान',
    soil_moisture: 'मिट्टी की नमी',
    ph_level: 'पीएच स्तर',

    low: 'कम',
    medium: 'मध्यम',
    high: 'उच्च',

    weather: 'मौसम',
    recent_scans: 'हाल के स्कैन',
    sensor_status: 'सेंसर स्थिति',
    active_alerts: 'सक्रिय अलर्ट',

    report_disease: 'रोग रिपोर्ट करें',
    disease_type: 'रोग का प्रकार',
    crop_type: 'फसल का प्रकार',
    description: 'विवरण',
    submit_report: 'रिपोर्ट जमा करें',

    no_alerts: 'कोई सक्रिय अलर्ट नहीं',
    no_scans: 'अभी तक कोई स्कैन नहीं',

    coming_soon: 'जल्द आ रहा है',
    mobile_otp_login: 'मोबाइल OTP लॉगिन',
    biometric_login: 'बायोमेट्रिक लॉगिन',
  },
  te: {
    app_name: 'అగ్రిష్యూర్',
    tagline: 'AI-ఆధారిత పంట వ్యాధి గుర్తింపు',

    login: 'లాగిన్',
    register: 'రిజిస్టర్',
    logout: 'లాగ్అవుట్',
    email: 'ఇమెయిల్',
    password: 'పాస్వర్డ్',
    forgot_password: 'పాస్వర్డ్ మరచిపోయారా?',
    full_name: 'పూర్తి పేరు',
    phone: 'ఫోన్ నంబర్',
    farm_name: 'వ్యవసాయ పేరు',
    farm_size: 'వ్యవసాయ పరిమాణం (ఎకరాలు)',
    location: 'స్థానం',

    scan_crop: 'పంట స్కాన్ చేయండి',
    take_photo: 'ఫోటో తీయండి',
    upload_from_gallery: 'గ్యాలరీ నుండి అప్లోడ్ చేయండి',
    scanning: 'స్కాన్ చేస్తోంది...',
    analyzing: 'చిత్రాన్ని విశ్లేషిస్తోంది...',

    home: 'హోమ్',
    scan: 'స్కాన్',
    alerts: 'హెచ్చరికలు',
    profile: 'ప్రొఫైల్',
    sensors: 'సెన్సార్లు',
    community: 'సంఘం',
    reports: 'నివేదికలు',

    disease_detected: 'వ్యాధి గుర్తించబడింది',
    confidence: 'విశ్వాసం',
    severity: 'తీవ్రత',
    recommended_treatments: 'సిఫార్సు చికిత్సలు',
    scan_history: 'స్కాన్ చరిత్ర',

    temperature: 'ఉష్ణోగ్రత',
    soil_moisture: 'నేల తేమ',
    ph_level: 'pH స్థాయి',

    low: 'తక్కువ',
    medium: 'మధ్యస్థం',
    high: 'అధిక',

    weather: 'వాతావరణం',
    recent_scans: 'ఇటీవలి స్కాన్లు',
    sensor_status: 'సెన్సార్ స్థితి',
    active_alerts: 'చురుకు హెచ్చరికలు',

    report_disease: 'వ్యాధిని నివేదించండి',
    disease_type: 'వ్యాధి రకం',
    crop_type: 'పంట రకం',
    description: 'వివరణ',
    submit_report: 'నివేదికను సమర్పించండి',

    no_alerts: 'చురుకు హెచ్చరికలు లేవు',
    no_scans: 'ఇంకా స్కాన్లు లేవు',

    coming_soon: 'త్వరలో వస్తోంది',
    mobile_otp_login: 'మొబైల్ OTP లాగిన్',
    biometric_login: 'బయోమెట్రిక్ లాగిన్',
  },
  kn: {
    app_name: 'ಅಗ್ರಿಶ್ಯೂರ್',
    tagline: 'AI-ಚಾಲಿತ ಬೆಳೆ ರೋಗ ಗುರುತಿಸುವಿಕೆ',

    login: 'ಲಾಗಿನ್',
    register: 'ನೋಂದಣಿ',
    logout: 'ಲಾಗ್ಔಟ್',
    email: 'ಇಮೇಲ್',
    password: 'ಪಾಸ್ವರ್ಡ್',
    forgot_password: 'ಪಾಸ್ವರ್ಡ್ ಮರೆತಿರಾ?',
    full_name: 'ಪೂರ್ಣ ಹೆಸರು',
    phone: 'ಫೋನ್ ಸಂಖ್ಯೆ',
    farm_name: 'ಜಮೀನಿನ ಹೆಸರು',
    farm_size: 'ಜಮೀನಿನ ಗಾತ್ರ (ಎಕರೆಗಳು)',
    location: 'ಸ್ಥಳ',

    scan_crop: 'ಬೆಳೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ',
    take_photo: 'ಫೋಟೋ ತೆಗೆಯಿರಿ',
    upload_from_gallery: 'ಗ್ಯಾಲರಿಯಿಂದ ಅಪ್ಲೋಡ್ ಮಾಡಿ',
    scanning: 'ಸ್ಕ್ಯಾನ್ ಮಾಡುತ್ತಿದೆ...',
    analyzing: 'ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತಿದೆ...',

    home: 'ಹೋಮ್',
    scan: 'ಸ್ಕ್ಯಾನ್',
    alerts: 'ಎಚ್ಚರಿಕೆಗಳು',
    profile: 'ಪ್ರೊಫೈಲ್',
    sensors: 'ಸಂವೇದಕಗಳು',
    community: 'ಸಮುದಾಯ',
    reports: 'ವರದಿಗಳು',

    disease_detected: 'ರೋಗ ಪತ್ತೆಯಾಗಿದೆ',
    confidence: 'ವಿಶ್ವಾಸ',
    severity: 'ತೀವ್ರತೆ',
    recommended_treatments: 'ಶಿಫಾರಸು ಚಿಕಿತ್ಸೆಗಳು',
    scan_history: 'ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ',

    temperature: 'ತಾಪಮಾನ',
    soil_moisture: 'ಮಣ್ಣಿನ ತೇವಾಂಶ',
    ph_level: 'pH ಮಟ್ಟ',

    low: 'ಕಡಿಮೆ',
    medium: 'ಮಧ್ಯಮ',
    high: 'ಹೆಚ್ಚು',

    weather: 'ಹವಾಮಾನ',
    recent_scans: 'ಇತ್ತೀಚಿನ ಸ್ಕ್ಯಾನ್ಗಳು',
    sensor_status: 'ಸಂವೇದಕ ಸ್ಥಿತಿ',
    active_alerts: 'ಸಕ್ರಿಯ ಎಚ್ಚರಿಕೆಗಳು',

    report_disease: 'ರೋಗವನ್ನು ವರದಿ ಮಾಡಿ',
    disease_type: 'ರೋಗದ ಪ್ರಕಾರ',
    crop_type: 'ಬೆಳೆಯ ಪ್ರಕಾರ',
    description: 'ವಿವರಣೆ',
    submit_report: 'ವರದಿಯನ್ನು ಸಲ್ಲಿಸಿ',

    no_alerts: 'ಸಕ್ರಿಯ ಎಚ್ಚರಿಕೆಗಳಿಲ್ಲ',
    no_scans: 'ಇನ್ನೂ ಸ್ಕ್ಯಾನ್ಗಳಿಲ್ಲ',

    coming_soon: 'ಶೀಘ್ರದಲ್ಲೇ ಬರಲಿದೆ',
    mobile_otp_login: 'ಮೊಬೈಲ್ OTP ಲಾಗಿನ್',
    biometric_login: 'ಬಯೋಮೆಟ್ರಿಕ್ ಲಾಗಿನ್',
  },
};

export function useTranslation(lang: LanguageCode = 'en') {
  const t = (key: string): string => {
    return translations[lang][key] || translations.en[key] || key;
  };

  return { t, lang };
}
