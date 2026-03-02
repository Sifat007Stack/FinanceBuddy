import React, { useState, useEffect } from 'react';
import { Mic, MicOff, Loader2 } from 'lucide-react';

interface VoiceLoggerProps {
  onLog: (amount: number, description: string) => void;
}

export default function VoiceLogger({ onLog }: VoiceLoggerProps) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      setIsSupported(false);
    }
  }, []);

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setTranscript('Listening for tactical input...');
    };

    recognition.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setTranscript(text);
      parseCommand(text);
    };

    recognition.onerror = (event: any) => {
      console.error('Speech recognition error', event.error);
      setIsListening(false);
      setTranscript('Comms error. Try again.');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const parseCommand = (text: string) => {
    // Simple regex to find numbers and descriptions
    // Example: "Log 500 dollars for batarang repairs"
    const amountMatch = text.match(/(\d+)/);
    const amount = amountMatch ? parseFloat(amountMatch[0]) : 0;
    
    // Clean up description
    let description = text.replace(/log|dollars|dollar|for/gi, '').trim();
    if (amountMatch) {
      description = description.replace(amountMatch[0], '').trim();
    }

    if (amount > 0 && description) {
      onLog(amount, description || 'Voice Entry');
      setTranscript(`Logged: $${amount} for ${description}`);
    } else {
      setTranscript('Command unclear. Use: "Log [amount] for [description]"');
    }
  };

  if (!isSupported) return null;

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-[#0a0a0a] border border-[#fde047]/10 rounded-sm bat-glow">
      <div className="flex items-center gap-4">
        <button
          onClick={startListening}
          disabled={isListening}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
            isListening 
              ? 'bg-red-500 animate-pulse' 
              : 'bg-[#fde047] hover:bg-yellow-300'
          }`}
        >
          {isListening ? <Loader2 className="text-black animate-spin" /> : <Mic className="text-black" />}
        </button>
        <div className="text-left">
          <h4 className="text-[10px] text-[#fde047] uppercase tracking-[0.4em] font-black">Comms Channel</h4>
          <p className="text-[9px] text-gray-500 uppercase tracking-widest mt-1">
            {isListening ? 'Awaiting Command...' : 'Voice Command Ready'}
          </p>
        </div>
      </div>
      <div className="w-full bg-black/50 p-3 border border-gray-900 rounded-sm min-h-[40px] flex items-center">
        <p className="text-[10px] text-gray-400 italic font-medium">
          {transcript || 'Say: "Log 500 dollars for Batarang repairs"'}
        </p>
      </div>
    </div>
  );
}
