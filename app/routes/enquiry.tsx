import type { Route } from "./+types/enquiry";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import {
  FileText,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Briefcase,
  Target,
  ShieldCheck,
  Send
} from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Service Enquiry — Trade Buzz Solution, Delhi-NCR" },
    {
      name: "description",
      content: "Submit an online business enquiry. Access loan consultation, B2B trade logistics sourcing, or on-field marketing contracts across New Delhi, Noida, Gurgaon.",
    },
  ];
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  legalStructure: string;
  turnover: string;
  service: string;
  details: string;
  agreeToTerms: boolean;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  legalStructure?: string;
  turnover?: string;
  service?: string;
  details?: string;
  agreeToTerms?: string;
}

export default function Enquiry() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get("service") || "";

  const [formData, setFormData] = useState<FormState>({
    fullName: "",
    phone: "",
    email: "",
    legalStructure: "",
    turnover: "",
    service: initialService,
    details: "",
    agreeToTerms: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Sync route param if it changes dynamically
  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  const validateField = (name: keyof FormState, value: any): string | undefined => {
    if (name === "fullName") {
      if (typeof value === "string" && !value.trim()) return "Full name is required.";
      if (typeof value === "string" && value.trim().length < 3) return "Name must be at least 3 characters.";
    }
    if (name === "phone") {
      if (typeof value === "string" && !value.trim()) return "Phone number is required.";
      if (typeof value === "string" && !/^\+?[0-9\s-]{10,15}$/.test(value)) return "Please enter a valid phone number (10-12 digits).";
    }
    if (name === "email") {
      if (typeof value === "string" && !value.trim()) return "Email address is required.";
      if (typeof value === "string" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address.";
    }
    if (name === "legalStructure") {
      if (!value) return "Please select your legal structure.";
    }
    if (name === "turnover") {
      if (!value) return "Please select your annual turnover range.";
    }
    if (name === "service") {
      if (!value) return "Please select the primary service needed.";
    }
    if (name === "agreeToTerms") {
      if (!value) return "You must agree to allow us to review your business details.";
    }
    return undefined;
  };

  const handleBlur = (field: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const error = validateField(field, formData[field]);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === "checkbox" ? (e.target as HTMLInputElement).checked : value;
    
    setFormData((prev) => ({ ...prev, [name]: val }));
    
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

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
      const firstInvalidKey = Object.keys(newErrors)[0];
      const element = document.getElementById(firstInvalidKey);
      if (element) element.focus();
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        legalStructure: "",
        turnover: "",
        service: "",
        details: "",
        agreeToTerms: false,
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
            B2B Enquiry Desk
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto font-light text-sm sm:text-base">
            Initiate loan verification, logistics sourcing, or a contracting query. Submit the form below to get started.
          </p>
        </div>
      </section>

      {/* Form Container Section */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-12">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-slate-200 shadow-2xl space-y-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-50 border border-[#FF5B00]/10 flex items-center justify-center text-[#FF5B00] shrink-0 shadow-inner">
                <FileText size={20} />
              </div>
              <div>
                <h3 className="text-slate-900 font-bold text-base tracking-wide">Business Information Form</h3>
                <span className="text-xs text-slate-500 font-light">All fields marked with * are required.</span>
              </div>
            </div>
            <div className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-600 px-3 py-1 rounded-full text-xs font-semibold border border-emerald-500/10 shrink-0">
              <ShieldCheck size={12} /> Verified SSL Intake
            </div>
          </div>

          {submitSuccess ? (
            <div className="bg-emerald-50 border border-emerald-250/50 rounded-2xl p-8 text-center space-y-6 animate-fade-in">
              <CheckCircle2 size={56} className="text-emerald-500 mx-auto" />
              <div className="space-y-3">
                <h3 className="text-slate-900 font-bold text-xl font-serif">Enquiry Filed Successfully</h3>
                <p className="text-slate-600 text-sm font-light leading-relaxed max-w-md mx-auto">
                  Thank you for submitting your details. Our verification representative will run standard checks against our network and reach out within 24 operational hours.
                </p>
              </div>
              <button
                onClick={() => setSubmitSuccess(false)}
                className="px-8 py-3 rounded-full bg-[#FF5B00] hover:bg-[#E05000] text-white font-bold text-sm shadow transition-colors"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {/* Field group: Personal / Promoter details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="fullName" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Promoter / Full Name <span className="text-[#FF5B00]">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    onBlur={() => handleBlur("fullName")}
                    placeholder="e.g. R. Dwivedi"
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

                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Contact Phone Number <span className="text-[#FF5B00]">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={() => handleBlur("phone")}
                    placeholder="e.g. +91 8047819986"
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
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Corporate Email Address <span className="text-[#FF5B00]">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={() => handleBlur("email")}
                  placeholder="contact@company.com"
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

              {/* Legal Structure and Turnover row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Legal Structure */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="legalStructure" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Legal Structure <span className="text-[#FF5B00]">*</span>
                  </label>
                  <select
                    id="legalStructure"
                    name="legalStructure"
                    value={formData.legalStructure}
                    onChange={handleChange}
                    onBlur={() => handleBlur("legalStructure")}
                    required
                    className={`w-full min-h-[48px] bg-slate-50 border rounded-xl px-4 text-sm text-slate-800 focus:outline-none transition-all appearance-none cursor-pointer ${
                      touched.legalStructure && errors.legalStructure
                        ? "border-red-500/60 focus:border-red-500"
                        : "border-slate-200 focus:border-[#FF5B00]"
                    }`}
                  >
                    <option value="">Select structure...</option>
                    <option value="partnership">Partnership Firm</option>
                    <option value="proprietorship">Sole Proprietorship</option>
                    <option value="pvt_ltd">Private Limited Company</option>
                    <option value="other">Other Status</option>
                  </select>
                  {touched.legalStructure && errors.legalStructure && (
                    <span className="text-red-500 text-xs font-medium flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.legalStructure}
                    </span>
                  )}
                </div>

                {/* Annual Turnover range */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="turnover" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Annual Turnover Range <span className="text-[#FF5B00]">*</span>
                  </label>
                  <select
                    id="turnover"
                    name="turnover"
                    value={formData.turnover}
                    onChange={handleChange}
                    onBlur={() => handleBlur("turnover")}
                    required
                    className={`w-full min-h-[48px] bg-slate-50 border rounded-xl px-4 text-sm text-slate-800 focus:outline-none transition-all appearance-none cursor-pointer ${
                      touched.turnover && errors.turnover
                        ? "border-red-500/60 focus:border-red-500"
                        : "border-slate-200 focus:border-[#FF5B00]"
                    }`}
                  >
                    <option value="">Select turnover...</option>
                    <option value="under_40l">Under ₹40 Lakh</option>
                    <option value="target_40l_1_5cr">₹40 Lakh – ₹1.5 Crore (Core Tier)</option>
                    <option value="over_1_5cr">Over ₹1.5 Crore</option>
                  </select>
                  {touched.turnover && errors.turnover && (
                    <span className="text-red-500 text-xs font-medium flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.turnover}
                    </span>
                  )}
                </div>
              </div>

              {/* Service Requested */}
              <div className="flex flex-col gap-2">
                <label htmlFor="service" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Primary Service Requested <span className="text-[#FF5B00]">*</span>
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
                  <option value="">Select a service capability...</option>
                  <option value="financial">Loan & Financial Services (MSME & Corporate)</option>
                  <option value="trade">B2B Trade Services (Sourcing & Logistics)</option>
                  <option value="marketing">General Contracting & Field Marketing</option>
                </select>
                {touched.service && errors.service && (
                  <span className="text-red-500 text-xs font-medium flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.service}
                  </span>
                )}
              </div>

              {/* Details of Query */}
              <div className="flex flex-col gap-2">
                <label htmlFor="details" className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Detail your Requirements / Expected Funding Volume
                </label>
                <textarea
                  id="details"
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Outline expected loan amount, timeline limits, supplier product categories, or marketing activation locations..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:border-[#FF5B00] transition-all resize-y"
                ></textarea>
              </div>

              {/* Consent checkbox */}
              <div className="flex flex-col gap-2">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="agreeToTerms"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                    onBlur={() => handleBlur("agreeToTerms")}
                    required
                    className="mt-1 accent-[#FF5B00] w-4 h-4 cursor-pointer"
                  />
                  <label htmlFor="agreeToTerms" className="text-xs text-slate-500 font-light leading-relaxed cursor-pointer select-none">
                    I authorize Trade Buzz Solution to review these business details and contact me via phone, email, or WhatsApp. I acknowledge that the initial consultation is free. <span className="text-[#FF5B00]">*</span>
                  </label>
                </div>
                {touched.agreeToTerms && errors.agreeToTerms && (
                  <span className="text-red-500 text-xs font-medium flex items-center gap-1 mt-1">
                    <AlertCircle size={12} /> {errors.agreeToTerms}
                  </span>
                )}
              </div>

              {/* Submit button */}
              <div className="pt-4 border-t border-slate-100">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-full bg-[#FF5B00] hover:bg-[#E05000] text-white font-bold text-base shadow-lg shadow-orange-500/10 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99] transition-all duration-200"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Processing Files...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>File Business Enquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
