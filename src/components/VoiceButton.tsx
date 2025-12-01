import { Mic } from 'lucide-react';

interface VoiceButtonProps {
  onClick: () => void;
}

export function VoiceButton({ onClick }: VoiceButtonProps) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-24 right-6 z-50 w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full shadow-high-contrast-lg flex items-center justify-center hover:scale-110 active:scale-95 transition-transform"
      aria-label="Voice Assistant"
    >
      <Mic className="text-white" size={24} strokeWidth={2.5} />
      <div className="absolute inset-0 rounded-full bg-primary-400 animate-ping opacity-20" />
    </button>
  );
}
