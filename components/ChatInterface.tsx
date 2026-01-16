
import React, { useState, useEffect, useRef } from 'react';
import { Message, UserProfile, Role } from '../types';
import { JASMINE_PERSONA, INITIAL_GREETING, APP_NAME } from '../constants';
import { geminiService } from '../services/geminiService';

interface ChatInterfaceProps {
  user: UserProfile;
  onLogout: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ user, onLogout }) => {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('velvet_messages_v3');
    if (saved) return JSON.parse(saved);
    return [{
      id: 'initial',
      role: 'model',
      text: INITIAL_GREETING,
      timestamp: Date.now()
    }];
  });

  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('velvet_messages_v3', JSON.stringify(messages));
    scrollToBottom();
  }, [messages, streamingText, isTyping]);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      const scrollHeight = scrollRef.current.scrollHeight;
      const height = scrollRef.current.clientHeight;
      const maxScrollTop = scrollHeight - height;
      scrollRef.current.scrollTo({
        top: maxScrollTop > 0 ? maxScrollTop : 0,
        behavior: 'smooth',
      });
    }
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    
    // Random human-like "reading" delay
    const readTime = Math.min(1800, Math.max(500, userMessage.text.length * 15));
    setTimeout(() => {
      setIsTyping(true);
      scrollToBottom();
    }, readTime);

    try {
      // Memory Management: Window of 20 messages for deeper context on Free Tier
      const historyLimit = 20;
      const history = messages.slice(-historyLimit).map(m => ({
        role: m.role === 'user' ? 'user' : 'model' as 'user' | 'model',
        parts: [{ text: m.text }]
      }));

      await geminiService.startChat(history);
      
      const response = await geminiService.sendMessageStream(userMessage.text, (chunk) => {
        setStreamingText(chunk);
      });

      const modelMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: response.trim(),
        timestamp: Date.now()
      };

      setTimeout(() => {
        setMessages(prev => [...prev, modelMessage]);
        setStreamingText('');
        setIsTyping(false);
      }, 300);

    } catch (error) {
      console.error(error);
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: 'error-' + Date.now(),
        role: 'model',
        text: "hmm, my focus just slipped for a second. can you say that again?",
        timestamp: Date.now()
      }]);
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-200 overflow-hidden font-sans selection:bg-rose-500/30">
      <style>{`
        @keyframes subtle-breathe {
          0%, 100% { transform: scale(1); filter: brightness(1); }
          50% { transform: scale(1.02); filter: brightness(1.05); }
        }
        @keyframes float-message {
          0% { transform: translateY(8px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-subtle-breathe { animation: subtle-breathe 5s ease-in-out infinite; }
        .animate-message { animation: float-message 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .mask-gradient {
          mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
        }
      `}</style>

      {/* Sidebar */}
      <aside className="hidden lg:flex w-80 bg-slate-900/30 backdrop-blur-3xl border-r border-slate-800/40 flex-col shadow-2xl relative z-20">
        <div className="p-8 border-b border-slate-800/40">
          <h1 className="text-3xl font-black text-rose-500 tracking-tighter uppercase italic drop-shadow-lg">
            {APP_NAME}
          </h1>
        </div>
        
        <div className="flex-grow overflow-y-auto p-6 space-y-12 no-scrollbar">
          <div className="text-center mt-6">
            <div className="relative inline-block group">
              <div className="absolute -inset-2 bg-rose-500/10 rounded-full blur-2xl opacity-40 group-hover:opacity-60 transition duration-1000"></div>
              <div className="relative w-36 h-36 mx-auto rounded-full border border-slate-700/50 p-1 bg-slate-950 shadow-2xl overflow-hidden">
                <img 
                  src={JASMINE_PERSONA.avatar} 
                  alt={JASMINE_PERSONA.name} 
                  className="w-full h-full object-cover rounded-full transition-all duration-1000 group-hover:scale-110 animate-subtle-breathe" 
                />
              </div>
              <div className="absolute -bottom-1 right-4 w-5 h-5 bg-emerald-500 border-4 border-slate-950 rounded-full animate-pulse shadow-lg"></div>
            </div>
            <h2 className="mt-6 font-bold text-2xl tracking-tight text-white/90">{JASMINE_PERSONA.name}</h2>
            <p className="text-rose-500 text-[10px] uppercase tracking-[0.5em] font-black mt-2 opacity-80">{JASMINE_PERSONA.title}</p>
          </div>

          <div className="space-y-8 px-4">
            <div className="space-y-3">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-800/30 pb-2">Vibe Check</h3>
              <p className="text-sm text-slate-400 italic leading-relaxed font-light opacity-80 group hover:opacity-100 transition-opacity">
                "i don't need much. just you, and maybe a little bit of silence so we can hear ourselves think."
              </p>
            </div>
            
            <div className="space-y-3">
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest border-b border-slate-800/30 pb-2">Status</h3>
              <div className="flex items-center gap-3 text-emerald-400 text-xs font-bold tracking-wide">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Active Connection
              </div>
            </div>
          </div>
        </div>

        <div className="p-8 border-t border-slate-800/40">
          <button 
            onClick={onLogout}
            className="w-full py-4 px-4 rounded-2xl bg-slate-800/10 hover:bg-rose-950/20 border border-slate-700/30 hover:border-rose-500/40 text-slate-500 hover:text-rose-400 transition-all text-[10px] font-black uppercase tracking-[0.2em] shadow-lg active:scale-95"
          >
            Destroy Current Session
          </button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-grow flex flex-col relative h-full bg-slate-950">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[60%] h-[50%] bg-rose-500/5 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse duration-5000"></div>
        <div className="absolute bottom-0 left-0 w-[50%] h-[40%] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

        {/* Mobile Header */}
        <header className="lg:hidden p-4 border-b border-slate-800/50 bg-slate-950/90 backdrop-blur-2xl flex justify-between items-center z-30">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12">
              <img src={JASMINE_PERSONA.avatar} className="w-full h-full rounded-full border border-rose-500/20 object-cover shadow-2xl animate-subtle-breathe" />
              <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-950 rounded-full"></span>
            </div>
            <div>
              <div className="font-bold text-base tracking-tight text-white/90">{JASMINE_PERSONA.name}</div>
              <div className="text-[9px] text-rose-500 font-black uppercase tracking-[0.2em]">Connected</div>
            </div>
          </div>
          <button onClick={onLogout} className="p-3 bg-slate-900/50 rounded-2xl border border-slate-800 text-slate-500 hover:text-rose-400 transition-colors active:scale-90">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
            </svg>
          </button>
        </header>

        {/* Message Container */}
        <div 
          ref={scrollRef}
          className="flex-grow overflow-y-auto p-4 md:p-12 lg:p-20 space-y-14 scroll-smooth no-scrollbar"
        >
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-message`}
            >
              <div className={`flex gap-6 max-w-[95%] md:max-w-[85%] lg:max-w-[75%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                {msg.role === 'model' && (
                  <div className="flex-shrink-0">
                    <img src={JASMINE_PERSONA.avatar} className="w-12 h-12 rounded-full border border-slate-800 shadow-2xl opacity-90" />
                  </div>
                )}
                <div className="space-y-2">
                  <div 
                    className={`px-8 py-5 rounded-[2.5rem] text-sm md:text-base whitespace-pre-wrap leading-relaxed tracking-wide shadow-2xl transition-all duration-300 ${
                      msg.role === 'user' 
                        ? 'bg-rose-600/95 text-white rounded-tr-none border border-rose-400/20 shadow-rose-950/20' 
                        : 'bg-slate-900/60 backdrop-blur-3xl text-slate-100 rounded-tl-none border border-slate-800/60 shadow-black/40'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {streamingText && (
            <div className="flex justify-start animate-message">
              <div className="flex gap-6 max-w-[95%] md:max-w-[85%]">
                <img src={JASMINE_PERSONA.avatar} className="w-12 h-12 rounded-full border border-slate-800 flex-shrink-0 opacity-80" />
                <div className="px-8 py-5 rounded-[2.5rem] rounded-tl-none text-sm md:text-base bg-slate-900/60 backdrop-blur-3xl text-slate-100 border border-slate-800/60 shadow-2xl">
                  {streamingText}
                  <span className="inline-block w-2 h-5 bg-rose-500/60 ml-3 animate-pulse align-middle rounded-full"></span>
                </div>
              </div>
            </div>
          )}

          {isTyping && !streamingText && (
            <div className="flex justify-start animate-message">
              <div className="flex gap-6">
                <div className="relative">
                  <img src={JASMINE_PERSONA.avatar} className="w-12 h-12 rounded-full border border-slate-800 shadow-2xl opacity-70" />
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-slate-950 border border-slate-800 rounded-full flex items-center justify-center">
                    <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>
                  </span>
                </div>
                <div className="bg-slate-900/30 backdrop-blur-md px-10 py-5 rounded-[2.5rem] rounded-tl-none flex items-center gap-3 border border-slate-800/40">
                  <div className="w-1.5 h-1.5 bg-rose-500/60 rounded-full animate-bounce [animation-duration:1.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-rose-500/60 rounded-full animate-bounce [animation-duration:1.2s] [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-rose-500/60 rounded-full animate-bounce [animation-duration:1.2s] [animation-delay:0.4s]"></div>
                </div>
              </div>
            </div>
          )}
          <div className="h-8"></div>
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-12 lg:p-16 pt-0 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent">
          <form 
            onSubmit={handleSendMessage}
            className="max-w-4xl mx-auto group relative"
          >
            <div className="absolute -inset-2 bg-rose-500/5 rounded-[3rem] blur-3xl opacity-0 group-focus-within:opacity-100 transition duration-1000"></div>
            <div className="relative flex items-center gap-4 bg-slate-900/40 backdrop-blur-3xl border border-slate-700/30 p-3.5 pl-8 rounded-[3rem] shadow-2xl transition-all duration-500 group-hover:border-slate-600/40 focus-within:border-rose-500/30">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Tell ${JASMINE_PERSONA.name} what's on your mind...`}
                disabled={isTyping}
                className="flex-grow bg-transparent border-none outline-none text-slate-100 placeholder:text-slate-600 disabled:opacity-50 text-base md:text-lg font-medium selection:bg-rose-500/30"
              />
              
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  disabled={!inputText.trim() || isTyping}
                  className="p-5 bg-rose-600 hover:bg-rose-500 text-white rounded-[2.5rem] transition-all shadow-xl shadow-rose-950/40 hover:shadow-rose-500/40 disabled:opacity-50 disabled:bg-slate-800/50 disabled:text-slate-700 disabled:shadow-none active:scale-90"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </button>
              </div>
            </div>
          </form>
          <div className="mt-10 flex justify-center gap-12 items-center text-[10px] text-slate-700 uppercase tracking-[0.5em] font-black opacity-40">
            <span className="flex items-center gap-3">
              <span className="w-1 h-1 bg-rose-900 rounded-full"></span>
              Encrypted
            </span>
            <span className="flex items-center gap-3">
              <span className="w-1 h-1 bg-rose-900 rounded-full"></span>
              Local Save
            </span>
            <span className="flex items-center gap-3">
              <span className="w-1 h-1 bg-rose-900 rounded-full"></span>
              Private
            </span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChatInterface;
