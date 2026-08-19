'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, MapPin, ArrowRight, CloudSun, TrendingUp, Tag, Bell, Calendar, Star } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestions?: string[];
}

export function FarmerChatbotPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [mounted, setMounted] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
    const timer = setTimeout(() => setShowPreview(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, messages]);

  const createWelcomeMessage = (): Message => ({
    id: 'welcome',
    role: 'assistant',
    content: 'Halo! Saya **Flantara Farmer AI Agent**. Saya dilengkapi dengan alat khusus untuk membantu kebun Anda:\n\n🌦️ Cek Cuaca & Kalender Tanam\n📈 Tren Pasar Global\n💰 Cek Harga Wajar Komoditas\n⭐ Optimasi Trust Score',
    suggestions: [
      '🌦️ Cek cuaca Toraja minggu depan',
      '📈 Apa tren pasar Vanilla sekarang?',
      '💰 Berapa harga wajar Kakao?',
      '📅 Kapan musim panen Kopi Arabika di Gayo?',
    ],
  });

  useEffect(() => {
    if (!mounted) return;
    setMessages((current) => {
      if (current.length === 0 || (current.length === 1 && current[0].id === 'welcome')) {
        return [createWelcomeMessage()];
      }
      return current;
    });
  }, [mounted]);

  const handleOpen = () => {
    setIsOpen(true);
    setShowPreview(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => setShowPreview(true), 1000);
  };

  const sendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setIsTyping(true);

    try {
      const apiMessages = newMessages.map(m => ({ role: m.role, content: m.content }));
      const res = await fetch('/api/ai/farmer-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await res.json();
      if (res.ok && data.success && data.data?.response?.messages) {
        // LangGraph returns the full message history, get the last one
        const msgs = data.data.response.messages;
        const lastMsg = msgs[msgs.length - 1];
        
        setMessages((prev) => [
          ...prev,
          {
            id: `ai-${Date.now()}`,
            role: 'assistant',
            content: lastMsg.content || 'Saya telah menjalankan aksi tersebut.',
          }
        ]);
      } else {
        throw new Error(data.message || 'Error from server');
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-err-${Date.now()}`,
          role: 'assistant',
          content: 'Maaf, terjadi kesalahan saat menghubungi Agent. Pastikan AI Service berjalan.',
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  if (!mounted) return null;

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed z-50 bottom-24 right-3 sm:bottom-24 sm:right-6 w-[calc(100vw-24px)] sm:w-[380px] h-[550px] max-h-[calc(100vh-120px)] bg-cream-base rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] border border-border-subtle flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-coffee-dark px-4 py-3 flex items-center justify-between flex-shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-terracotta/20 flex items-center justify-center border border-terracotta/30">
                  <Bot size={16} className="text-terracotta" />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-bold text-white leading-tight">Farmer AI Agent</h3>
                  <p className="text-[10px] text-white/60">Powered by LangGraph Tools</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={handleClose}
                  className="w-7 h-7 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-cream-base scrollbar-thin scrollbar-thumb-coffee-dark/10">
              {messages.map((msg) => (
                <div key={msg.id} className={cn('flex gap-2 items-start', msg.role === 'user' ? 'flex-row-reverse' : '')}>
                  {msg.role === 'assistant' && (
                    <div className="w-6 h-6 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Bot size={12} className="text-terracotta" />
                    </div>
                  )}
                  <div className={cn(
                    'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm',
                    msg.role === 'user'
                      ? 'bg-coffee-dark text-white rounded-tr-sm'
                      : 'bg-cream-surface border border-border-subtle text-coffee-dark rounded-tl-sm'
                  )}>
                    <div className="prose prose-sm prose-p:leading-relaxed prose-pre:bg-white/50 prose-pre:border prose-pre:border-border-subtle max-w-none">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                    </div>

                    {msg.suggestions && (
                      <div className="mt-2 flex flex-col gap-1.5">
                        {msg.suggestions.map((s) => (
                          <button
                            key={s}
                            onClick={() => sendMessage(s)}
                            className="text-left text-[11px] px-2.5 py-1.5 rounded-lg border border-terracotta/30 text-terracotta hover:bg-terracotta/10 transition-colors font-medium"
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2 items-start">
                  <div className="w-6 h-6 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Bot size={12} className="text-terracotta" />
                  </div>
                  <div className="bg-cream-surface border border-border-subtle px-3.5 py-2.5 rounded-2xl rounded-tl-sm">
                    <div className="flex gap-1 items-center h-4">
                      <div className="w-1.5 h-1.5 bg-coffee-text/30 rounded-full animate-bounce [animation-delay:0ms]" />
                      <div className="w-1.5 h-1.5 bg-coffee-text/30 rounded-full animate-bounce [animation-delay:150ms]" />
                      <div className="w-1.5 h-1.5 bg-coffee-text/30 rounded-full animate-bounce [animation-delay:300ms]" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSubmit} className="px-3 py-3 border-t border-border-subtle bg-white flex-shrink-0">
              <div className={cn(
                'flex items-center gap-2 bg-cream-surface rounded-xl px-3 py-1.5 transition-all duration-150',
                inputFocused ? 'ring-2 ring-terracotta/60' : 'ring-1 ring-coffee-dark/10'
              )}>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onFocus={() => setInputFocused(true)}
                  onBlur={() => setInputFocused(false)}
                  placeholder="Tanya cuaca, harga, tren pasar..."
                  className="flex-1 bg-transparent text-sm text-coffee-text placeholder:text-coffee-text/35 outline-none"
                  disabled={isTyping}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  className="w-7 h-7 rounded-lg bg-cta-primary text-white flex items-center justify-center disabled:opacity-40 hover:bg-cta-primary-hover"
                >
                  <Send size={13} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPreview && !isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            className="hidden sm:block fixed z-50 bottom-[5.5rem] right-6"
          >
            <div className="relative bg-white rounded-2xl shadow-xl border border-coffee-dark/10 px-4 py-3 w-64">
              <button onClick={() => setShowPreview(false)} className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-coffee-dark text-white flex items-center justify-center shadow hover:bg-terracotta">
                <X size={9} />
              </button>
              <button onClick={handleOpen} className="text-left w-full">
                <p className="text-xs font-bold text-coffee-dark">🚜 Butuh bantuan AI?</p>
                <p className="text-[11px] text-coffee-text/55 mt-0.5">Cek cuaca, tren harga, dan kalender panen dengan cepat.</p>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={isOpen ? handleClose : handleOpen}
        className={cn(
          'fixed z-50 bottom-20 right-3 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-[0_0_25px_rgba(196,98,45,0.45)] border border-[#C4622D]/40',
          isOpen ? 'bg-[#1C0E07] text-white' : 'bg-[#1C0E07] text-[#F5E6D8] hover:bg-[#2A1508]'
        )}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div key="close" initial={{ opacity: 0, rotate: -90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 90 }} transition={{ duration: 0.15 }}>
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.div>
          ) : (
            <motion.div key="open" initial={{ opacity: 0, rotate: 90 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -90 }} transition={{ duration: 0.15 }} className="relative">
              <Bot className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gold border-2 border-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
