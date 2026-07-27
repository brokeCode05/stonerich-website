'use client';

import { useState, FormEvent } from 'react';
import { Send, Paperclip, CheckCircle } from 'lucide-react';
import Button from '@/components/ui/Button';
import { COMPANY } from '@/lib/constants';

interface FormData {
  name: string;
  phone: string;
  email: string;
  projectLocation: string;
  projectType: string;
  material: string;
  estimatedArea: string;
  budget: string;
  timeline: string;
  message: string;
  attachment: File | null;
}

const initialFormData: FormData = {
  name: '',
  phone: '',
  email: '',
  projectLocation: '',
  projectType: '',
  material: '',
  estimatedArea: '',
  budget: '',
  timeline: '',
  message: '',
  attachment: null,
};

const projectTypes = [
  'Residential',
  'Commercial',
  'Industrial',
  'Renovation',
  'New Construction',
  'Landscaping',
  'Other',
];

const materials = [
  'Granite',
  'Marble',
  'Quartz',
  'Solid Surface',
  'Sintered Stone',
  'Natural Stone',
  'Slate',
  'Pebbles',
  'Concrete Pavers',
  'Not Sure',
];

const timelines = [
  'ASAP',
  'Within 1 Month',
  'Within 3 Months',
  'Within 6 Months',
  'Not Sure',
];

