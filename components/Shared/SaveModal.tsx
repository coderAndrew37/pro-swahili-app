'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import type { LeadFormData, LeadFormErrors } from '@/types/game';

interface SaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: LeadFormData) => void;
  levelTitle?: string;
}

const validateEmail = (email: string): string | undefined => {
  if (!email.trim()) return 'Email is required to save your progress.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return 'Please enter a valid email address.';
  return undefined;
};

export const SaveModal = ({
  isOpen,
  onClose,
  onSave,
  levelTitle = 'Level 2',
}: SaveModalProps) => {
  const [formData, setFormData] = useState<LeadFormData>({ email: '', name: '' });
  const [errors, setErrors] = useState<LeadFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => emailRef.current?.focus(), 350);
    } else {
      setFormData({ email: '', name: '' });
      setErrors({});
      setIsSuccess(false);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async () => {
    const emailError = validateEmail(formData.email);
    if (emailError) {
      setErrors({ email: emailError });
      emailRef.current?.focus();
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    await new Promise<void>((resolve) => setTimeout(resolve, 900));
    setIsSubmitting(false);
    setIsSuccess(true);
    onSave(formData);

    setTimeout(() => onClose(), 1800);
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          key="save-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleOverlayClick}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="save-modal-title"
        >
          <motion.div
            key="save-modal-panel"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md relative"
          >
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  key="success-state"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-6"
                >
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-4">
                    <motion.svg
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.1 }}
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M6 16l7 7 13-13"
                        stroke="#22c55e"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.4, delay: 0.15 }}
                      />
                    </motion.svg>
                  </div>
                  <p className="text-[#0F172A] font-bold text-xl mb-1">
                    Progress saved!
                  </p>
                  <p className="text-slate-500 text-sm">
                    Check your inbox for your Level 3 link.
                  </p>
                </motion.div>
              ) : (
                <motion.div key="form-state" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 transition-colors p-1 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400"
                  >
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <path
                        d="M1 1l16 16M17 1L1 17"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>

                  <div className="mb-7">
                    <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                      <span aria-hidden="true">🏆</span>
                      {levelTitle} Complete
                    </div>
                    <h2
                      id="save-modal-title"
                      className="text-2xl font-bold text-[#0F172A] leading-tight"
                    >
                      Save your progress
                    </h2>
                    <p className="text-slate-500 mt-2 text-sm leading-relaxed">
                      Drop your email and we will send you a link to pick up
                      exactly where you left off — plus your Level 3 unlock.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <div>
                      <label
                        htmlFor="save-modal-name"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Your name{' '}
                        <span className="text-slate-400 font-normal">(optional)</span>
                      </label>
                      <input
                        id="save-modal-name"
                        type="text"
                        autoComplete="given-name"
                        value={formData.name ?? ''}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder="e.g. Sarah"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-[#0F172A] placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#004AAD] focus:border-transparent transition-shadow"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="save-modal-email"
                        className="block text-sm font-medium text-[#0F172A] mb-1.5"
                      >
                        Email address
                      </label>
                      <input
                        ref={emailRef}
                        id="save-modal-email"
                        type="email"
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors({});
                        }}
                        placeholder="you@example.com"
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        aria-invalid={!!errors.email}
                        className={`w-full px-4 py-3 rounded-xl border text-[#0F172A] placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-shadow ${
                          errors.email
                            ? 'border-red-400 focus:ring-red-400 bg-red-50'
                            : 'border-slate-200 focus:ring-[#004AAD]'
                        }`}
                      />
                      <AnimatePresence>
                        {errors.email && (
                          <motion.p
                            id="email-error"
                            role="alert"
                            key="email-error"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="text-red-500 text-xs mt-1.5 font-medium overflow-hidden"
                          >
                            {errors.email}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      isLoading={isSubmitting}
                      onClick={handleSubmit}
                    >
                      Save & Unlock Level 3
                    </Button>

                    <button
                      type="button"
                      onClick={onClose}
                      className="text-sm text-slate-500 hover:text-[#004AAD] text-center transition-colors py-1 focus-visible:outline-none focus-visible:underline"
                    >
                      Keep playing without saving
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
