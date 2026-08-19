'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  X,
  Send,
  Sparkles,
  Bot,
  RotateCcw,
  ShoppingCart,
  ArrowRight
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useLocale } from '@/components/LocaleProvider';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestions?: string[];
  matchLink?: string;
}

const assistantMarkdownComponents = {
  p: ({ children }: any) => <p className="mb-2 last:mb-0 leading-relaxed text-xs text-coffee-dark font-normal">{children}</p>,
  ul: ({ children }: any) => <ul className="list-disc pl-4 my-2 space-y-1.5 text-xs text-coffee-dark block">{children}</ul>,
  ol: ({ children }: any) => <ol className="list-decimal pl-4 my-2 space-y-1.5 text-xs text-coffee-dark block">{children}</ol>,
  li: ({ children }: any) => <li className="leading-relaxed text-xs text-coffee-dark">{children}</li>,
  strong: ({ children }: any) => (
    <strong className="font-bold text-coffee-dark">
      {children}
    </strong>
  ),
  em: ({ children }: any) => <em className="italic text-coffee-text/80">{children}</em>,
  code: ({ children }: any) => (
    <code className="bg-coffee-dark/10 text-terracotta px-1.5 py-0.5 rounded text-[11px] font-mono">{children}</code>
  ),
  blockquote: ({ children }: any) => (
    <blockquote className="border-l-3 border-terracotta pl-3 italic text-coffee-text/80 my-2 bg-terracotta/5 py-1 rounded-r">
      {children}
    </blockquote>
  ),
  h1: ({ children }: any) => <h1 className="font-serif font-bold text-sm text-coffee-dark my-1.5">{children}</h1>,
  h2: ({ children }: any) => <h2 className="font-serif font-bold text-xs text-coffee-dark my-1.5">{children}</h2>,
  h3: ({ children }: any) => <h3 className="font-serif font-bold text-xs text-coffee-dark my-1">{children}</h3>,
  a: ({ href, children }: any) => (
    <Link
      href={href || '#'}
      className="inline-flex items-center gap-1 px-2.5 py-1 my-1 rounded-lg bg-terracotta text-white font-bold text-[11px] hover:bg-terracotta/90 transition-all shadow-sm"
    >
      {children}
    </Link>
  ),
  table: ({ children }: any) => (
    <div className="overflow-x-auto my-2 rounded-lg border border-border-subtle">
      <table className="min-w-full text-[11px] border-collapse">{children}</table>
    </div>
  ),
  th: ({ children }: any) => <th className="bg-coffee-dark text-white px-2.5 py-1.5 text-left font-bold border-b border-border-subtle">{children}</th>,
  td: ({ children }: any) => <td className="border-t border-border-subtle px-2.5 py-1.5 bg-white/70 text-coffee-dark">{children}</td>,
};

const userMarkdownComponents = {
  p: ({ children }: any) => <p className="mb-0 leading-relaxed text-xs text-white font-medium">{children}</p>,
  strong: ({ children }: any) => <strong className="font-bold text-gold">{children}</strong>,
};

