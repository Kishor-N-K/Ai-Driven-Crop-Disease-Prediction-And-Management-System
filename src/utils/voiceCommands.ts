import type { LanguageCode } from '../types/database';

export interface VoiceCommand {
  patterns: string[];
  patternsHi?: string[];
  action: string;
  screen?: string;
  context?: string;
  response: string;
  responseHi?: string;
}

export const voiceCommands: VoiceCommand[] = [
  {
    patterns: ['home', 'go home', 'dashboard', 'go to home', 'show dashboard'],
    patternsHi: ['होम', 'घर', 'डैशबोर्ड', 'होम पर जाओ', 'डैशबोर्ड दिखाओ'],
    action: 'navigate',
    screen: 'home',
    response: 'Opening home dashboard',
    responseHi: 'होम डैशबोर्ड खोल रहे हैं',
  },
  {
    patterns: ['scan', 'go to scan', 'take photo', 'scan disease', 'check disease', 'scan crop'],
    patternsHi: ['स्कैन', 'स्कैन करो', 'फोटो लो', 'बीमारी स्कैन करो', 'रोग जांचो', 'फसल स्कैन करो'],
    action: 'navigate',
    screen: 'scan',
    response: 'Opening scan page',
    responseHi: 'स्कैन पेज खोल रहे हैं',
  },
  {
    patterns: ['schemes', 'government schemes', 'show schemes', 'government programs', 'benefits'],
    patternsHi: ['योजनाएं', 'सरकारी योजनाएं', 'योजना दिखाओ', 'सरकारी कार्यक्रम', 'लाभ'],
    action: 'navigate',
    screen: 'schemes',
    response: 'Opening government schemes',
    responseHi: 'सरकारी योजनाएं खोल रहे हैं',
  },
  {
    patterns: ['profile', 'my profile', 'settings', 'account', 'go to profile'],
    patternsHi: ['प्रोफाइल', 'मेरा प्रोफाइल', 'सेटिंग्स', 'खाता', 'प्रोफाइल पर जाओ'],
    action: 'navigate',
    screen: 'profile',
    response: 'Opening your profile',
    responseHi: 'आपकी प्रोफाइल खोल रहे हैं',
  },
  {
    patterns: ['more', 'more options', 'show more', 'menu'],
    patternsHi: ['अधिक', 'अधिक विकल्प', 'और दिखाओ', 'मेनू'],
    action: 'navigate',
    screen: 'more',
    response: 'Opening more options',
    responseHi: 'अधिक विकल्प खोल रहे हैं',
  },
  {
    patterns: ['alerts', 'show alerts', 'notifications', 'warnings'],
    patternsHi: ['अलर्ट', 'अलर्ट दिखाओ', 'सूचनाएं', 'चेतावनी'],
    action: 'navigate',
    screen: 'alerts',
    response: 'Opening alerts',
    responseHi: 'अलर्ट खोल रहे हैं',
  },
  {
    patterns: ['history', 'scan history', 'previous scans', 'past scans', 'show history'],
    patternsHi: ['इतिहास', 'स्कैन इतिहास', 'पिछले स्कैन', 'इतिहास दिखाओ'],
    action: 'navigate',
    screen: 'history',
    response: 'Opening scan history',
    responseHi: 'स्कैन इतिहास खोल रहे हैं',
  },
  {
    patterns: ['sensors', 'sensor data', 'show sensors', 'iot'],
    patternsHi: ['सेंसर', 'सेंसर डेटा', 'सेंसर दिखाओ'],
    action: 'navigate',
    screen: 'sensors',
    response: 'Opening sensor simulator',
    responseHi: 'सेंसर सिम्युलेटर खोल रहे हैं',
  },
  {
    patterns: ['community', 'forum', 'discussions', 'talk to farmers'],
    patternsHi: ['समुदाय', 'फोरम', 'चर्चा', 'किसानों से बात करो'],
    action: 'navigate',
    screen: 'community',
    response: 'Opening community forum',
    responseHi: 'समुदाय फोरम खोल रहे हैं',
  },
  {
    patterns: ['weather', 'show weather', 'weather forecast', 'temperature'],
    patternsHi: ['मौसम', 'मौसम दिखाओ', 'मौसम पूर्वानुमान', 'तापमान'],
    action: 'read_weather',
    response: 'Reading weather information',
    responseHi: 'मौसम की जानकारी बता रहे हैं',
  },
  {
    patterns: ['help', 'what can you do', 'commands', 'how to use'],
    patternsHi: ['मदद', 'तुम क्या कर सकते हो', 'कमांड', 'कैसे उपयोग करें'],
    action: 'help',
    response: 'I can help you navigate the app, check weather, view schemes, and more. Try saying go to scan, show schemes, or read weather.',
    responseHi: 'मैं आपको ऐप नेविगेट करने, मौसम जांचने, योजनाएं देखने और बहुत कुछ करने में मदद कर सकता हूं। स्कैन पर जाओ, योजना दिखाओ, या मौसम बताओ कहकर देखें।',
  },
  {
    patterns: ['take photo', 'take picture', 'capture', 'use camera', 'open camera'],
    patternsHi: ['फोटो लो', 'तस्वीर लो', 'कैप्चर करो', 'कैमरा उपयोग करो', 'कैमरा खोलो'],
    action: 'take_photo',
    context: 'scan',
    response: 'Opening camera',
    responseHi: 'कैमरा खोल रहे हैं',
  },
  {
    patterns: ['upload', 'upload from gallery', 'upload from library', 'choose from gallery', 'pick image', 'select image', 'gallery', 'library'],
    patternsHi: ['अपलोड करो', 'गैलरी से अपलोड करो', 'लाइब्रेरी से अपलोड करो', 'गैलरी से चुनो', 'इमेज चुनो', 'तस्वीर चुनो', 'गैलरी'],
    action: 'upload_image',
    context: 'scan',
    response: 'Opening gallery',
    responseHi: 'गैलरी खोल रहे हैं',
  },
  {
    patterns: ['analyze', 'analyze image', 'scan this', 'check disease', 'detect disease', 'start analysis'],
    patternsHi: ['विश्लेषण करो', 'इमेज विश्लेषण करो', 'स्कैन करो यह', 'रोग जांचो', 'बीमारी पता लगाओ', 'विश्लेषण शुरू करो'],
    action: 'analyze_image',
    context: 'scan',
    response: 'Starting image analysis',
    responseHi: 'इमेज विश्लेषण शुरू कर रहे हैं',
  },
  {
    patterns: ['new scan', 'scan again', 'another scan', 'scan different', 'try again', 'choose different'],
    patternsHi: ['नया स्कैन', 'फिर से स्कैन करो', 'दूसरा स्कैन', 'अलग स्कैन करो', 'फिर कोशिश करो', 'दूसरा चुनो'],
    action: 'new_scan',
    context: 'scan',
    response: 'Starting new scan',
    responseHi: 'नया स्कैन शुरू कर रहे हैं',
  },
  {
    patterns: ['learn more', 'detailed explanation', 'tell me more', 'explain', 'more information'],
    patternsHi: ['अधिक जानें', 'विस्तृत विवरण', 'और बताओ', 'समझाओ', 'अधिक जानकारी'],
    action: 'learn_more',
    context: 'scan',
    response: 'Loading detailed explanation',
    responseHi: 'विस्तृत विवरण लोड कर रहे हैं',
  },
  {
    patterns: ['crop prices', 'market prices', 'show prices', 'price information'],
    patternsHi: ['फसल मूल्य', 'बाजार मूल्य', 'कीमत दिखाओ', 'मूल्य जानकारी'],
    action: 'crop_prices',
    context: 'scan',
    response: 'Loading crop price information',
    responseHi: 'फसल मूल्य जानकारी लोड कर रहे हैं',
  },
];

