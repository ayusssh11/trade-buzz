import type { Route } from "./+types/about";
import { NavLink } from "react-router";
import {
  ShieldCheck,
  Zap,
  Users,
  Compass,
  FileText,
  User,
  Calendar,
  Layers,
  Percent,
  MapPin
} from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About Us — Trade Buzz Solution, Delhi-NCR" },
    {
      name: "description",
      content: "Learn about Trade Buzz Solution, founded in 2023 by R. Dwivedi. We specialize in B2B financial services, MSME financing, trade support, and marketing execution.",
    },
  ];
}

export default function About() {
  const factSheet = [
    { label: "CEO / Promoter", value: "R. Dwivedi", icon: User },
    { label: "Founded", value: "October 2023", icon: Calendar },
    { label: "Legal Status", value: "Partnership Firm", icon: Layers },
    { label: "GST Status", value: "Registered — 07**********1ZC", icon: ShieldCheck },
    { label: "Annual Turnover", value: "₹40 Lakh – ₹1.5 Crore", icon: Percent },
    { label: "Operational Hub", value: "New Delhi, Delhi, India", icon: MapPin },
  ];

  const values = [
    {
      title: "Transparency",
      desc: "No hidden charges, complex clauses, or vague promises. We layout exactly what's required, what the costs are, and what to expect from day one.",
      icon: Compass,
    },
    {
      title: "Speed",
      desc: "In B2B trade and SME financing, timing is everything. We expedite documentation processing and leverage lender liaison channels to deliver answers fast.",
      icon: Zap,
    },
    {
      title: "Partnership",
      desc: "We don't believe in transactional operations. We operate as an extension of your own team, aligning our success directly with your business growth.",
      icon: Users,
    },
  ];

  return (
    <div className="pb-24 bg-grid-pattern">
      {/* Page Header */}
      <section className="relative pt-16 pb-12 text-center bg-cream-hero">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight leading-tight mb-4">
            About Our Company
          </h1>
          <p className="text-[#FF5B00] font-bold tracking-wider uppercase text-xs sm:text-sm max-w-lg mx-auto">
            Connecting Business, Capital & Growth across Delhi-NCR
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-start">
          {/* Left Column: Story & Mission */}
          <div className="lg:col-span-7 space-y-8">
            {/* Story Card */}
            <div className="bg-white rounded-3xl p-8 md:p-10 border border-slate-200 shadow-xl space-y-6">
              <h2 className="font-serif text-slate-950 font-bold text-2xl md:text-3xl border-b border-slate-100 pb-4">
                Our Story
              </h2>
              <p className="text-slate-600 font-light leading-relaxed text-sm sm:text-base">
                Trade Buzz Solution is a Delhi-based business and financial services firm founded in 2023 by R. Dwivedi. We operate at the intersection of finance, trade, and execution — helping businesses across NCR grow faster, access capital, and expand their market presence without building large internal teams.
              </p>
              <p className="text-slate-600 font-light leading-relaxed text-sm sm:text-base">
                Whether you are an SME looking for structured MSME loans, a distributor requiring logistics coordination support, or a retail brand needing ground-level sales activists, Trade Buzz acts as your local, boots-on-the-ground extension.
              </p>
            </div>

            {/* Mission Statement */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-orange-50 to-[#FFF9F2] border border-[#FF5B00]/20 p-8 shadow-md">
              <h2 className="font-serif text-[#FF5B00] font-bold text-xl mb-3">
                Mission Statement
              </h2>
              <blockquote className="text-slate-800 font-serif italic text-base sm:text-lg leading-relaxed">
                "To simplify business growth for SMEs and traders across Delhi-NCR by providing accessible financial solutions, reliable trade support, and hands-on execution — all under one trusted roof."
              </blockquote>
            </div>
          </div>

          {/* Right Column: Fact Sheet */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl space-y-6">
              <h2 className="font-serif text-slate-950 font-bold text-2xl border-b border-slate-100 pb-4 flex items-center gap-2">
                <FileText size={20} className="text-[#0C46A0]" />
                <span>Fact Sheet</span>
              </h2>

              <div className="divide-y divide-slate-100 text-sm">
                {factSheet.map((fact, idx) => {
                  const Icon = fact.icon;
                  return (
                    <div key={idx} className="py-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 text-slate-500 font-light">
                        <Icon size={16} className="text-[#0C46A0] shrink-0" />
                        <span>{fact.label}</span>
                      </div>
                      <span className="font-bold text-slate-850 text-right shrink-0">
                        {fact.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Values Pillars Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl text-slate-900 mb-3">
              Our Core Values
            </h2>
            <p className="text-slate-500 font-light text-sm sm:text-base max-w-md mx-auto">
              Our culture and client operations are built on three essential commitments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, idx) => {
              const Icon = v.icon;
              return (
                <div key={idx} className="glass-card rounded-2xl p-8 border border-slate-200 bg-white orange-card-hover">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 border border-[#FF5B00]/10 flex items-center justify-center text-[#FF5B00] mb-6 shadow-inner">
                    <Icon size={24} />
                  </div>
                  <h3 className="font-serif text-slate-900 font-bold text-xl mb-3 tracking-wide">
                    {v.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed font-light">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to action panel */}
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#FFF9F2] via-[#FFF5EB] to-[#FFFFFF] border border-[#FF5B00]/15 py-16 px-6 md:px-12 text-center shadow-xl mb-12">
          <h2 className="font-serif font-bold text-2xl md:text-3xl text-slate-900 mb-4 relative z-10">
            Want to learn more about how we partner?
          </h2>
          <p className="text-slate-600 font-light text-sm sm:text-base max-w-xl mx-auto mb-8 relative z-10">
            Schedule a free, face-to-face or phone consultation with R. Dwivedi. We will answer your questions about eligibility criteria, processing fees, and on-ground logistics.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <NavLink
              to="/enquiry"
              className="px-8 py-3.5 rounded-full bg-[#FF5B00] hover:bg-[#E05000] text-white font-bold text-sm shadow hover:scale-[1.02] transition-transform interactive-focus"
            >
              Submit an Enquiry
            </NavLink>
            <NavLink
              to="/contact"
              className="px-8 py-3.5 rounded-full bg-white hover:bg-slate-50 text-[#0C46A0] border border-slate-200 font-bold text-sm hover:scale-[1.02] transition-transform interactive-focus"
            >
              Contact Directory
            </NavLink>
          </div>
        </div>
      </section>
    </div>
  );
}
