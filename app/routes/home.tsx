import type { Route } from "./+types/home";
import { NavLink } from "react-router";
import {
  TrendingUp,
  Briefcase,
  Users,
  Compass,
  CheckCircle,
  Phone,
  ArrowRight,
  Shield,
  HelpCircle,
  Star,
  Zap,
  Building,
  Target
} from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Trade Buzz Solution — Loan & B2B Trade Services, Delhi" },
    {
      name: "description",
      content: "Delhi-NCR's trusted partner for business loans, B2B trade facilitation, and on-field marketing. Talk to Trade Buzz Solution today.",
    },
    {
      name: "keywords",
      content: "business loan Delhi, B2B trade services NCR, MSME loan consultant Delhi, corporate loan consultant New Delhi, marketing services Delhi-NCR",
    },
  ];
}

export default function Home() {
  const trustSignals = [
    { text: "GST Registered — Oct 2023", icon: Shield },
    { text: "Partnership Firm, New Delhi", icon: Building },
    { text: "IndiaMART Verified Seller", icon: CheckCircle },
  ];

  const services = [
    {
      title: "Loan & Financial Services",
      desc: "Access corporate loans, MSME financing, and structured financial products tailored for SME growth.",
      hash: "/services#financial",
      icon: TrendingUp,
      image: "/service_finance_loans.png",
      features: ["MSME Loans", "Corporate Financing", "Lender Liaison"],
    },
    {
      title: "B2B Trade Services",
      desc: "Supplier sourcing, wholesale logistics coordination, and operational consulting to expand your distribution network.",
      hash: "/services#trade",
      icon: Briefcase,
      image: "/service_b2b_trade.png",
      features: ["Supplier Sourcing", "Logistics Operations", "Wholesale Solutions"],
    },
    {
      title: "General Contracting & On-Field Marketing",
      desc: "On-ground BD execution, retail marketing, and project execution across NCR without the internal overhead.",
      hash: "/services#marketing",
      icon: Target,
      image: "/service_field_marketing.png",
      features: ["On-field BD Support", "Brand Activations", "NCR Coverage"],
    },
  ];

  const stats = [
    { value: "500+", label: "Clients Supported*", color: "text-[#0C46A0]" },
    { value: "₹10Cr+", label: "Loans Facilitated*", color: "text-[#FF5B00]" },
    { value: "2+ Years", label: "Market Presence", color: "text-[#0C46A0]" },
    { value: "NCR-Wide", label: "Execution Network", color: "text-[#FF5B00]" },
  ];

  const whyChooseUs = [
    {
      title: "Local Expertise",
      desc: "We understand NCR's business landscape, regulatory environment, and market dynamics better than most.",
    },
    {
      title: "End-to-End Support",
      desc: "From loan application to on-field marketing, we handle it all so you can focus on your core business.",
    },
    {
      title: "Partnership-First Approach",
      desc: "We believe in long-term partnerships, not one-time transactions. Your growth is our benchmark.",
    },
    {
      title: "Fast Turnaround",
      desc: "Whether it's a loan query or a trade requirement, we respond quickly and deliver without unnecessary delays.",
    },
    {
      title: "Transparent Process",
      desc: "No hidden fees, no vague promises. You'll always know where things stand.",
    },
  ];

  const testimonials = [
    {
      quote: "Trade Buzz helped us secure a business loan within 3 weeks. Their team handled everything — documentation, lender liaison, and follow-ups. They saved us countless hours.",
      author: "R. Sharma",
      role: "Founder, Apex Metals",
      stars: 5,
    },
    {
      quote: "Their on-ground marketing execution gave us a local presence in Delhi-NCR without the overhead of hiring an in-house team. Responsive, reliable, and highly professional.",
      author: "V. Gupta",
      role: "Director, NCR Packaged Goods",
      stars: 5,
    },
  ];

  return (
    <div className="pb-12 bg-grid-pattern">
      {/* Hero Section */}
      <section className="relative pt-8 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-cream-hero">
        {/* Subtle decorative glow overlay */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-[130px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Text Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold bg-[#FF5B00]/10 text-[#FF5B00] border border-[#FF5B00]/20 backdrop-blur-sm">
                <Zap size={12} className="fill-current text-[#FF5B00]" />
                Your Delhi-NCR Financial & Trade Partner
              </div>
              
              <h1 className="font-serif font-black text-4xl sm:text-5xl md:text-6xl text-slate-900 tracking-tight leading-tight">
                Your Business Growth Partner in Delhi-NCR —{" "}
                <span className="bg-gradient-to-r from-[#0C46A0] to-[#FF5B00] bg-clip-text text-transparent">
                  Finance, Trade & Beyond.
                </span>
              </h1>

              <p className="text-slate-600 text-base sm:text-lg md:text-xl leading-relaxed font-light max-w-2xl">
                Trade Buzz Solution empowers SMEs, traders, and entrepreneurs with smart loan solutions, B2B trade support, and on-ground marketing execution.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
                <NavLink
                  to="/services"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FF5B00] hover:bg-[#E05000] text-white font-bold text-base shadow-lg shadow-orange-500/10 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 text-center interactive-focus"
                >
                  Explore Our Services
                </NavLink>
                <NavLink
                  to="/contact"
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 hover:border-[#FF5B00]/30 font-bold text-base hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 interactive-focus"
                >
                  <span>Talk to an Expert</span>
                  <ArrowRight size={18} className="text-[#FF5B00]" />
                </NavLink>
              </div>
            </div>

            {/* Right Column: Hero Image Showcase */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="bg-white p-2.5 rounded-3xl border border-slate-200 shadow-2xl relative max-w-md w-full overflow-hidden group">
                <img
                  src="/hero_business_growth.png"
                  alt="Trade Buzz business growth corridors"
                  className="rounded-2xl w-full h-auto object-cover group-hover:scale-[1.02] transition-all duration-500"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Trust Bar Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-24 relative z-20">
        <div className="glass-panel rounded-2xl py-6 px-4 md:px-8 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <span className="text-xs uppercase tracking-wider text-[#FF5B00] font-bold font-sans">
              Verified Trust Signals:
            </span>
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
              {trustSignals.map((signal, index) => {
                const Icon = signal.icon;
                return (
                  <div key={index} className="flex items-center gap-2.5 text-sm text-slate-800">
                    <Icon size={16} className="text-[#0C46A0] shrink-0" />
                    <span className="font-semibold">{signal.text}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28">
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-slate-900 mb-4">
            Our Primary Solutions
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto font-light text-sm sm:text-base">
            Tailored services designed to provide Delhi-NCR enterprises with capital access, supply chain facilitation, and market execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="glass-card rounded-3xl overflow-hidden flex flex-col justify-between orange-card-hover bg-white border border-slate-200">
                <div>
                  {/* Service Image banner */}
                  <div className="h-48 overflow-hidden relative border-b border-slate-200">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-orange-50 border border-[#FF5B00]/10 flex items-center justify-center text-[#FF5B00] shadow-inner">
                        <Icon size={20} />
                      </div>
                      <h3 className="font-serif text-slate-900 font-bold text-lg tracking-wide">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-light mb-4">
                      {service.desc}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="border-t border-slate-100 pt-4 mb-4">
                    <div className="flex flex-wrap gap-1.5">
                      {service.features.map((feat, fidx) => (
                        <span key={fidx} className="text-[10px] bg-slate-50 text-[#0C46A0] px-2.5 py-1 rounded-md font-semibold border border-slate-200">
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                  <NavLink
                    to={service.hash}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#FF5B00] hover:text-[#E05000] transition-colors duration-150 interactive-focus group"
                  >
                    <span>Learn More</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </NavLink>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stats Strip Section */}
      <section className="bg-[#F0F6FF] border-y border-[#0C46A0]/10 py-12 mb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-1">
                <span className={`block text-4xl md:text-5xl font-extrabold ${stat.color} font-sans`}>
                  {stat.value}
                </span>
                <span className="block text-xs md:text-sm font-semibold tracking-wide text-slate-600">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-slate-400 text-center mt-6">
            * Estimated figures compiled based on Partnership records and projected portfolio allocation.
          </p>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-[#FF5B00] border border-[#FF5B00]/10">
              Value Proposition
            </div>
            <h2 className="font-serif font-bold text-3xl md:text-4xl text-slate-900 tracking-tight">
              The Trade Buzz Advantage
            </h2>
            <p className="text-slate-600 leading-relaxed font-light text-sm sm:text-base">
              We aren't a bank or a generic consulting firm. We're a hands-on operations and financial partner with deep local roots in the Delhi-NCR business ecosystem.
            </p>
            <div className="pt-4">
              <NavLink
                to="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 hover:text-[#0C46A0] font-semibold text-sm shadow-sm transition-colors interactive-focus"
              >
                <span>Read Our Story</span>
                <ArrowRight size={16} />
              </NavLink>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-4">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:border-[#FF5B00]/20 hover:shadow-md transition-all duration-300 flex gap-4"
              >
                <div className="w-8 h-8 rounded-lg bg-[#FF5B00]/10 flex items-center justify-center shrink-0 text-[#FF5B00] font-bold text-sm">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-slate-900 font-bold text-base mb-1 tracking-wide">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-28">
        <div className="text-center mb-16">
          <h2 className="font-serif font-bold text-3xl md:text-4xl text-slate-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto font-light text-sm sm:text-base">
            Read stories of how we've helped wholesalers, service providers, and startups secure capital and launch NCR activations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 border border-slate-100 shadow-lg shadow-slate-100/50 relative">
              <div className="flex gap-1 mb-4">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#FF5B00] text-[#FF5B00]" />
                ))}
              </div>
              <blockquote className="text-slate-700 font-serif italic text-base leading-relaxed mb-6">
                "{t.quote}"
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0C46A0] to-[#0A3D8A] flex items-center justify-center text-white font-bold text-sm">
                  {t.author[0]}
                </div>
                <div>
                  <cite className="not-italic text-sm font-bold text-slate-900 block">
                    {t.author}
                  </cite>
                  <span className="text-xs text-slate-500">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-slate-400 text-center mt-6">
          * Representative reviews; names abbreviated or modified for client confidentiality.
        </p>
      </section>

      {/* Final CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#FFF9F2] via-[#FFF5EB] to-[#FFFFFF] border border-[#FF5B00]/15 py-16 px-6 md:px-12 text-center shadow-xl">
          
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-serif font-black text-3xl md:text-4xl text-slate-900">
              Ready to grow your business? Let's talk.
            </h2>
            <p className="text-slate-600 font-light text-sm sm:text-base">
              Connect with R. Dwivedi and the Trade Buzz Solution team. We provide a free, no-commitment initial consultation for loan applications and NCR activations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <NavLink
                to="/enquiry"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#FF5B00] hover:bg-[#E05000] text-white font-bold text-base shadow hover:scale-[1.02] active:scale-[0.98] transition-all interactive-focus"
              >
                Get Free Consultation
              </NavLink>
              <a
                href="tel:+918047819986"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#0C46A0] border border-slate-200 font-bold text-base hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 interactive-focus"
              >
                <Phone size={16} />
                <span>Call +91-80478-19986</span>
              </a>
            </div>
            <span className="block text-xs text-slate-500 pt-2">
              Operating hours: Mon – Sat, 10:00 AM – 7:00 PM
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
