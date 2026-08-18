import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  User, 
  BrainCircuit, 
  CornerDownLeft, 
  MessageSquare,
  Building,
  TrendingUp,
  Maximize2
} from 'lucide-react';
import { chatWithAssistant, getSuggestedPrompts } from '../services/api';

export default function AIAssistantDrawer({ isOpen, onClose, activePropertyContext, onTriggerWhatIf }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I am your **Property AI Assistant**, connected directly to our trained Artificial Neural Network.\n\nAsk me anything about your valuation, locality pricing trends, or how to maximize your property's resale equity!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestedPrompts, setSuggestedPrompts] = useState([]);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const loadPrompts = async () => {
      try {
        const data = await getSuggestedPrompts();
        if (data?.prompts) {
          setSuggestedPrompts(data.prompts.slice(0, 4));
        }
      } catch {
        setSuggestedPrompts([
          "Is this property fairly priced for this locality?",
          "What improvements offer the highest resale ROI?",
          "How does property age affect long-term valuation?",
          "What happens if I increase the area by 300 sq.ft?"
        ]);
      }
    };
    loadPrompts();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMsg = {
      id: String(Date.now()),
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const historyPayload = messages.slice(-4).map((m) => ({
        role: m.role,
        content: m.content
      }));

      const res = await chatWithAssistant(query, activePropertyContext, historyPayload);

      const aiMsg = {
        id: String(Date.now() + 1),
        role: 'assistant',
        content: res.response,
        suggested_actions: res.suggested_actions,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (e) {
      console.error(e);
      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          role: 'assistant',
          content: "I apologize, but I encountered a momentary connection hiccup. However, based on our ANN models, area footprint and location corridor remain the primary value drivers for your asset.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="w-full max-w-lg h-full bg-[#0e1628] border-l border-white/10 shadow-2xl flex flex-col relative animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 bg-[#0b0f19]/90 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-[#0b0f19] rounded-[10px] flex items-center justify-center">
                <Bot className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm text-white">Property AI Assistant</h3>
                <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-semibold">
                  Online
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Contextual Real Estate Intelligence</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Active Property Context Ribbon */}
        {activePropertyContext && (
          <div className="px-4 py-2 bg-blue-500/10 border-b border-blue-500/20 text-xs text-slate-300 flex items-center justify-between">
            <span className="flex items-center gap-1 text-cyan-300 font-semibold truncate">
              <Building className="w-3.5 h-3.5" />
              Active: {activePropertyContext.location} ({activePropertyContext.square_feet} sq.ft)
            </span>
            <span className="font-bold text-emerald-400 ml-2 shrink-0">
              {activePropertyContext.formatted_price || 'Evaluating'}
            </span>
          </div>
        )}

        {/* Chat Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {messages.map((msg) => {
            const isAi = msg.role === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isAi ? 'justify-start' : 'justify-end'}`}
              >
                {isAi && (
                  <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-cyan-400 shrink-0 mt-0.5">
                    <BrainCircuit className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] space-y-2`}>
                  <div
                    className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      isAi
                        ? 'bg-slate-800/80 text-slate-200 border border-white/5 rounded-tl-sm'
                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-sm shadow-md'
                    }`}
                  >
                    <div className="whitespace-pre-line">
                      {msg.content}
                    </div>
                  </div>

                  {/* Render Suggested Actions if available */}
                  {msg.suggested_actions && msg.suggested_actions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {msg.suggested_actions.map((act, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            if (act.action_type === 'what_if' && onTriggerWhatIf) {
                              onClose();
                              onTriggerWhatIf();
                            } else {
                              handleSend(act.label);
                            }
                          }}
                          className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-blue-600/20 border border-white/10 text-[11px] font-semibold text-cyan-300 hover:text-cyan-200 transition-all flex items-center gap-1"
                        >
                          <Sparkles className="w-3 h-3 text-cyan-400" />
                          <span>{act.label}</span>
                        </button>
                      ))}
                    </div>
                  )}

                  <span className="text-[10px] text-slate-500 block px-1">
                    {msg.timestamp}
                  </span>
                </div>

                {!isAi && (
                  <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                <BrainCircuit className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-white/5 text-xs text-slate-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce" />
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-bounce [animation-delay:0.4s]" />
                <span>AI analyzing neural weights...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggested Quick Question Chips */}
        <div className="px-4 py-2 border-t border-white/5 bg-[#0b0f19]/60">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
            Suggested Queries:
          </p>
          <div className="flex gap-1.5 overflow-x-auto pb-1">
            {suggestedPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-blue-600/20 border border-white/10 text-[11px] text-slate-300 hover:text-white shrink-0 transition-all text-left truncate max-w-[220px]"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-white/10 bg-[#0b0f19] flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about property valuation, ROI, or market trends..."
            className="flex-1 px-3.5 py-2.5 bg-slate-900 border border-white/10 rounded-xl text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || loading}
            className="p-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-blue-500/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
