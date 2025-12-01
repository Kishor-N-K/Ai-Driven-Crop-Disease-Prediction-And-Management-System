import { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, X, Volume2 } from 'lucide-react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import { Card } from './Card';
import { Button } from './Button';
import type { LanguageCode } from '../types/database';
import { matchVoiceCommand, getCommandResponse, getHelpText, type VoiceCommand } from '../utils/voiceCommands';

interface VoiceAssistantProps {
  language: LanguageCode;
  isOpen: boolean;
  onClose: () => void;
  onCommand: (command: VoiceCommand) => void;
  currentScreen?: string;
}

export function VoiceAssistant({ language, isOpen, onClose, onCommand, currentScreen }: VoiceAssistantProps) {
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  const [lastCommand, setLastCommand] = useState<string>('');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const synth = useRef<SpeechSynthesis>(window.speechSynthesis);
  const recognitionTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isOpen) {
      stopListening();
      resetTranscript();
    } else {
      startListening();
    }

    return () => {
      stopListening();
      if (recognitionTimeout.current) {
        clearTimeout(recognitionTimeout.current);
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (transcript && transcript.length > 0) {
      if (recognitionTimeout.current) {
        clearTimeout(recognitionTimeout.current);
      }

      recognitionTimeout.current = setTimeout(() => {
        processCommand(transcript);
      }, 1500);
    }
  }, [transcript]);

  const startListening = () => {
    if (!browserSupportsSpeechRecognition) return;

    const languageCode = language === 'hi' ? 'hi-IN' : 'en-US';
    SpeechRecognition.startListening({
      continuous: true,
      language: languageCode,
    });
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();
  };

  const speak = (text: string, languageCode: LanguageCode) => {
    if (synth.current.speaking) {
      synth.current.cancel();
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = languageCode === 'hi' ? 'hi-IN' : 'en-US';
    utterance.rate = 0.9;
    utterance.pitch = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      resetTranscript();
      startListening();
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      resetTranscript();
      startListening();
    };

    synth.current.speak(utterance);
  };

  const processCommand = (text: string) => {
    const command = matchVoiceCommand(text, language);

    if (command) {
      const response = getCommandResponse(command, language);
      setLastCommand(response);
      setCommandHistory((prev) => [response, ...prev.slice(0, 4)]);
      stopListening();
      speak(response, language);
      onCommand(command);
    } else {
      const noMatchMessage =
        language === 'hi'
          ? 'समझ नहीं आया। कृपया फिर से कोशिश करें।'
          : 'Sorry, I did not understand that. Please try again.';
      setLastCommand(noMatchMessage);
      stopListening();
      speak(noMatchMessage, language);
      setTimeout(() => {
        resetTranscript();
        startListening();
      }, 2000);
    }
  };

  const handleManualStop = () => {
    stopListening();
    resetTranscript();
    if (synth.current.speaking) {
      synth.current.cancel();
      setIsSpeaking(false);
    }
  };

  const handleShowHelp = () => {
    const helpText = getHelpText(language, currentScreen);
    setLastCommand(helpText);
    stopListening();
    speak(helpText, language);
  };

  if (!isOpen) return null;

  if (!browserSupportsSpeechRecognition) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-bold text-neutral-900">
              {language === 'hi' ? 'वॉइस असिस्टेंट' : 'Voice Assistant'}
            </h3>
            <button onClick={onClose} className="text-neutral-500 hover:text-neutral-700">
              <X size={24} />
            </button>
          </div>
          <p className="text-neutral-700">
            {language === 'hi'
              ? 'आपका ब्राउज़र वॉइस असिस्टेंट का समर्थन नहीं करता है। कृपया Chrome या Edge का उपयोग करें।'
              : 'Your browser does not support voice assistant. Please use Chrome or Edge.'}
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-neutral-900">
            {language === 'hi' ? 'वॉइस असिस्टेंट' : 'Voice Assistant'}
          </h3>
          <button onClick={onClose} className="text-neutral-500 hover:text-neutral-700">
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-col items-center mb-6">
          <div
            className={`w-24 h-24 rounded-full flex items-center justify-center mb-4 transition-all ${
              listening
                ? 'bg-primary-500 animate-pulse'
                : isSpeaking
                ? 'bg-success animate-pulse'
                : 'bg-neutral-300'
            }`}
          >
            {isSpeaking ? (
              <Volume2 className="text-white" size={48} />
            ) : listening ? (
              <Mic className="text-white" size={48} />
            ) : (
              <MicOff className="text-white" size={48} />
            )}
          </div>

          <div className="text-center mb-4">
            <p className="text-sm font-semibold text-neutral-700 mb-1">
              {listening
                ? language === 'hi'
                  ? 'सुन रहा हूं...'
                  : 'Listening...'
                : isSpeaking
                ? language === 'hi'
                  ? 'बोल रहा हूं...'
                  : 'Speaking...'
                : language === 'hi'
                ? 'रुका हुआ'
                : 'Paused'}
            </p>
            {transcript && (
              <p className="text-sm text-neutral-600 italic mt-2 p-2 bg-neutral-100 rounded">
                "{transcript}"
              </p>
            )}
          </div>
        </div>

        {lastCommand && (
          <div className="mb-4 p-3 bg-primary-50 border border-primary-200 rounded">
            <p className="text-sm font-semibold text-primary-900 mb-1">
              {language === 'hi' ? 'प्रतिक्रिया:' : 'Response:'}
            </p>
            <p className="text-sm text-primary-700">{lastCommand}</p>
          </div>
        )}

        {commandHistory.length > 0 && (
          <div className="mb-4">
            <p className="text-xs font-semibold text-neutral-600 mb-2">
              {language === 'hi' ? 'हाल के कमांड:' : 'Recent Commands:'}
            </p>
            <div className="space-y-1">
              {commandHistory.map((cmd, index) => (
                <p key={index} className="text-xs text-neutral-500 truncate">
                  • {cmd}
                </p>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-2">
          <Button
            variant={listening ? 'secondary' : 'primary'}
            fullWidth
            onClick={listening ? handleManualStop : startListening}
          >
            {listening
              ? language === 'hi'
                ? 'रोकें'
                : 'Stop'
              : language === 'hi'
              ? 'सुनना शुरू करें'
              : 'Start Listening'}
          </Button>
          <Button variant="secondary" onClick={handleShowHelp}>
            {language === 'hi' ? 'मदद' : 'Help'}
          </Button>
        </div>

        <div className="mt-4 p-3 bg-neutral-100 rounded">
          <p className="text-xs text-neutral-600 text-center">
            {currentScreen === 'scan' ? (
              language === 'hi' ? (
                'उदाहरण: "फोटो लो", "गैलरी से अपलोड करो", "विश्लेषण करो", "नया स्कैन"'
              ) : (
                'Examples: "Take photo", "Upload from library", "Analyze", "New scan"'
              )
            ) : language === 'hi' ? (
              'उदाहरण: "होम पर जाओ", "स्कैन करो", "योजना दिखाओ", "मौसम बताओ"'
            ) : (
              'Examples: "Go home", "Scan", "Show schemes", "Read weather"'
            )}
          </p>
        </div>
      </Card>
    </div>
  );
}