export function matchVoiceCommand(transcript: string, language: LanguageCode): VoiceCommand | null {
  const lowerTranscript = transcript.toLowerCase().trim();

  for (const command of voiceCommands) {
    const patterns = language === 'hi' && command.patternsHi ? command.patternsHi : command.patterns;

    for (const pattern of patterns) {
      if (lowerTranscript.includes(pattern.toLowerCase())) {
        return command;
      }
    }
  }

  return null;
}

export function getCommandResponse(command: VoiceCommand, language: LanguageCode): string {
  return language === 'hi' && command.responseHi ? command.responseHi : command.response;
}

export function getHelpText(language: LanguageCode, context?: string): string {
  if (context === 'scan') {
    if (language === 'hi') {
      return 'आप कह सकते हैं: फोटो लो, गैलरी से अपलोड करो, विश्लेषण करो, नया स्कैन, अधिक जानें, फसल मूल्य।';
    }
    return 'You can say: Take photo, Upload from gallery, Analyze, New scan, Learn more, Show prices.';
  }

  if (language === 'hi') {
    return 'आप कह सकते हैं: होम पर जाओ, स्कैन करो, योजना दिखाओ, प्रोफाइल खोलो, मौसम बताओ, अलर्ट दिखाओ, इतिहास खोलो।';
  }
  return 'You can say: Go home, Scan, Show schemes, Open profile, Read weather, Show alerts, Open history.';
}
