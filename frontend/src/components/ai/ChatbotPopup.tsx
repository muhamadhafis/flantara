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
} from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestions?: string[];
  matchLink?: string;
}

// No Date() at module level — avoids SSR/client hydration mismatch
const INITIAL_MESSAGE: Message = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Halo! Saya Flantara AI Assistant 🌿\n\nSaya bisa membantu kamu:\n• Menemukan bahan-bahan premium dari Indonesia\n• Mencocokkan profil rasa dengan resepmu\n• Info tentang petani & produk kami\n\nCoba tanyakan sesuatu!',
  suggestions: [
    'Cari bahan untuk dark chocolate mousse',
    'Rekomendasikan vanilla terbaik',
    'Petani kopi dari Jawa?',
    'Cara kerja AI Matcher?',
  ],
};

const MOCK_RESPONSES: Record<string, { content: string; suggestions?: string[]; matchLink?: string }> = {
  default: {
    content:
      'Saya mengerti! Izinkan saya bantu kamu menemukan bahan premium dari Indonesia. Bisa ceritakan lebih detail tentang kebutuhan rasa atau resepmu?',
    suggestions: ['Coba AI Matcher', 'Lihat katalog produk', 'Hubungi petani langsung'],
  },
  chocolate: {
    content:
      '🍫 Untuk profil dark chocolate, saya merekomendasikan:\n\n**Sulawesi Single-Origin Cacao (94% Match)**\n📍 Sulawesi Selatan — Bu Sari (Sari Bumi Lestari)\nNotes: Deep Cocoa, Roasted, Caramel, Subtle Spice\n\nFermentasi 7 hari menghasilkan profil yang sempurna untuk mousse coklat gelapmu!',
    matchLink: '/matcher',
    suggestions: ['Lihat detail produk', 'Coba AI Matcher', 'Hubungi Bu Sari'],
  },
  vanilla: {
    content:
      '🌿 Vanilla premium kami:\n\n**East Java Premium Vanilla (95% Match)**\n📍 Malang, Jawa Timur — Bu Juwita\nNotes: Warm Vanilla, Floral, Fruity, Creamy\n\nHand-pollinated dan dikeringkan secara alami selama 6 bulan. Kandungan vanillin tertinggi di Indonesia!',
    matchLink: '/products/east-java-premium-vanilla',
    suggestions: ['Pre-order sekarang', 'Lihat petaninya', 'Cari vanilla lain'],
  },
  coffee: {
    content:
      '☕ Kopi Arabika dari Jawa:\n\n**Java Preanger Arabica (92% Match)**\n📍 Yogyakarta — Bu Fitri (Fitri Organik)\nNotes: Jasmine, Stone Fruit, Bright Acidity\n\nMicro-lot organik dari dataran tinggi Priangan. Tersertifikasi EU Organic!',
    matchLink: '/products/java-preanger-arabica',
    suggestions: ['Lihat detail', 'Temukan kopi lain', 'Coba AI Matcher'],
  },
  matcher: {
    content:
      '✨ **Cara kerja AI Matcher:**\n\n1. Deskripsikan hidangan atau profil rasa yang kamu inginkan\n2. AI kami menganalisis 8 dimensi sensorik (aroma, sweetness, acidity, dll)\n3. Kami mencocokkan dengan database bahan-bahan dari petani terverifikasi\n4. Dapatkan skor kompatibilitas & rekomendasikan langsung dari sumbernya!\n\nIngin mencoba sekarang?',
    matchLink: '/matcher',
    suggestions: ['Coba AI Matcher sekarang', 'Lihat contoh hasil', 'Kembali ke beranda'],
  },
};

function getResponse(input: string): { content: string; suggestions?: string[]; matchLink?: string } {
  const lower = input.toLowerCase();
  if (lower.includes('coklat') || lower.includes('chocolate') || lower.includes('cacao') || lower.includes('kakao')) {
    return MOCK_RESPONSES.chocolate;
  }
  if (lower.includes('vanilla') || lower.includes('vanila')) {
    return MOCK_RESPONSES.vanilla;
  }
  if (lower.includes('kopi') || lower.includes('coffee') || lower.includes('arabika')) {
    return MOCK_RESPONSES.coffee;
  }
  if (lower.includes('matcher') || lower.includes('ai') || lower.includes('cara kerja')) {
    return MOCK_RESPONSES.matcher;
  }
  return MOCK_RESPONSES.default;
}

export function ChatbotPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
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

  const handleOpen = () => {
    setIsOpen(true);
    setShowPreview(false);
  };

  const handleClose = () => {
    setIsOpen(false);
    // Re-show preview after closing (with short delay)
    setTimeout(() => setShowPreview(true), 1000);
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(
      () => {
        const response = getResponse(text);
        const aiMsg: Message = {
          id: `ai-${Date.now()}`,
          role: 'assistant',
          content: response.content,
          suggestions: response.suggestions,
          matchLink: response.matchLink,
        };
        setMessages((prev) => [...prev, aiMsg]);
        setIsTyping(false);
      },
      800 + Math.random() * 600
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const resetChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput('');
  };

  const formatContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      const bold = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      return (
        <p
          key={i}
          className={cn('text-sm leading-relaxed', line === '' && 'h-2')}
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
            className="fixed bottom-24 right-4 md:bottom-24 md:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm"
          >
            <div
              className="bg-white rounded-2xl shadow-2xl border border-coffee-dark/10 overflow-hidden flex flex-col"
              style={{ height: 'min(520px, calc(100dvh - 160px))' }}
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
                      <p className="text-[10px] text-cream-base/60">Online — AI-Powered</p>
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
                    placeholder="Tanya tentang rasa atau bahan..."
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

      {/* ── PREVIEW BUBBLE (shown when chat is closed) ───────── */}
      <AnimatePresence>
        {showPreview && !isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed z-50 bottom-[10.5rem] right-4 md:bottom-[5.5rem] md:right-6"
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
                /* Center of button: mobile right=16px + half 56px = 44px; desktop right=24px + 28px = 52px
                   Use 28px from right as a good middle ground for both */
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
          // On mobile: sits just above the bottom tab bar (80px) with 8px gap
          'bottom-[5.5rem] right-4',
          // On desktop: no bottom tab bar, use standard 24px from bottom
          'md:bottom-6 md:right-6',
          'w-14 h-14 rounded-full shadow-2xl flex items-center justify-center',
          'transition-colors duration-300',
          isOpen
            ? 'bg-coffee-dark text-white'
            : 'bg-cta-primary text-white hover:bg-cta-primary-hover'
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
              <X size={22} />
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
              <MessageCircle size={24} />
              {/* Gold dot indicator */}
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-gold border-2 border-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
