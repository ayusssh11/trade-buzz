import {
  isRouteErrorResponse,
  Links,
  Meta,
  NavLink,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";
import { useState, useEffect } from "react";
import { Menu, X, Phone, MessageSquare, ArrowRight, CheckCircle2, ShieldCheck, Mail, MapPin } from "lucide-react";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Sora:wght@100..800&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body className="antialiased">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", to: "/" },
    { name: "About Us", to: "/about" },
    { name: "Services", to: "/services" },
    { name: "Contact Us", to: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-grid-pattern relative">
      {/* Navigation Header */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-md py-3"
            : "bg-transparent border-b border-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-2 group interactive-focus">
              <span className="w-10 h-10 rounded-full bg-[#FF5B00] flex items-center justify-center text-white font-serif font-black text-lg shadow-md group-hover:scale-105 transition-transform duration-200">
                TB
              </span>
              <div className="flex flex-col">
                <span className="font-sans font-black text-xl leading-none tracking-tight">
                  <span className="text-[#FF5B00]">Trade</span>
                  <span className="text-[#0C46A0]">Buzz</span>
                </span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">
                  Solution
                </span>
              </div>
            </NavLink>

            {/* Desktop Nav Links */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-sm font-semibold tracking-wide transition-colors duration-200 interactive-focus py-1 relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:scale-x-0 after:bg-[#FF5B00] after:transition-transform after:duration-200 ${
                      isActive
                        ? "text-[#0C46A0] after:scale-x-100 font-bold"
                        : "text-slate-600 hover:text-[#0C46A0] hover:after:scale-x-100"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <NavLink
                to="/enquiry"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FF5B00] hover:bg-[#E05000] text-white font-bold text-sm shadow-md hover:shadow-orange-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 interactive-focus"
              >
                <span>Enquire Now</span>
                <ArrowRight size={16} />
              </NavLink>
            </nav>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-700 hover:text-[#0C46A0] hover:bg-slate-100 transition-colors duration-200 focus:outline-none interactive-focus"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-2xl animate-fade-in">
            <div className="px-4 pt-3 pb-6 space-y-3">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `block px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-slate-50 text-[#0C46A0] border-l-4 border-[#FF5B00]"
                        : "text-slate-700 hover:bg-slate-50 hover:text-[#0C46A0]"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
              <div className="pt-2 px-4">
                <NavLink
                  to="/enquiry"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-[#FF5B00] hover:bg-[#E05000] text-white font-bold text-base shadow-md active:scale-[0.98] transition-all duration-200"
                >
                  <span>Enquire Now</span>
                  <ArrowRight size={18} />
                </NavLink>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Body Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#0A1626] border-t border-slate-200/10 pt-16 pb-8 text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Column 1: Brand & Tagline */}
            <div className="space-y-4">
              <NavLink to="/" className="flex items-center gap-2 group">
                <span className="w-10 h-10 rounded-full bg-[#FF5B00] flex items-center justify-center text-white font-serif font-black text-lg shadow-md">
                  TB
                </span>
                <div className="flex flex-col">
                  <span className="font-sans font-black text-xl leading-none tracking-tight">
                    <span className="text-[#FF5B00]">Trade</span>
                    <span className="text-white">Buzz</span>
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                    Solution
                  </span>
                </div>
              </NavLink>
              <p className="text-sm leading-relaxed text-slate-400">
                "Trade Buzz Solution — Connecting Business, Capital & Growth across Delhi-NCR."
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  <ShieldCheck size={12} className="text-[#FF5B00]" /> GST Registered
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  <CheckCircle2 size={12} className="text-[#FF5B00]" /> IndiaMART Verified
                </span>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="font-serif text-white font-semibold text-base mb-6 tracking-wide">
                Quick Navigation
              </h3>
              <ul className="space-y-3 text-sm">
                {navItems.map((item) => (
                  <li key={item.name}>
                    <NavLink
                      to={item.to}
                      className="hover:text-[#FF5B00] transition-colors duration-200 py-1 block"
                    >
                      {item.name}
                    </NavLink>
                  </li>
                ))}
                <li>
                  <NavLink
                    to="/enquiry"
                    className="hover:text-[#FF5B00] transition-colors duration-200 py-1 block"
                  >
                    Online Enquiry Form
                  </NavLink>
                </li>
              </ul>
            </div>

            {/* Column 3: Services Links */}
            <div>
              <h3 className="font-serif text-white font-semibold text-base mb-6 tracking-wide">
                Our Capabilities
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <NavLink
                    to="/services#financial"
                    className="hover:text-[#FF5B00] transition-colors duration-200 py-1 block"
                  >
                    Loan & Financial Services
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/services#trade"
                    className="hover:text-[#FF5B00] transition-colors duration-200 py-1 block"
                  >
                    B2B Trade Services
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/services#marketing"
                    className="hover:text-[#FF5B00] transition-colors duration-200 py-1 block"
                  >
                    On-Field Marketing & Contracting
                  </NavLink>
                </li>
              </ul>
            </div>

            {/* Column 4: Quick Contact */}
            <div className="space-y-4">
              <h3 className="font-serif text-white font-semibold text-base mb-2 tracking-wide">
                Get In Touch
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <Phone size={16} className="text-[#FF5B00] shrink-0 mt-0.5" />
                  <div className="flex flex-col">
                    <a href="tel:+918047819986" className="hover:text-white transition-colors">
                      +91-80478-19986
                    </a>
                    <a href="tel:+918047806747" className="hover:text-white transition-colors">
                      +91-80478-06747
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={16} className="text-[#FF5B00] shrink-0 mt-0.5" />
                  <a href="mailto:info@tradebuzzsolution.com" className="hover:text-white transition-colors">
                    info@tradebuzzsolution.com
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="text-[#FF5B00] shrink-0 mt-0.5" />
                  <span>New Delhi, Delhi, India</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-800 my-8"></div>

          {/* Footer Bottom info */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
              <span>© {new Date().getFullYear()} Trade Buzz Solution. All rights reserved.</span>
              <span className="hidden sm:inline text-slate-700">|</span>
              <span>GSTIN: 07**********1ZC</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Verified Service Provider</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href="https://wa.me/918047819986?text=Hello%20Trade%20Buzz%20Solution,%20I%20would%20like%20to%20enquire%20about%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-900/30 hover:shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all duration-300 animate-bounce-slow interactive-focus"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageSquare size={26} className="fill-current" />
      </a>
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
