'use client';

import { useState, FormEvent } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { COMPANY } from '@/lib/constants';

interface FormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const initialFormData: FormData = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `Subject: ${formData.subject}`,
      `Message: ${formData.message}`,
    ].join('\n');

    if (COMPANY.email && COMPANY.email !== 'Content Required') {
      window.location.href = `mailto:${COMPANY.email}?subject=Contact: ${formData.subject}&body=${encodeURIComponent(body)}`;
    }

    setSubmitted(true);
  };

  const updateField = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 rounded-full bg-deep-red/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={32} className="text-deep-red" />
        </div>
        <h2 className="font-heading text-2xl font-bold text-gray-900 mb-3">
          Message Sent
        </h2>
        <p className="text-gray-600 max-w-md mx-auto mb-8">
          Thank you for reaching out! Your message has been received. We will
          get back to you as soon as possible.
        </p>
        <Button
          href="/"
          variant="secondary"
        >
          Return to Home
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Name */}
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1.5">
            Full Name <span className="text-deep-red">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            value={formData.name}
            onChange={(e) => updateField('name', e.target.value)}
            className={`w-full px-4 py-3 rounded-md border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 ${
              errors.name ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
            }`}
            placeholder="Juan Dela Cruz"
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1.5">
            Email Address <span className="text-deep-red">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            value={formData.email}
            onChange={(e) => updateField('email', e.target.value)}
            className={`w-full px-4 py-3 rounded-md border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 ${
              errors.email ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
            }`}
            placeholder="email@example.com"
          />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700 mb-1.5">
            Phone Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            className="w-full px-4 py-3 rounded-md border border-gray-200 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 hover:border-gray-300"
            placeholder="0917 XXX XXXX"
          />
        </div>

        {/* Subject */}
        <div>
          <label htmlFor="contact-subject" className="block text-sm font-medium text-gray-700 mb-1.5">
            Subject <span className="text-deep-red">*</span>
          </label>
          <input
            id="contact-subject"
            type="text"
            value={formData.subject}
            onChange={(e) => updateField('subject', e.target.value)}
            className={`w-full px-4 py-3 rounded-md border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 ${
              errors.subject ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
            }`}
            placeholder="How can we help you?"
          />
          {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1.5">
          Message <span className="text-deep-red">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={6}
          value={formData.message}
          onChange={(e) => updateField('message', e.target.value)}
          className={`w-full px-4 py-3 rounded-md border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 resize-y ${
            errors.message ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
          }`}
          placeholder="Tell us more about your inquiry..."
        />
        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
      </div>

      {/* Submit */}
      <div className="pt-2">
        <p className="text-xs text-gray-400 mb-4">
          Fields marked with <span className="text-deep-red">*</span> are required.
          By submitting, you agree to be contacted regarding your inquiry.
        </p>
        <Button type="submit" size="lg" className="gap-2">
          <Send size={18} />
          Send Message
        </Button>
      </div>
    </form>
  );
}
