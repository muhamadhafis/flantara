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
  MapPin,
  ArrowRight,
  ShoppingCart,
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { useLocale } from '@/components/LocaleProvider';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestions?: string[];
  matchLink?: string;
}

// No Date() at module level — avoids SSR/client hydration mismatch
function getResponse(input: string, strings: any): { content: string; suggestions?: string[]; matchLink?: string } {
  const lower = input.toLowerCase();
  if (lower.includes('coklat') || lower.includes('chocolate') || lower.includes('cacao') || lower.includes('kakao')) {
    return {
      content: strings.chatbot.chocolateMessage,
      matchLink: '/matcher',
      suggestions: strings.chatbot.chocolateSuggestions,
    };
  }
  if (lower.includes('vanilla') || lower.includes('vanila')) {
    return {
      content: strings.chatbot.vanillaMessage,
      matchLink: '/products/east-java-premium-vanilla',
      suggestions: strings.chatbot.vanillaSuggestions,
    };
  }
  if (lower.includes('kopi') || lower.includes('coffee') || lower.includes('arabika')) {
    return {
      content: strings.chatbot.coffeeMessage,
      matchLink: '/products/java-preanger-arabica',
      suggestions: strings.chatbot.coffeeSuggestions,
    };
  }
  if (lower.includes('matcher') || lower.includes('ai') || lower.includes('cara kerja')) {
    return {
      content: strings.chatbot.matcherMessage,
      matchLink: '/matcher',
      suggestions: strings.chatbot.matcherSuggestions,
    };
  }
  return {
    content: strings.chatbot.defaultMessage,
    suggestions: strings.chatbot.defaultSuggestions,
  };
}

