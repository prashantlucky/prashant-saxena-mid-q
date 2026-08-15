import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Send,
  Bot,
  User,
  GraduationCap,
  Briefcase,
  BookOpen,
  Award,
  Loader2
} from 'lucide-react';

interface AICareerAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export const AICareerAdvisorModal: React.FC<AICareerAdvisorModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: 'Namaste! I am your Careermid AI Career & Exam Advisor. Ask me anything about Indian Government Jobs (UPSC, SSC, Banking, Railways, Defence), Top Private Tech Drives, Colleges, or Preparation Strategies.'
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const presets = [
    'Am I eligible for SSC CGL with 50% marks in BA?',
    'How to prepare for IBPS PO Quant & Reasoning in 60 days?',
    'Difference between TCS Ninja, Digital and Prime salaries?',
    'Top Govt Engineering jobs after B.Tech CSE?'
  ];

  if (!isOpen) return null;

  const handleSendQuery = async (queryText?: string) => {
    const textToSend = queryText || inputQuery;
    if (!textToSend.trim() || isLoading) return;

    // Add User Message
    setMessages((prev) => [...prev, { sender: 'user', text: textToSend }]);
    setInputQuery('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai/career-advice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userQuery: textToSend,
          context: 'Candidate asking for career guidance on Careermid.com portal.'
        }),
      });

      const data = await response.json();
      if (data.success && data.reply) {
        setMessages((prev) => [...prev, { sender: 'ai', text: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            sender: 'ai',
            text: 'For official verification, please check the eligibility criteria listed in the official notification PDF or visit the official government organization portal.'
          }
        ]);
      }
    } catch (err) {
      console.error('Error fetching AI career advice:', err);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: 'I am experiencing a momentary connection error. Please try asking again or check our verified job notifications.'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full text-slate-900 shadow-2xl relative flex flex-col h-[620px] max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between gap-3 bg-slate-50 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-2xl bg-blue-950 text-white shadow-sm">
              <Sparkles className="w-5 h-5 fill-white" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-900">Careermid AI Career & Exam Advisor</h3>
              <p className="text-[11px] text-slate-500 font-medium">Powered by Gemini AI • Real-time Guidance</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-xl transition-all border border-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Chat Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex gap-2.5 max-w-[88%] ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-blue-950 text-white'
                    : 'bg-slate-900 text-white font-bold'
                }`}
              >
                {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4 text-amber-300" />}
              </div>

              <div
                className={`p-3.5 rounded-2xl whitespace-pre-wrap leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-blue-950 text-white font-medium rounded-tr-none'
                    : 'bg-slate-50 text-slate-800 border border-slate-200 rounded-tl-none font-medium'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-slate-500 text-xs italic p-2">
              <Loader2 className="w-4 h-4 animate-spin text-blue-950" />
              <span>Careermid AI is analyzing recruitment rules and generating answer...</span>
            </div>
          )}
        </div>

        {/* Preset Query Chips */}
        <div className="p-3 bg-slate-50 border-t border-slate-100 overflow-x-auto scrollbar-none flex items-center gap-2 shrink-0">
          <span className="text-[10px] text-slate-400 shrink-0 font-bold">Suggested:</span>
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSendQuery(p)}
              className="text-[11px] bg-white hover:bg-slate-100 text-slate-700 font-semibold px-3 py-1 rounded-full border border-slate-200 whitespace-nowrap transition-all shrink-0 shadow-sm"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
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
              placeholder="Ask about job eligibility, syllabus, cutoff, college fees..."
              className="flex-1 bg-white text-slate-900 text-xs px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:border-slate-900 font-medium"
            />
            <button
              type="submit"
              disabled={isLoading || !inputQuery.trim()}
              className="bg-blue-950 hover:bg-slate-900 text-white font-bold p-2.5 rounded-xl transition-all disabled:opacity-50 shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
