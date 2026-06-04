import type { Route } from "./+types/services";
import { NavLink } from "react-router";
import {
  TrendingUp,
  Briefcase,
  Target,
  ArrowRight,
  ShieldCheck,
  Clock,
  FileCheck2,
  Users2,
  Globe2,
  Truck,
  FileText
} from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Our Services — Loan & B2B Trade Facilitation, Delhi" },
    {
      name: "description",
      content: "Explore B2B financial services, business loans, MSME finance, supplier sourcing, wholesale logistics, and on-field marketing execution in Delhi-NCR.",
    },
  ];
}

export default function Services() {
  const serviceList = [
    {
      id: "financial",
      title: "Loan & Financial Services",
      tagline: "Unlocking working capital and structured financing for businesses.",
      icon: TrendingUp,
      image: "/service_finance_loans.png",
      desc: "We assist small-to-medium businesses and individuals in accessing corporate loans, MSME financing, and structured financial products. Our dedicated support team handles end-to-end documentation compilation, direct lender liaison, and application file processing to maximize approval rates.",
      idealFor: ["SME owners", "Sole proprietors", "Startups", "Traders"],
      highlights: [
        { title: "Fast Processing", desc: "Expedited application assessment to match prompt capital requirements.", icon: Clock },
        { title: "Minimal Documentation", desc: "Hands-on guidance to compile essential dossiers without stress.", icon: FileText },
        { title: "Lender Network", desc: "Established connections across public banks, private NBFCs, and fintech lenders.", icon: Globe2 },
        { title: "MSME-Friendly", desc: "Specialized structures for MSME credit schemes and collateral-free options.", icon: FileCheck2 },
      ],
      ctaText: "Check Loan Eligibility",
      color: "from-teal-400 to-teal-500",
    },
    {
      id: "trade",
      title: "B2B Trade Services",
      tagline: "Connecting wholesalers and distributors with efficient trade corridors.",
      icon: Briefcase,
      image: "/service_b2b_trade.png",
      desc: "End-to-end B2B trade facilitation designed to lower friction. We manage supplier sourcing, coordinate wholesale logistics, negotiate bulk pricing models, and provide operational consulting to expand your distribution presence across the Delhi-NCR market.",
      idealFor: ["Wholesalers", "Importers/Exporters", "Distributors", "Manufacturers"],
      highlights: [
        { title: "Supplier Network", desc: "Direct access to verified regional and national wholesale suppliers.", icon: Users2 },
        { title: "Logistics Support", desc: "Local warehousing coordination and multi-modal transport management.", icon: Truck },
        { title: "Trade Ops Consulting", desc: "Advice on supply contracts, billing structures, and regulatory compliance.", icon: FileCheck2 },
        { title: "NCR Market Access", desc: "Established trade routes to penetrate high-volume retail hubs in Delhi, Noida, and Gurugram.", icon: Target },
      ],
      ctaText: "Request Trade Consultation",
      color: "from-teal-500 to-teal-600",
    },
    {
      id: "marketing",
      title: "General Contracting & On-Field Marketing",
      tagline: "Extending your regional market footprint with hands-on execution.",
      icon: Target,
      image: "/service_field_marketing.png",
      desc: "We provide on-field marketing execution, local process management, and outsourced business development. Perfect for brands requiring consistent boots-on-the-ground activations without the administrative burden or long-term overhead of hiring an internal sales team.",
      idealFor: ["Retail brands", "Product companies", "Market entrants", "FMCG firms"],
      highlights: [
        { title: "On-Ground Activations", desc: "Promotional events, flyer distribution, and shopkeeper interaction campaigns.", icon: Target },
        { title: "BD Outsourcing", desc: "Outsourced cold visits, dealer registrations, and lead gathering operations.", icon: Users2 },
        { title: "Process Execution", desc: "Auditing compliance, checking shelves layout, and collecting regional feedback.", icon: FileCheck2 },
        { title: "Delhi-NCR Coverage", desc: "Boots on the ground in Delhi, Gurgaon, Noida, Ghaziabad, and Faridabad.", icon: Globe2 },
      ],
      ctaText: "Discuss Marketing Project",
      color: "from-amber-400 to-orange-400",
    },
  ];

  return (
    <div className="pb-24 bg-grid-pattern">
      {/* Page Header */}
      <section className="relative pt-16 pb-12 text-center bg-cream-hero">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-orange-500/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-serif font-black text-4xl md:text-5xl text-slate-900 tracking-tight leading-tight mb-4">
            Our Service Catalog
          </h1>
          <p className="text-slate-500 max-w-xl mx-auto font-light text-sm sm:text-base">
            Trade Buzz Solution provides hands-on financial assistance, trade consulting, and field execution across the Delhi-NCR region.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 mt-12">
        {serviceList.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={service.id}
              id={service.id}
              className="scroll-mt-24 bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-200 relative overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Text Description & Highlights Column (lg:col-span-7) */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl bg-orange-50 border border-[#FF5B00]/10 flex items-center justify-center text-[#FF5B00] shadow-md">
                      <Icon size={28} />
                    </div>
                    <div>
                      <h2 className="font-serif text-slate-900 font-bold text-2xl sm:text-3xl">
                        {service.title}
                      </h2>
                      <span className="text-xs text-[#0C46A0] font-semibold uppercase tracking-wider block mt-0.5">
                        Capability Area {index + 1}
                      </span>
                    </div>
                  </div>

                  <p className="text-[#0C46A0]/80 font-medium text-sm sm:text-base italic">
                    "{service.tagline}"
                  </p>

                  <p className="text-slate-600 font-light leading-relaxed text-sm sm:text-base">
                    {service.desc}
                  </p>

                  {/* Highlights Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    {service.highlights.map((highlight, hidx) => {
                      const HIcon = highlight.icon;
                      return (
                        <div
                          key={hidx}
                          className="bg-slate-50 border border-slate-200 rounded-2xl p-4 hover:border-[#FF5B00]/20 transition-colors duration-300"
                        >
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded bg-orange-100/50 flex items-center justify-center text-[#FF5B00] shrink-0">
                              <HIcon size={12} />
                            </div>
                            <h4 className="text-slate-900 font-bold text-xs tracking-wide">
                              {highlight.title}
                            </h4>
                          </div>
                          <p className="text-slate-600 text-[11px] leading-relaxed font-light">
                            {highlight.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Ideal For Section */}
                  <div className="space-y-2 pt-2">
                    <h4 className="text-slate-800 font-bold text-xs uppercase tracking-wider">
                      Ideal For:
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {service.idealFor.map((ideal, iidx) => (
                        <span
                          key={iidx}
                          className="text-xs bg-slate-100 text-slate-700 px-3.5 py-1.5 rounded-lg border border-slate-200"
                        >
                          {ideal}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4">
                    <NavLink
                      to={`/enquiry?service=${service.id}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#FF5B00] hover:bg-[#E05000] text-white font-bold text-sm shadow hover:scale-[1.02] transition-transform interactive-focus"
                    >
                      <span>{service.ctaText}</span>
                      <ArrowRight size={16} />
                    </NavLink>
                  </div>
                </div>

                {/* Illustration Showcase Column (lg:col-span-5) */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="bg-slate-50 p-2.5 rounded-3xl border border-slate-200 shadow-xl overflow-hidden group max-w-sm w-full">
                    <div className="relative overflow-hidden rounded-2xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="rounded-2xl w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>

              </div>
            </div>
          );
        })}
      </section>

      {/* FAQs Panel */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-24">
        <div className="text-center mb-12">
          <h2 className="font-serif font-bold text-2xl md:text-3xl text-slate-900 mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 font-light text-xs sm:text-sm">
            Answers to common queries regarding financial applications and operational parameters.
          </p>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h4 className="text-slate-900 font-bold text-sm sm:text-base mb-2 tracking-wide">
              What types of business loans do you assist with?
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
              We specialize in corporate funding, unsecured MSME working capital loans, machinery finance, invoice discounting setups, and credit line configurations.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h4 className="text-slate-900 font-bold text-sm sm:text-base mb-2 tracking-wide">
              Do you charge upfront processing fees for financial counseling?
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
              No, Trade Buzz Solution does not charge hidden upfront counseling fees. Our primary consultation and eligibility checking are completely free. Standard documentation costs or lender processing fees are direct-billed transparently.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h4 className="text-slate-900 font-bold text-sm sm:text-base mb-2 tracking-wide">
              How quickly can you deploy an on-ground marketing team in Delhi-NCR?
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm font-light leading-relaxed">
              Depending on the complexity of the campaign and target geographical locations (e.g. South Delhi, Gurgaon, Noida), we can structure and activate a junior execution team within 7 to 14 days of contracting.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
