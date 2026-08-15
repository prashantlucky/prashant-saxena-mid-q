import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  Minus,
  RotateCcw,
  MessageSquare,
  Copy,
  Check,
  ChevronDown,
  ExternalLink,
  ShieldCheck,
  Loader2
} from 'lucide-react';

interface FloatingAIChatBoxProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

export const FloatingAIChatBox: React.FC<FloatingAIChatBoxProps> = ({
  isOpen,
  onToggle,
  onClose,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'ai',
      text: 'Namaste! 👋 I am Careermid AI Assistant. Ask me anything about Govt Jobs (SSC, UPSC, Banking, Railways), Private Off-Campus Drives, Syllabus, or Results.',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const presets = [
    'SSC CGL 2026 Eligibility',
    'IBPS PO Syllabus & Exam Pattern',
    'RRB NTPC Salary & Pay Level',
    'Top B.Tech Jobs in Public Sector',
    'How to check SSC Roll Number?'
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendQuery = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    const userMsgId = `user-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMsgId,
      sender: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/career-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userQuery: textToSend,
          context: 'Candidate asking for quick career & recruitment assistance on Careermid.com.'
        }),
      });

      const data = await response.json();
      const aiReplyText = data.success && data.reply
        ? data.reply
        : 'For official verification, please visit the official department portal or download the recruitment PDF notification.';

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: aiReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      console.error('Error fetching AI chat response:', err);
      const errorMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: 'I encountered a brief connection issue. Please check your network and try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'ai',
        text: 'Chat cleared! How can I assist your career preparation today?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end pointer-events-none">
      {/* Floating Chat Window */}
      {isOpen && (
        <div className="pointer-events-auto mb-3 w-[calc(100vw-2.5rem)] sm:w-96 h-[520px] max-h-[82vh] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-fade-in transition-all">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-blue-900 text-white p-3.5 flex items-center justify-between shrink-0 shadow-md">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-8.5 h-8.5 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shadow-sm">
                  <Sparkles className="w-4.5 h-4.5 fill-slate-950 text-slate-950" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-slate-950 rounded-full animate-pulse" />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-extrabold text-xs text-white">Careermid AI Support</h3>
                  <span className="bg-amber-400/20 text-amber-300 text-[9px] font-bold px-1.5 py-0.2 rounded border border-amber-400/30">
                    GEMINI AI
                  </span>
                </div>
                <p className="text-[10px] text-slate-300 font-medium">
                  Instant Govt & Private Job Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleClearChat}
                title="Clear Chat History"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={onToggle}
                title="Minimize Chat"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <button
                onClick={onClose}
                title="Close"
                className="p-1.5 text-slate-300 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick Preset Chips Bar */}
          <div className="bg-slate-100 border-b border-slate-200 px-3 py-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0 text-[10px]">
            <span className="font-bold text-slate-400 shrink-0 uppercase tracking-wide">Quick:</span>
            {presets.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => handleSendQuery(preset)}
                className="bg-white hover:bg-blue-950 hover:text-white text-slate-700 font-bold px-2.5 py-1 rounded-full border border-slate-200 shadow-2xs transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 p-3 overflow-y-auto space-y-3 text-xs bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 max-w-[88%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                <div
                  className={`w-6.5 h-6.5 rounded-lg flex items-center justify-center shrink-0 text-xs shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-blue-950 text-white font-bold'
                      : 'bg-slate-900 text-amber-300 font-black'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>

                <div className="space-y-1">
                  <div
                    className={`p-3 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap shadow-2xs relative group ${
                      msg.sender === 'user'
                        ? 'bg-blue-950 text-white rounded-tr-none font-medium'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none font-medium'
                    }`}
                  >
                    {msg.text}

                    {msg.sender === 'ai' && (
                      <button
                        onClick={() => handleCopyText(msg.id, msg.text)}
                        className="absolute top-2 right-2 p-1 text-slate-300 hover:text-slate-600 bg-slate-50 rounded opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                        title="Copy text"
                      >
                        {copiedId === msg.id ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                      </button>
                    )}
                  </div>
                  <div
                    className={`text-[9px] text-slate-400 font-medium ${
                      msg.sender === 'user' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2 text-slate-500 text-[11px] p-2 bg-white rounded-xl border border-slate-200 w-fit shadow-2xs">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-950" />
                <span>Careermid AI is analyzing recruitment rules...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-3 bg-white border-t border-slate-200 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendQuery();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputQuery}
                onChange={(e) => setInputQuery(e.target.value)}
                placeholder="Ask Careermid AI (e.g. SSC CGL cutoffs)..."
                className="flex-1 bg-slate-100 focus:bg-white text-slate-900 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-blue-950 font-medium transition-all"
              />
              <button
                type="submit"
                disabled={isLoading || !inputQuery.trim()}
                className="bg-blue-950 hover:bg-slate-900 text-amber-300 p-2.5 rounded-xl transition-all disabled:opacity-50 shadow-sm cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="mt-1.5 flex items-center justify-between text-[9px] text-slate-400">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-600" /> Verified Govt & Job Rules
              </span>
              <span>Press Enter to send</span>
            </div>
          </div>
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        onClick={onToggle}
        className="pointer-events-auto bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 hover:from-slate-900 hover:to-blue-900 text-white font-extrabold px-4 py-3 rounded-2xl shadow-2xl border border-amber-400/30 flex items-center gap-3 transition-all transform hover:scale-105 active:scale-95 cursor-pointer group"
      >
        <div className="relative">
          <div className="w-9 h-9 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-black shadow-md group-hover:rotate-12 transition-transform">
            <Sparkles className="w-5 h-5 fill-slate-950" />
          </div>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-slate-950 rounded-full animate-ping" />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-emerald-400 border-2 border-slate-950 rounded-full" />
        </div>

        <div className="text-left">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-black tracking-tight text-white">Ask Careermid AI</span>
            <span className="bg-amber-400/20 text-amber-300 text-[9px] font-extrabold px-1.5 py-0.2 rounded border border-amber-400/30">
              LIVE
            </span>
          </div>
          <p className="text-[10px] text-slate-300 font-medium">
            {isOpen ? 'Click to minimize chat' : 'Govt Jobs, Cutoffs & Advisor'}
          </p>
        </div>

        {isOpen ? (
          <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-white transition-colors" />
        ) : (
          <MessageSquare className="w-4 h-4 text-amber-300 group-hover:scale-110 transition-transform" />
        )}
      </button>
    </div>
  );
};
