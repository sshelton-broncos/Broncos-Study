import { useEffect, useState } from 'react';
import { Volume2, Square } from 'lucide-react';

interface SpeakButtonProps {
  text: string;
  label?: string;
}

export function SpeakButton({ text, label = 'Read aloud' }: SpeakButtonProps) {
  const [speaking, setSpeaking] = useState(false);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    return () => {
      if (supported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [text, supported]);

  if (!supported) return null;

  const handleToggle = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.96;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={speaking ? 'Stop reading aloud' : label}
      title={speaking ? 'Stop audio' : label}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
        speaking
          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-400/40'
          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 border border-transparent'
      }`}
    >
      {speaking ? <Square className="w-3.5 h-3.5 fill-current" /> : <Volume2 className="w-4 h-4" />}
      <span>{speaking ? 'Stop' : 'Listen'}</span>
    </button>
  );
}
