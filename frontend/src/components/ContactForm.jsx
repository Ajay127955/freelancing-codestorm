import React, { useState } from 'react';
import { Send, Loader, CheckCircle, AlertTriangle, X } from 'lucide-react';
import api from '../api/axios';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [toast, setToast] = useState(null); // { type: 'success' | 'error', message: string }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      showToast('error', 'Please fill in all required fields.');
      return;
    }

    setLoading(true);
    setSuccess(false);

    try {
      const response = await api.post('/contact/', formData);
      setSuccess(true);
      showToast('success', response.data.message || 'Message submitted successfully!');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.error || 'Failed to submit message. Please try again.';
      showToast('error', errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glassmorphism p-8 md:p-12 rounded-xl border border-white/[0.06] shadow-2xl relative">
      <h3 className="text-2xl font-bold font-display text-white mb-2">Send us a message</h3>
      <p className="text-sm text-gray-400 mb-10">
        Have a project idea? Fill out the form and our team will get back to you within 24 hours.
      </p>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Name (Floating Label) */}
        <div className="relative">
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder=" "
            disabled={loading}
            className="peer w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder-transparent text-sm focus:outline-none focus:border-brand-blue transition-colors"
          />
          <label
            htmlFor="name"
            className="absolute left-0 top-3 text-sm text-gray-500 pointer-events-none transition-all duration-300 origin-[0_0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-5 peer-focus:scale-75 peer-focus:text-brand-cyan peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-75"
          >
            Name
          </label>
        </div>

        {/* Email (Floating Label) */}
        <div className="relative">
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder=" "
            disabled={loading}
            className="peer w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder-transparent text-sm focus:outline-none focus:border-brand-blue transition-colors"
          />
          <label
            htmlFor="email"
            className="absolute left-0 top-3 text-sm text-gray-500 pointer-events-none transition-all duration-300 origin-[0_0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-5 peer-focus:scale-75 peer-focus:text-brand-cyan peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-75"
          >
            Email Address
          </label>
        </div>

        {/* Message (Floating Label) */}
        <div className="relative">
          <textarea
            id="message"
            name="message"
            required
            rows="4"
            value={formData.message}
            onChange={handleChange}
            placeholder=" "
            disabled={loading}
            className="peer w-full px-0 py-3 bg-transparent border-b border-white/10 text-white placeholder-transparent text-sm focus:outline-none focus:border-brand-blue transition-colors resize-none"
          />
          <label
            htmlFor="message"
            className="absolute left-0 top-3 text-sm text-gray-500 pointer-events-none transition-all duration-300 origin-[0_0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-5 peer-focus:scale-75 peer-focus:text-brand-cyan peer-[:not(:placeholder-shown)]:-translate-y-5 peer-[:not(:placeholder-shown)]:scale-75"
          >
            Tell us about your project...
          </label>
        </div>

        {/* Submit button with loading / checkmark transitions */}
        <button
          type="submit"
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 mt-6 px-6 py-4 rounded-lg bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-brand-blue/30 active:scale-97 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <>
              <Loader className="w-4 h-4 animate-spin" />
              Sending Message...
            </>
          ) : success ? (
            <>
              <CheckCircle className="w-4 h-4 text-emerald-400 fill-emerald-950/20" />
              Sent Successfully
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Message
            </>
          )}
        </button>
      </form>

      {/* Portal Toast Notification - Slide in from bottom right */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-start gap-3 p-4 rounded-xl border shadow-2xl max-w-sm animate-[slideIn_0.35s_cubic-bezier(0.16,1,0.3,1)_forwards] ${
            toast.type === 'success'
              ? 'bg-[#0D1612]/90 border-emerald-500/20 text-emerald-400'
              : 'bg-[#180F11]/90 border-rose-500/20 text-rose-400'
          }`}
          style={{
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
          }}
        >
          {toast.type === 'success' ? (
            <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-5 h-5 flex-shrink-0 mt-0.5" />
          )}
          <div className="flex-grow mr-2">
            <p className="text-xs font-semibold text-white">
              {toast.type === 'success' ? 'Success' : 'Alert'}
            </p>
            <p className="text-xxs text-gray-400 mt-0.5">{toast.message}</p>
          </div>
          <button onClick={() => setToast(null)} className="text-gray-500 hover:text-white">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Embedded SlideIn CSS Animation keyframes for the Toast */}
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(120%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
