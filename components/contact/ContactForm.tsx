'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: '', email: '', subject: '', message: '' });

    setTimeout(() => setIsSuccess(false), 5000);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-[#0A1628] mb-1.5">
          Full Name
        </label>
        <input
          id="contact-name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
          className={`w-full px-4 py-3 rounded-xl border text-[#0A1628] placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-shadow ${
            errors.name ? 'border-red-400 focus:ring-red-400' : 'border-slate-200 focus:ring-[#E86B1C]'
          }`}
          placeholder="Your full name"
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-[#0A1628] mb-1.5">
          Email Address
        </label>
        <input
          id="contact-email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
          className={`w-full px-4 py-3 rounded-xl border text-[#0A1628] placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-shadow ${
            errors.email ? 'border-red-400 focus:ring-red-400' : 'border-slate-200 focus:ring-[#E86B1C]'
          }`}
          placeholder="you@example.com"
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="contact-subject" className="block text-sm font-medium text-[#0A1628] mb-1.5">
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          value={formData.subject}
          onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
          className={`w-full px-4 py-3 rounded-xl border text-[#0A1628] placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-shadow ${
            errors.subject ? 'border-red-400 focus:ring-red-400' : 'border-slate-200 focus:ring-[#E86B1C]'
          }`}
          placeholder="What's this about?"
        />
        {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject}</p>}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-[#0A1628] mb-1.5">
          Message
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
          className={`w-full px-4 py-3 rounded-xl border text-[#0A1628] placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:border-transparent transition-shadow resize-none ${
            errors.message ? 'border-red-400 focus:ring-red-400' : 'border-slate-200 focus:ring-[#E86B1C]'
          }`}
          placeholder="How can I help you?"
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
      </div>

      <Button type="submit" variant="primary" size="lg" fullWidth isLoading={isSubmitting}>
        {isSuccess ? '✓ Message Sent!' : 'Send Message'}
      </Button>

      {isSuccess && (
        <p className="text-center text-green-600 text-sm font-medium">
          Thanks for reaching out! I&apos;ll get back to you shortly.
        </p>
      )}
    </form>
  );
}