export function ChatbotPopup() {
  const { strings } = useLocale();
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
    content: `Halo! Saya **Flantara Buyer AI Assistant**.

Saya siap membantu pencarian komoditas premium Indonesia, estimasi ongkir ekspor, perbandingan profil petani, hingga pencocokan resep kuliner:

- ☕ **Pencarian Komoditas**: Kakao Berau, Vanili Alor, Kopi Toraja
- ✈️ **Analisis Freight**: Perkiraan ongkir air/sea freight ke Jepang, Singapura, Eropa
- 🛡️ **Trust Score**: Profil sertifikasi & garansi escrow petani`,
    suggestions: [
      '☕ Cari Kopi Arabika Java Preanger',
      '🍰 Manggis Purwakarta untuk Pastry',
      '✈️ Hitung ongkir 50kg vanili ke Jepang',
      '👨‍🌾 Bandingkan Pak Dian Toraja vs Pak Syahril Tapin',
      '🍫 Rekomendasi Kakao Single-Origin Berau',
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
  }, [strings, mounted]);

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
      const res = await fetch('/api/ai/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });
      const json = await res.json();
      
      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: json.response || json.message || 'Maaf, terjadi kesalahan.',
        suggestions: json.needs_clarification 
          ? ['Bandingkan Pak Dian Toraja dan Pak Syahril Tapin', 'Hitung 50kg vanili ke Singapura']
          : ['Berapa ongkir 50kg vanili ke Jepang?', 'Bandingkan Pak Dian Toraja dan Pak Syahril Tapin', 'Cek kalender panen vanili Alor'],
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      const fallbackMsg: Message = {
        id: `ai-err-${Date.now()}`,
        role: 'assistant',
        content: 'Terjadi masalah koneksi. Pastikan server backend AI berjalan.',
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const resetChat = () => {
    setMessages([createWelcomeMessage()]);
    setInput('');
  };

  if (!mounted) return null;

  return (
    <>
      {/* ── CHAT WINDOW ─────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed bottom-20 right-3 sm:bottom-24 sm:right-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[420px]"
          >
            <div
              className="bg-cream-base rounded-3xl shadow-2xl border border-border-subtle overflow-hidden flex flex-col"
              style={{ height: 'min(600px, calc(100dvh - 120px))' }}
            >
              {/* Header */}
              <div className="bg-coffee-dark px-4 py-3.5 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center border border-gold/30">
                    <Sparkles size={16} className="text-gold" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-bold text-white">Flantara Buyer Assistant</p>
                      <span className="text-[9px] font-extrabold bg-terracotta/80 text-white px-1.5 py-0.2 rounded">B2B AI</span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      <p className="text-[10px] text-cream-base/70">Online • Sourcing & Export AI</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={resetChat}
                    className="p-1.5 rounded-lg text-cream-base/60 hover:text-cream-base hover:bg-white/10 transition-colors"
                    aria-label="Reset chat"
                    title="Reset percakapan"
                  >
                    <RotateCcw size={14} />
                  </button>
                  <button
                    onClick={handleClose}
                    className="p-1.5 rounded-lg text-cream-base/60 hover:text-cream-base hover:bg-white/10 transition-colors"
                    aria-label="Close chat"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Messages Feed */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-cream-base scrollbar-thin scrollbar-thumb-coffee-dark/10">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      'flex gap-2 items-start',
                      msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'
                    )}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center flex-shrink-0 mt-0.5 border border-terracotta/20">
                        <Bot size={14} className="text-terracotta" />
                      </div>
                    )}
                    <div className={cn('max-w-[85%]', msg.role === 'user' ? 'items-end' : 'items-start')}>
                      <div
                        className={cn(
                          'px-4 py-3 rounded-2xl text-xs leading-relaxed shadow-sm',
                          msg.role === 'user'
                            ? 'bg-coffee-dark text-white rounded-tr-sm font-medium'
                            : 'bg-cream-surface text-coffee-dark rounded-tl-sm border border-border-subtle'
                        )}
                      >
                        <ReactMarkdown
                          remarkPlugins={[remarkGfm]}
                          components={msg.role === 'user' ? userMarkdownComponents : assistantMarkdownComponents}
                        >
                          {msg.content}
                        </ReactMarkdown>
                      </div>

                      {/* Match Link */}
                      {msg.matchLink && (
                        <Link
                          href={msg.matchLink}
                          className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-terracotta text-white text-[11px] font-bold shadow-sm hover:bg-terracotta/90 transition-all"
                          onClick={handleClose}
                        >
                          <ShoppingCart size={12} />
                          Lihat Katalog Produk
                          <ArrowRight size={11} />
                        </Link>
                      )}

                      {/* Quick Suggestions */}
                      {msg.suggestions && (
                        <div className="mt-2.5 flex flex-col gap-1.5">
                          {msg.suggestions.map((s) => (
                            <button
                              key={s}
                              onClick={() => sendMessage(s)}
                              className="text-left text-[11px] px-3 py-1.5 rounded-xl border border-terracotta/30 bg-cream-surface text-terracotta hover:bg-terracotta hover:text-white transition-all font-medium shadow-sm"
                            >
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <div className="flex gap-2 items-start">
                    <div className="w-7 h-7 rounded-full bg-terracotta/15 flex items-center justify-center flex-shrink-0 border border-terracotta/20">
                      <Bot size={14} className="text-terracotta" />
                    </div>
                    <div className="bg-cream-surface border border-border-subtle px-4 py-3 rounded-2xl rounded-tl-sm">
                      <div className="flex gap-1.5 items-center h-4">
                        <div className="w-2 h-2 bg-terracotta/60 rounded-full animate-bounce [animation-delay:0ms]" />
                        <div className="w-2 h-2 bg-terracotta/60 rounded-full animate-bounce [animation-delay:150ms]" />
                        <div className="w-2 h-2 bg-terracotta/60 rounded-full animate-bounce [animation-delay:300ms]" />
                      </div>
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSubmit}
                className="px-3 py-3 border-t border-border-subtle bg-white flex-shrink-0"
              >
                <div className={cn(
                  'flex items-center gap-2 bg-cream-surface rounded-2xl px-3.5 py-2 transition-all duration-150',
                  inputFocused
                    ? 'ring-2 ring-terracotta/60 shadow-sm'
                    : 'ring-1 ring-coffee-dark/10'
                )}>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onFocus={() => setInputFocused(true)}
                    onBlur={() => setInputFocused(false)}
                    placeholder="Tanya komoditas, ongkir ekspor, atau info petani..."
                    className="flex-1 bg-transparent text-xs font-medium text-coffee-dark placeholder:text-coffee-text/40 outline-none"
                    disabled={isTyping}
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isTyping}
                    className="w-8 h-8 rounded-xl bg-cta-primary text-white flex items-center justify-center disabled:opacity-40 transition-all flex-shrink-0 hover:bg-cta-primary-hover shadow-sm"
                    aria-label="Send message"
                  >
                    <Send size={14} />
                  </button>
                </div>
                <div className="flex items-center justify-between px-1 mt-1.5 text-[10px] text-coffee-text/50">
                  <span>Powered by Flantara Sourcing AI</span>
                  <Link href="/matcher" className="text-terracotta font-semibold hover:underline" onClick={handleClose}>
                    Coba Full AI Matcher →
                  </Link>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Preview Bubble */}
      <AnimatePresence>
        {showPreview && !isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="hidden sm:block fixed z-50 bottom-[5.5rem] right-6"
          >
            <div className="relative bg-white rounded-2xl shadow-xl border border-coffee-dark/10 px-4 py-3 w-64">
              <button
                onClick={() => setShowPreview(false)}
                className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-coffee-dark text-white flex items-center justify-center shadow hover:bg-terracotta transition-colors"
                aria-label="Dismiss"
              >
                <X size={9} />
              </button>

              <button onClick={handleOpen} className="text-left w-full">
                <p className="text-xs font-bold text-coffee-dark leading-snug flex items-center gap-1">
                  <span>👋</span> Cari Bahan Baku Flantara?
                </p>
                <p className="text-[11px] text-coffee-text/60 mt-0.5 leading-snug line-clamp-2">
                  Tanya rekomendasi komoditas, perkiraan ongkir, atau info petani!
                </p>
              </button>
            </div>

            <div
              className="absolute bg-white border-r border-b border-coffee-dark/10"
              style={{
                width: 14,
                height: 14,
                bottom: -7,
                right: 22,
                transform: 'rotate(45deg)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Trigger Button */}
      <motion.button
        onClick={isOpen ? handleClose : handleOpen}
        className={cn(
          'fixed z-50',
          'bottom-20 right-3',
          'sm:bottom-6 sm:right-6',
          'w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center',
          'transition-all duration-300 shadow-[0_0_25px_rgba(196,98,45,0.45)] border border-[#C4622D]/40',
          isOpen
            ? 'bg-[#1C0E07] text-white'
            : 'bg-[#1C0E07] text-[#F5E6D8] hover:bg-[#2A1508]'
        )}
        whileTap={{ scale: 0.92 }}
        whileHover={{ scale: isOpen ? 1 : 1.05 }}
        aria-label={isOpen ? 'Close AI chatbot' : 'Open AI chatbot'}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.15 }}
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ opacity: 0, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -90 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gold border-2 border-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
