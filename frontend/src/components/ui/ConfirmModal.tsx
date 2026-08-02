import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  isDestructive?: boolean;
  isLoading?: boolean;
}

export function ConfirmModal({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  isDestructive = true,
  isLoading = false,
}: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={isLoading ? undefined : onCancel}
          className="absolute inset-0 bg-coffee-dark/40 backdrop-blur-sm"
        />

        {/* Modal Dialog */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ type: 'spring', duration: 0.4, bounce: 0 }}
          className="relative w-full max-w-sm bg-cream-base rounded-2xl shadow-xl overflow-hidden border border-border-subtle"
        >
          <div className="p-6">
            <div className={`w-12 h-12 rounded-full mb-4 flex items-center justify-center ${isDestructive ? 'bg-red-50 text-red-500' : 'bg-terracotta/10 text-terracotta'}`}>
              <AlertTriangle size={24} />
            </div>
            
            <h3 className="font-serif text-xl font-bold text-coffee-dark mb-2">
              {title}
            </h3>
            <p className="text-sm text-coffee-text/70 mb-6 leading-relaxed">
              {message}
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={onCancel}
                disabled={isLoading}
                className="flex-1 px-4 py-2.5 rounded-xl bg-cream-surface border border-border-medium text-coffee-dark font-medium text-sm hover:border-terracotta hover:bg-terracotta/5 transition-colors disabled:opacity-50"
              >
                {cancelText}
              </button>
              <button
                onClick={onConfirm}
                disabled={isLoading}
                className={`flex-1 px-4 py-2.5 rounded-xl font-medium text-sm transition-colors flex items-center justify-center ${
                  isDestructive
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-sm'
                    : 'bg-terracotta hover:bg-terracotta/90 text-white shadow-sm'
                } disabled:opacity-50`}
              >
                {isLoading ? (
                  <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                ) : (
                  confirmText
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