export default function QuoteForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email format';
    if (!formData.projectLocation.trim()) newErrors.projectLocation = 'Project location is required';
    if (!formData.projectType) newErrors.projectType = 'Please select a project type';
    if (!formData.material) newErrors.material = 'Please select a material';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;    // Build the email body
      const body = [
        `Name: ${formData.name}`,
        `Phone: ${formData.phone}`,
        `Email: ${formData.email}`,
        `Project Location: ${formData.projectLocation}`,
        `Project Type: ${formData.projectType}`,
        `Material: ${formData.material}`,
        `Estimated Area: ${formData.estimatedArea}`,
        `Budget: ${formData.budget}`,
        `Timeline: ${formData.timeline}`,
        `Message: ${formData.message}`,
      ].join('\n');

    // Submit via mailto (replace with API endpoint when backend is ready)
    if (COMPANY.email && COMPANY.email !== 'Content Required') {
      window.location.href = `mailto:${COMPANY.email}?subject=Quote Request - ${formData.projectType}&body=${encodeURIComponent(body)}`;
    }

    setSubmitted(true);
  };

  const updateField = (field: keyof FormData, value: string | File | null) => {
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
          Quote Request Submitted
        </h2>
        <p className="text-gray-600 max-w-md mx-auto mb-8">
          Thank you! Your quote request has been sent. Our team will review
          your requirements and get back to you promptly.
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
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">
            Full Name <span className="text-deep-red">*</span>
          </label>
          <input
            id="name"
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

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
            Phone Number <span className="text-deep-red">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            className={`w-full px-4 py-3 rounded-md border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 ${
              errors.phone ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
            }`}
            placeholder="0917 XXX XXXX"
          />
          {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
            Email Address <span className="text-deep-red">*</span>
          </label>
          <input
            id="email"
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

        {/* Project Location */}
        <div>
          <label htmlFor="projectLocation" className="block text-sm font-medium text-gray-700 mb-1.5">
            Project Location <span className="text-deep-red">*</span>
          </label>
          <input
            id="projectLocation"
            type="text"
            value={formData.projectLocation}
            onChange={(e) => updateField('projectLocation', e.target.value)}
            className={`w-full px-4 py-3 rounded-md border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 ${
              errors.projectLocation ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
            }`}
            placeholder="City, Province"
          />
          {errors.projectLocation && <p className="text-xs text-red-500 mt-1">{errors.projectLocation}</p>}
        </div>

        {/* Project Type */}
        <div>
          <label htmlFor="projectType" className="block text-sm font-medium text-gray-700 mb-1.5">
            Project Type <span className="text-deep-red">*</span>
          </label>
          <select
            id="projectType"
            value={formData.projectType}
            onChange={(e) => updateField('projectType', e.target.value)}
            className={`w-full px-4 py-3 rounded-md border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 ${
              errors.projectType ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <option value="">Select project type</option>
            {projectTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          {errors.projectType && <p className="text-xs text-red-500 mt-1">{errors.projectType}</p>}
        </div>

        {/* Material Needed */}
        <div>
          <label htmlFor="material" className="block text-sm font-medium text-gray-700 mb-1.5">
            Material Needed <span className="text-deep-red">*</span>
          </label>
          <select
            id="material"
            value={formData.material}
            onChange={(e) => updateField('material', e.target.value)}
            className={`w-full px-4 py-3 rounded-md border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 ${
              errors.material ? 'border-red-500' : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <option value="">Select material</option>
            {materials.map((mat) => (
              <option key={mat} value={mat}>{mat}</option>
            ))}
          </select>
          {errors.material && <p className="text-xs text-red-500 mt-1">{errors.material}</p>}
        </div>

        {/* Estimated Area */}
        <div>
          <label htmlFor="estimatedArea" className="block text-sm font-medium text-gray-700 mb-1.5">
            Estimated Area (sqm)
          </label>
          <input
            id="estimatedArea"
            type="text"
            value={formData.estimatedArea}
            onChange={(e) => updateField('estimatedArea', e.target.value)}
            className="w-full px-4 py-3 rounded-md border border-gray-200 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 hover:border-gray-300"
            placeholder="e.g., 50 sqm"
          />
        </div>

        {/* Budget */}
        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1.5">
            Budget Range
          </label>
          <select
            id="budget"
            value={formData.budget}
            onChange={(e) => updateField('budget', e.target.value)}
            className="w-full px-4 py-3 rounded-md border border-gray-200 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 hover:border-gray-300"
          >
            <option value="">Select budget range</option>
            <option value="Under ₱50,000">Under ₱50,000</option>
            <option value="₱50,000 - ₱100,000">₱50,000 - ₱100,000</option>
            <option value="₱100,000 - ₱500,000">₱100,000 - ₱500,000</option>
            <option value="₱500,000 - ₱1,000,000">₱500,000 - ₱1,000,000</option>
            <option value="Over ₱1,000,000">Over ₱1,000,000</option>
            <option value="Not Sure">Not Sure</option>
          </select>
        </div>

        {/* Timeline */}
        <div>
          <label htmlFor="timeline" className="block text-sm font-medium text-gray-700 mb-1.5">
            Project Timeline
          </label>
          <select
            id="timeline"
            value={formData.timeline}
            onChange={(e) => updateField('timeline', e.target.value)}
            className="w-full px-4 py-3 rounded-md border border-gray-200 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 hover:border-gray-300"
          >
            <option value="">Select timeline</option>
            {timelines.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">
          Additional Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={formData.message}
          onChange={(e) => updateField('message', e.target.value)}
          className="w-full px-4 py-3 rounded-md border border-gray-200 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-deep-red/20 hover:border-gray-300 resize-y"
          placeholder="Tell us more about your project requirements..."
        />
      </div>

      {/* File Upload */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Attachment (Floor Plan, Design, Reference Image)
        </label>
        <div className="border-2 border-dashed border-gray-200 rounded-md p-6 text-center hover:border-deep-red/30 transition-colors">
          <Paperclip size={24} className="mx-auto mb-2 text-gray-400" />
          <p className="text-sm text-gray-500 mb-1">
            Drop a file here or click to browse
          </p>
          <p className="text-xs text-gray-400">
            PDF, JPG, PNG (max 10MB)
          </p>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            className="hidden"
            id="attachment"
            onChange={(e) => updateField('attachment', e.target.files?.[0] || null)}
          />
          <label
            htmlFor="attachment"
            className="inline-block mt-3 px-4 py-2 text-sm font-medium text-deep-red border border-deep-red rounded-md cursor-pointer hover:bg-deep-red hover:text-white transition-colors"
          >
            Choose File
          </label>
        </div>
        {formData.attachment && (
          <p className="text-xs text-gray-500 mt-2">
            Selected: {formData.attachment.name}
          </p>
        )}
      </div>

      {/* Submit */}
      <div className="pt-4">
        <p className="text-xs text-gray-400 mb-4">
          Fields marked with <span className="text-deep-red">*</span> are required.
          By submitting, you agree to be contacted regarding your quote request.
        </p>
        <Button type="submit" size="lg" className="gap-2">
          <Send size={18} />
          Submit Quote Request
        </Button>
      </div>
    </form>
  );
}