export function ChatbotPopup() {
  const { strings } = useLocale();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [inputFocused, setInputFocused] = useState(false);
  // Show preview bubble after a delay, hide when chat is opened
  const [showPreview, setShowPreview] = useState(false);
  // Mounted guard to avoid SSR hydration issues
  const [mounted, setMounted] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Only render on client
  useEffect(() => {
    setMounted(true);
    // Show preview bubble after 3s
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
    content: 'Hello! I am **Flantara Global AI Assistant** powered by **LangGraph & LangChain Tool-Calling**. How can I assist your sourcing, freight estimates, or farmer comparisons today?',
    suggestions: [
      '👨‍🌾 Compare Pak Dian Toraja vs Pak Syahril Tapin',
      '✈️ Freight estimate for 50kg vanilla to Japan',
      '📅 Check Alor vanilla harvest calendar',
      '🌱 Find cinnamon substitutes for bakery',
      '📊 Arabica coffee price trend & export outlook',
      '🎨 Recommend commodities for pastry culinary style',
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
    // Re-show preview after closing (with short delay)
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

  const formatContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      // Check for markdown link [text](url)
      const linkMatch = line.match(/\[(.*?)\]\((.*?)\)/);
      if (linkMatch) {
        const [full, btnText, href] = linkMatch;
        return (
          <div key={i} className="my-2">
            <Link
              href={href}
              onClick={handleClose}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-terracotta text-white text-xs font-bold shadow-sm hover:bg-terracotta/90 transition-all"
            >
              <ShoppingCart size={13} />
              {btnText}
              <ArrowRight size={12} />
            </Link>
          </div>
        );
      }

      const bold = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return (
        <p
          key={i}
          className={cn('text-xs leading-relaxed', line === '' && 'h-1.5')}
          dangerouslySetInnerHTML={{ __html: bold }}
        />
      );
    });
  };

  // Don't render anything on server — prevents hydration mismatch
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
            className="fixed bottom-20 right-3 sm:bottom-24 sm:right-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[460px]"
          >
            <div
              className="bg-white rounded-3xl shadow-2xl border border-coffee-dark/10 overflow-hidden flex flex-col"
              style={{ height: 'min(640px, calc(100dvh - 120px))' }}
            >
              {/* Header */}
              <div className="bg-coffee-dark px-4 py-3 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                    <Sparkles size={16} className="text-gold" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">Flantara AI</p>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                      <p className="text-[10px] text-cream-base/60">{strings.chatbot.onlineStatus}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={resetChat}
                    className="p-1.5 rounded-lg text-cream-base/50 hover:text-cream-base hover:bg-white/10 transition-colors"
                    aria-label="Reset chat"
                  >
                    <RotateCcw size={14} />
                  </button>
                  <button
                    onClick={handleClose}
                    className="p-1.5 rounded-lg text-cream-base/50 hover:text-cream-base hover:bg-white/10 transition-colors"
                    aria-label="Close chat"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      'flex gap-2',
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {msg.role === 'assistant' && (
                      <div className="w-6 h-6 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Bot size={12} className="text-terracotta" />
                      </div>
                    )}
                    <div className={cn('max-w-[85%]', msg.role === 'user' ? 'items-end' : 'items-start')}>
                      <div
                        className={cn(
                          'px-3.5 py-2.5 rounded-2xl',
                          msg.role === 'user'
                            ? 'bg-cta-primary text-white rounded-tr-sm'
                            : 'bg-cream-surface text-coffee-text rounded-tl-sm border border-border-subtle'
                        )}
                      >
                        <div className="space-y-0.5">{formatContent(msg.content)}</div>
                      </div>

                      {/* Match Link */}
                      {msg.matchLink && (
                        <Link
                          href={msg.matchLink}
                          className="mt-2 flex items-center gap-1 text-xs font-semibold text-terracotta hover:text-cta-primary transition-colors"
                          onClick={handleClose}
                        >
                          <MapPin size={11} />
                          Lihat detail
                          <ArrowRight size={11} />
                        </Link>
                      )}

                      {/* Quick Suggestions */}
                      {msg.suggestions && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {msg.suggestions.map((s) => (
                            <button
                              key={s}
                              onClick={() => sendMessage(s)}
                              className="text-[11px] px-2.5 py-1 rounded-full border border-terracotta/30 text-terracotta hover:bg-terracotta/10 transition-colors font-medium"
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
                    <div className="w-6 h-6 rounded-full bg-terracotta/10 flex items-center justify-center flex-shrink-0">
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
              <form
                onSubmit={handleSubmit}
                className="px-3 py-3 border-t border-border-subtle bg-white flex-shrink-0"
              >
                <div className={cn(
                  'flex items-center gap-2 bg-cream-surface rounded-xl px-3 py-1.5 transition-all duration-150',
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
                    placeholder={strings.chatbot.sendPlaceholder}
                    className="flex-1 bg-transparent text-sm text-coffee-text placeholder:text-coffee-text/35 outline-none [&:focus-visible]:outline-none [&:focus-visible]:ring-0"
                    disabled={isTyping}
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || isTyping}
                    className="w-7 h-7 rounded-lg bg-cta-primary text-white flex items-center justify-center disabled:opacity-40 transition-opacity flex-shrink-0 hover:bg-cta-primary-hover"
                    aria-label="Send message"
                  >
                    <Send size={13} />
                  </button>
                </div>
                <p className="text-[10px] text-coffee-text/30 text-center mt-1.5">
                  Powered by Flantara AI •{' '}
                  <Link href="/matcher" className="hover:text-terracotta" onClick={handleClose}>
                    Try full AI Matcher
                  </Link>
                </p>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── PREVIEW BUBBLE (Desktop only, hidden on mobile to avoid covering screen content) ───────── */}
      <AnimatePresence>
        {showPreview && !isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="hidden sm:block fixed z-50 bottom-[5.5rem] right-6"
          >
            {/* Bubble card */}
            <div className="relative bg-white rounded-2xl shadow-xl border border-coffee-dark/10 px-4 py-3 w-64">
              {/* Dismiss × */}
              <button
                onClick={() => setShowPreview(false)}
                className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-coffee-dark text-white flex items-center justify-center shadow hover:bg-terracotta transition-colors"
                aria-label="Dismiss"
              >
                <X size={9} />
              </button>

              {/* Content — clickable */}
              <button onClick={handleOpen} className="text-left w-full">
                <p className="text-xs font-bold text-coffee-dark leading-snug line-clamp-1">
                  👋 Ada yang bisa saya bantu?
                </p>
                <p className="text-[11px] text-coffee-text/55 mt-0.5 leading-snug line-clamp-2">
                  Cari bahan premium Indonesia atau tanya info petani!
                </p>
              </button>
            </div>

            {/* Triangle tail pointing DOWN-RIGHT toward the button */}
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

      {/* ── FLOATING TRIGGER BUTTON ──────────────────────────── */}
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
              {/* Gold dot indicator */}
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gold border-2 border-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
