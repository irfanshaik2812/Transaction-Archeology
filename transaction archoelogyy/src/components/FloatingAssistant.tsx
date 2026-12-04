import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, Minimize2, Maximize2, Mic, MicOff, Volume2, VolumeX, Globe, AlertCircle, RefreshCw, Play, Square, ExternalLink } from 'lucide-react';
import { NavigationTab } from '../types';

interface FloatingAssistantProps {
  currentTab: NavigationTab;
  onNavigate: (tab: NavigationTab) => void;
}

interface Message {
  sender: 'user' | 'ai';
  text: string;
}

type MicState = 'idle' | 'requesting' | 'listening' | 'processing' | 'error' | 'iframe_blocked';

export const FloatingAssistant: React.FC<FloatingAssistantProps> = ({ currentTab, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'ai', text: 'I can help you search records, review funding activity, and move between sections.' }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState('English');
  const [micState, setMicState] = useState<MicState>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  
  const recognitionRef = useRef<any>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
    }
  }, [messages, isOpen, isMinimized]);

  useEffect(() => {
    return () => {
      stopAllAudioAndSpeech();
    };
  }, []);

  const stopAllAudioAndSpeech = () => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (e) {}
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
  };

  const handleClose = () => {
    stopAllAudioAndSpeech();
    setMicState('idle');
    setIsOpen(false);
  };

  const getLanguageCode = (lang: string): string => {
    switch (lang) {
      case 'Telugu': return 'te-IN';
      case 'Hindi': return 'hi-IN';
      case 'Tamil': return 'ta-IN';
      case 'Kannada': return 'kn-IN';
      case 'Malayalam': return 'ml-IN';
      case 'Bengali': return 'bn-IN';
      case 'Marathi': return 'mr-IN';
      case 'Gujarati': return 'gu-IN';
      case 'Punjabi': return 'pa-IN';
      case 'Urdu': return 'ur-PK';
      case 'Spanish': return 'es-ES';
      case 'French': return 'fr-FR';
      case 'German': return 'de-DE';
      case 'Arabic': return 'ar-SA';
      case 'Japanese': return 'ja-JP';
      case 'Chinese': return 'zh-CN';
      default: return 'en-US';
    }
  };

  const startListening = async () => {
    const isInIframe = window.self !== window.top;
    if (isInIframe) {
      setMicState('iframe_blocked');
      setErrorMessage('Voice input is restricted in this preview. Open the published application in a new browser tab to use your microphone.');
      return;
    }

    if (!window.isSecureContext) {
      setMicState('error');
      setErrorMessage('Microphone requires a secure HTTPS context or localhost.');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicState('error');
      setErrorMessage('Speech recognition is not supported in this browser.');
      return;
    }

    setMicState('requesting');
    setErrorMessage('');

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setMicState('error');
        setErrorMessage('Microphone API is not available.');
        return;
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());

      const recognition = new SpeechRecognition();
      recognitionRef.current = recognition;
      recognition.lang = getLanguageCode(language);
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setMicState('listening');
      };

      recognition.onresult = (event: any) => {
        setMicState('processing');
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }
        setInputVal(transcript);
      };

      recognition.onerror = (event: any) => {
        setMicState('error');
        if (event.error === 'not-allowed') {
          setErrorMessage('Microphone permission denied.');
        } else if (event.error === 'no-speech') {
          setErrorMessage('No speech detected.');
        } else {
          setErrorMessage(`Speech recognition error: ${event.error}`);
        }
      };

      recognition.onend = () => {
        if (micState === 'listening' || micState === 'processing') {
          setMicState('idle');
        }
      };

      recognition.start();
    } catch (err: any) {
      setMicState('error');
      setErrorMessage('Could not access microphone.');
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch (e) {}
    }
    setMicState('idle');
  };

  const playElevenLabsAudio = async (spokenText: string) => {
    if (!isVoiceEnabled || !spokenText.trim()) return;

    // Interrupt any ongoing audio/TTS
    stopAllAudioAndSpeech();

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      setIsPlayingAudio(true);
      const res = await fetch('/api/elevenlabs-tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: spokenText }),
        signal: controller.signal
      });

      if (!res.ok) {
        setIsPlayingAudio(false);
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel();
          const utterance = new SpeechSynthesisUtterance(spokenText);
          window.speechSynthesis.speak(utterance);
        }
        return;
      }

      const audioBlob = await res.blob();
      if (controller.signal.aborted) return;

      const audioUrl = URL.createObjectURL(audioBlob);
      const audio = new Audio(audioUrl);
      audioRef.current = audio;

      audio.onended = () => {
        setIsPlayingAudio(false);
        URL.revokeObjectURL(audioUrl);
      };
      audio.onerror = () => {
        setIsPlayingAudio(false);
        URL.revokeObjectURL(audioUrl);
      };

      await audio.play();
    } catch (e: any) {
      if (e.name !== 'AbortError') {
        console.error('Audio playback error:', e);
      }
      setIsPlayingAudio(false);
    }
  };

  const handleSendMessage = async (userText?: string) => {
    const textToSend = userText || inputVal;
    if (!textToSend.trim() || isLoading) return;

    // Immediate interruption of previous audio/TTS when new message sent
    stopAllAudioAndSpeech();

    const newMessages = [...messages, { sender: 'user' as const, text: textToSend }];
    setMessages(newMessages);
    setInputVal('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/gemini-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          currentTab,
          language,
          pageContext: { currentTab }
        })
      });
      const data = await res.json();
      
      const reply = data.reply || 'I processed your request.';
      const spokenReply = data.spokenReply || reply.substring(0, 150);
      setMessages([...newMessages, { sender: 'ai', text: reply }]);
      
      // Handle Navigation Actions instantly
      if (data.action) {
        const actionMap: Record<string, NavigationTab> = {
          OPEN_DASHBOARD: 'overview',
          OPEN_TRANSACTIONS: 'transactions',
          OPEN_WALLETS: 'wallets',
          OPEN_PROJECTS: 'projects',
          OPEN_DEPENDENCIES: 'dependencies',
          OPEN_FUNDING_FLOW: 'economic-flow',
          OPEN_FUNDING_GAP: 'funding-gap',
          OPEN_MAINTENANCE_RISK: 'maintenance-risk',
          OPEN_SIMULATOR: 'simulator',
          OPEN_GEMINI_INVESTIGATOR: 'ai-investigator',
          OPEN_REPORTS: 'reports',
          OPEN_SETTINGS: 'settings'
        };

        const targetTab = actionMap[data.action];
        if (targetTab) {
          onNavigate(targetTab);
        }
      }

      // Play voice output for non-navigation or concise answers
      playElevenLabsAudio(spokenReply);
    } catch (err) {
      setMessages([...newMessages, { sender: 'ai', text: 'Error connecting to Gemini Assistant.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-[#244b73] text-white shadow-2xl hover:scale-105 transition-transform flex items-center justify-center group"
          title="Open research assistant"
        >
          <Bot className="w-5 h-5 text-white" />
        </button>
      )}

      {isOpen && (
        <div className={`bg-white border border-slate-200 rounded-xl shadow-lg w-80 sm:w-96 flex flex-col transition-all duration-300 overflow-hidden ${
          isMinimized ? 'h-16' : 'h-[540px]'
        }`}>
          {/* Header */}
          <div className="bg-[#244b73] px-5 py-4 flex items-center justify-between text-white shrink-0">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-sm tracking-tight">Research Assistant</h3>
                <span className="text-[11px] text-slate-200">Search and analysis</span>
              </div>
            </div>

            <div className="flex items-center space-x-1.5">
              <button
                onClick={() => {
                  stopAllAudioAndSpeech();
                  setIsVoiceEnabled(!isVoiceEnabled);
                }}
                className={`p-1.5 rounded-lg transition-colors ${isVoiceEnabled ? 'text-emerald-300 bg-white/10' : 'text-slate-300 bg-black/20'}`}
                title={isVoiceEnabled ? 'Voice Output Enabled' : 'Voice Output Disabled'}
              >
                {isVoiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              </button>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-white/10 text-white text-[10px] font-bold rounded-lg px-2 py-1 border border-white/20 focus:outline-none cursor-pointer"
              >
                <option value="English" className="text-slate-900">English</option>
                <option value="Telugu" className="text-slate-900">Telugu (తెలుగు)</option>
                <option value="Hindi" className="text-slate-900">Hindi (हिन्दी)</option>
                <option value="Tamil" className="text-slate-900">Tamil (தமிழ்)</option>
                <option value="Kannada" className="text-slate-900">Kannada (ಕನ್ನಡ)</option>
                <option value="Malayalam" className="text-slate-900">Malayalam (മലയാളം)</option>
                <option value="Spanish" className="text-slate-900">Spanish</option>
                <option value="French" className="text-slate-900">French</option>
                <option value="German" className="text-slate-900">German</option>
                <option value="Arabic" className="text-slate-900">Arabic</option>
                <option value="Japanese" className="text-slate-900">Japanese</option>
                <option value="Chinese" className="text-slate-900">Chinese</option>
              </select>
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white"
              >
                {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={handleClose}
                className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Messages Container */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50">
                {messages.map((m, idx) => (
                  <div key={idx} className={`flex items-start space-x-2.5 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    {m.sender === 'ai' && (
                      <div className="w-7 h-7 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                        <Bot className="w-3.5 h-3.5" />
                      </div>
                    )}
                    <div className={`max-w-[260px] rounded-lg p-3 text-xs leading-relaxed font-medium shadow-sm ${
                      m.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-br-none'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none'
                    }`}>
                      {m.text}
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center animate-pulse">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                    <div className="bg-white border border-slate-200 text-slate-400 rounded-2xl p-3 text-xs italic">
                      Preparing response...
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Audio Playback Indicator */}
              {isPlayingAudio && (
                <div className="px-4 py-2 bg-indigo-50 text-indigo-700 border-t border-indigo-200 text-xs flex items-center justify-between">
                  <span className="font-bold flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 animate-ping" />
                    <span>Speaking…</span>
                  </span>
                  <button onClick={stopAllAudioAndSpeech} className="px-2 py-0.5 bg-indigo-600 text-white rounded text-[10px] font-bold flex items-center space-x-1">
                    <Square className="w-3 h-3" />
                    <span>Stop Speech</span>
                  </button>
                </div>
              )}

              {/* Microphone Status Banner if Listening / Error / Requesting / Iframe Blocked */}
              {micState !== 'idle' && (
                <div className={`px-4 py-2.5 text-xs border-t ${
                  micState === 'listening' ? 'bg-blue-50 text-blue-700 border-blue-200 flex items-center justify-between' :
                  micState === 'requesting' ? 'bg-amber-50 text-amber-700 border-amber-200 flex items-center justify-between' :
                  micState === 'processing' ? 'bg-purple-50 text-purple-700 border-purple-200 flex items-center justify-between' :
                  micState === 'iframe_blocked' ? 'bg-amber-50 text-amber-900 border-amber-200 space-y-2' :
                  'bg-rose-50 text-rose-700 border-rose-200 flex items-center justify-between'
                }`}>
                  {micState === 'iframe_blocked' ? (
                    <div>
                      <p className="font-bold">{errorMessage}</p>
                      <button
                        onClick={() => window.open(window.location.href, '_blank')}
                        className="mt-2 px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-[11px] font-bold inline-flex items-center space-x-1.5 shadow-sm"
                      >
                        <span>Open in New Tab</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center space-x-2">
                        {micState === 'listening' && (
                          <>
                            <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping" />
                            <span className="font-bold">Listening in {language}...</span>
                          </>
                        )}
                        {micState === 'requesting' && <span className="font-bold">Requesting mic permission...</span>}
                        {micState === 'processing' && <span className="font-bold">Processing speech...</span>}
                        {micState === 'error' && <span className="font-bold leading-tight">{errorMessage}</span>}
                      </div>
                      {(micState === 'listening' || micState === 'processing') && (
                        <button onClick={stopListening} className="px-2.5 py-1 bg-rose-600 text-white rounded-lg text-[10px] font-bold shrink-0 ml-2">
                          Stop
                        </button>
                      )}
                      {micState === 'error' && (
                        <button onClick={startListening} className="px-2.5 py-1 bg-blue-600 text-white rounded-lg text-[10px] font-bold flex items-center space-x-1 shrink-0 ml-2">
                          <RefreshCw className="w-3 h-3" />
                          <span>Retry</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* Input Footer */}
              <div className="p-3 bg-white border-t border-slate-200 flex items-center space-x-2 shrink-0">
                <button
                  onClick={() => {
                    if (micState === 'listening' || micState === 'processing') {
                      stopListening();
                    } else {
                      startListening();
                    }
                  }}
                  className={`p-2.5 rounded-xl transition-all ${
                    micState === 'listening' || micState === 'processing'
                      ? 'bg-rose-500 text-white animate-pulse shadow-md'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                  title={micState === 'listening' ? 'Stop Listening' : 'Start Voice Input'}
                >
                  {micState === 'listening' || micState === 'processing' ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                </button>
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder={`Ask in ${language} or type...`}
                  className="flex-1 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-500"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={isLoading}
                  className="p-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg shadow-sm transition-all disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};
