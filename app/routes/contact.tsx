import type { Route } from "./+types/contact";
import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  ShieldCheck,
  Send,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Contact Us — Trade Buzz Solution, New Delhi" },
    {
      name: "description",
      content: "Get in touch with Trade Buzz Solution. Call R. Dwivedi at +91-80478-19986, visit our Delhi office, or submit our online contact form for MSME loans and B2B trade.",
    },
  ];
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  service?: string;
  message?: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormState>({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Validate single field
  const validateField = (name: keyof FormState, value: string): string | undefined => {
    if (name === "fullName") {
      if (!value.trim()) return "Full name is required.";
      if (value.trim().length < 3) return "Name must be at least 3 characters.";
    }
    if (name === "phone") {
      if (!value.trim()) return "Phone number is required.";
      if (!/^\+?[0-9\s-]{10,15}$/.test(value)) return "Please enter a valid phone number (10-12 digits).";
    }
    if (name === "email") {
      if (!value.trim()) return "Email address is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address.";
    }
    if (name === "service") {
      if (!value) return "Please select a service capability.";
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Clear error dynamically on input as requested in guidelines
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Mark all as touched
    const newTouched: Record<string, boolean> = {};
    const newErrors: FormErrors = {};
    
    (Object.keys(formData) as Array<keyof FormState>).forEach((field) => {
      newTouched[field] = true;
      const err = validateField(field, formData[field]);
      if (err) newErrors[field] = err;
    });

    setTouched(newTouched);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      // Focus on first invalid field
      const firstInvalidKey = Object.keys(newErrors)[0];
      const element = document.getElementById(firstInvalidKey);
      if (element) element.focus();
      return;
    }

    setIsSubmitting(true);

    // Simulate API request submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Reset form
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        service: "",
        message: "",
      });
      setTouched({});
    }, 1500);
  };

  return (
    <div className="pb-24 bg-grid-pattern">
      {/* Page Header */}
      <section className="relative pt-16 pb-12 text-center bg-cream-hero">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight leading-tight mb-4">
            Contact Us
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto font-light text-sm sm:text-base">
            Have questions? Get in touch with our team. We're here to help you navigate finance and trade in Delhi-NCR.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact info cards & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6">
              <h2 className="font-serif text-slate-900 font-bold text-2xl border-b border-slate-100 pb-4">
                Corporate Directory
              </h2>

              <div className="space-y-6 text-sm">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 border border-[#FF5B00]/10 flex items-center justify-center text-[#FF5B00] shrink-0 shadow-inner">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-bold tracking-wide">Phone Directory</h4>
                    <p className="text-slate-600 mt-1">
                      <a href="tel:+918047819986" className="hover:text-[#FF5B00] font-semibold block transition-colors">
                        +91-80478-19986
                      </a>
                      <a href="tel:+918047806747" className="hover:text-[#FF5B00] font-semibold block transition-colors">
                        +91-80478-06747
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 border border-[#FF5B00]/10 flex items-center justify-center text-[#FF5B00] shrink-0 shadow-inner">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-bold tracking-wide">Email Queries</h4>
                    <p className="text-slate-600 mt-1">
                      <a href="mailto:info@tradebuzzsolution.com" className="hover:text-[#FF5B00] font-semibold transition-colors">
                        info@tradebuzzsolution.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 border border-[#FF5B00]/10 flex items-center justify-center text-[#FF5B00] shrink-0 shadow-inner">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-bold tracking-wide">Business Hours</h4>
                    <p className="text-slate-600 mt-1 font-light leading-relaxed">
                      Mon – Sat: 10:00 AM – 7:00 PM <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 border border-[#FF5B00]/10 flex items-center justify-center text-[#FF5B00] shrink-0 shadow-inner">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-slate-900 font-bold tracking-wide">Delhi-NCR Headquarters</h4>
                    <p className="text-slate-600 mt-1 font-light leading-relaxed">
                      Trade Buzz Solution <br />
                      New Delhi, Delhi, India
                    </p>
                  </div>
                </div>
              </div>

              {/* WhatsApp direct chat link button */}
              <div className="pt-4 border-t border-slate-100">
                <a
                  href="https://wa.me/918047819986?text=Hello%20Trade%20Buzz%20Solution,%20I%20would%20like%20to%20discuss%20our%20requirements."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm shadow hover:scale-[1.01] active:scale-[0.99] transition-all"
                >
                  <MessageSquare size={16} />
                  <span>Start WhatsApp Chat</span>
                </a>
              </div>
            </div>

            {/* Google Maps Embed Placeholder styled beautifully */}
            <div className="bg-white rounded-3xl p-4 border border-slate-200 overflow-hidden shadow-xl space-y-4">
              <div className="relative h-64 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center overflow-hidden">
                {/* SVG Mockup Map representation */}
                <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-orange-500 via-transparent to-transparent"></div>
                <svg className="absolute inset-0 w-full h-full text-slate-300" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 0,50 L 500,80 M 0,150 L 500,120 M 100,0 L 80,300 M 350,0 L 400,300" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
                  <circle cx="240" cy="110" r="8" fill="#FF5B00" />
                  <circle cx="240" cy="110" r="16" stroke="#FF5B00" strokeWidth="2" fill="none" className="animate-ping" />
                </svg>
                <div className="relative z-10 text-center p-6 space-y-2">
                  <MapPin size={32} className="text-[#FF5B00] mx-auto" />
                  <h4 className="text-slate-900 font-bold text-sm tracking-wide">New Delhi, Delhi, India</h4>
                  <p className="text-slate-400 text-xs font-light max-w-xs mx-auto">
                    Interactive Google Maps frame will load here dynamically based on physical business coordinates.
                  </p>
                </div>
              </div>
              <p className="text-slate-500 text-xs font-light text-center px-4 leading-relaxed">
                📍 Location hub serves Connaught Place, South Delhi, Noida, Gurgaon, and adjoining NCR corridors.
              </p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-xl space-y-6">
              <div className="space-y-2">
                <h2 className="font-serif text-slate-900 font-bold text-2xl">
                  Quick Query Intake
                </h2>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[11px] font-semibold bg-orange-50 text-[#FF5B00] border border-[#FF5B00]/10">
                  <ShieldCheck size={12} className="text-[#FF5B00]" />
                  <span>Free Consultation — No Commitment Required</span>
                </div>
              </div>

              {submitSuccess ? (
                <div className="bg-emerald-50 border border-emerald-250/50 rounded-2xl p-6 text-center space-y-4 animate-fade-in">
                  <CheckCircle2 size={48} className="text-emerald-500 mx-auto" />
                  <div className="space-y-2">
                    <h3 className="text-slate-900 font-bold text-lg font-serif">Message Received Successfully</h3>
                    <p className="text-slate-600 text-sm font-light leading-relaxed max-w-md mx-auto">
                      Thank you for contacting Trade Buzz Solution. CEO R. Dwivedi or our senior desk executive will review your enquiry and connect with you shortly.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-6 py-2 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {/* Name field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="fullName" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Full Name <span className="text-[#FF5B00]">*</span>
                    </label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      onBlur={() => handleBlur("fullName")}
                      placeholder="e.g. Rakesh Kumar"
                      required
                      autoComplete="name"
                      className={`w-full min-h-[48px] bg-slate-50 border rounded-xl px-4 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all ${
                        touched.fullName && errors.fullName
                          ? "border-red-500/60 focus:border-red-500"
                          : "border-slate-200 focus:border-[#FF5B00]"
                      }`}
                    />
                    {touched.fullName && errors.fullName && (
                      <span className="text-red-500 text-xs font-medium flex items-center gap-1">
                        <AlertCircle size={12} /> {errors.fullName}
                      </span>
                    )}
                  </div>

                  {/* Phone and Email row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Phone */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="phone" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Phone Number <span className="text-[#FF5B00]">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onBlur={() => handleBlur("phone")}
                        placeholder="e.g. +91 9876543210"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        className={`w-full min-h-[48px] bg-slate-50 border rounded-xl px-4 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all ${
                          touched.phone && errors.phone
                            ? "border-red-500/60 focus:border-red-500"
                            : "border-slate-200 focus:border-[#FF5B00]"
                        }`}
                      />
                      {touched.phone && errors.phone && (
                        <span className="text-red-500 text-xs font-medium flex items-center gap-1">
                          <AlertCircle size={12} /> {errors.phone}
                        </span>
                      )}
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Email Address <span className="text-[#FF5B00]">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={() => handleBlur("email")}
                        placeholder="name@company.com"
                        required
                        autoComplete="email"
                        inputMode="email"
                        className={`w-full min-h-[48px] bg-slate-50 border rounded-xl px-4 text-sm text-slate-800 placeholder-slate-400 focus:outline-none transition-all ${
                          touched.email && errors.email
                            ? "border-red-500/60 focus:border-red-500"
                            : "border-slate-200 focus:border-[#FF5B00]"
                        }`}
                      />
                      {touched.email && errors.email && (
                        <span className="text-red-500 text-xs font-medium flex items-center gap-1">
                          <AlertCircle size={12} /> {errors.email}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Service Needed dropdown */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="service" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Service Needed <span className="text-[#FF5B00]">*</span>
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      onBlur={() => handleBlur("service")}
                      required
                      className={`w-full min-h-[48px] bg-slate-50 border rounded-xl px-4 text-sm text-slate-800 focus:outline-none transition-all appearance-none cursor-pointer ${
                        touched.service && errors.service
                          ? "border-red-500/60 focus:border-red-500"
                          : "border-slate-200 focus:border-[#FF5B00]"
                      }`}
                    >
                      <option value="">Select a capability...</option>
                      <option value="financial">Loan & Financial Services</option>
                      <option value="trade">B2B Trade Services</option>
                      <option value="marketing">General Contracting & Field Marketing</option>
                      <option value="other">Other Consultations</option>
                    </select>
                    {touched.service && errors.service && (
                      <span className="text-red-500 text-xs font-medium flex items-center gap-1">
                        <AlertCircle size={12} /> {errors.service}
                      </span>
                    )}
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="message" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Your Message / Requirement Details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onBlur={() => handleBlur("message")}
                      rows={5}
                      placeholder="Outline your loan amount requirements, sourcing parameters, or sales field location..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:border-[#FF5B00] transition-all resize-y"
                    ></textarea>
                  </div>

                  {/* Submit button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-[#FF5B00] hover:bg-[#E05000] text-white font-bold text-base shadow-lg shadow-orange-500/10 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Sending File...</span>
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          <span>Submit Query</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
