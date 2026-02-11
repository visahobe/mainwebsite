import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube, ArrowRight, Globe } from "lucide-react";
import { COMPANY } from "../data/company";
import { ScrollReveal } from "./ScrollReveal";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-[var(--dark-navy)] to-[var(--dark-bg)] text-gray-300">
      {/* CTA Banner */}
      <div className="hero-gradient-blue relative overflow-hidden">
        <div className="particles">
          {Array.from({ length: 10 }).map((_, i) => (
            <span
              key={i}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 6}s`,
                animationDuration: `${4 + Math.random() * 6}s`,
                width: `${2 + Math.random() * 3}px`,
                height: `${2 + Math.random() * 3}px`,
              }}
            />
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
          <ScrollReveal direction="left">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">Ready to Start Your Immigration Journey?</h3>
              <p className="text-blue-100 mt-2">Get a free assessment and personalized consultation from our experts.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right">
            <Link
              to="/contact"
              className="btn-primary ripple-btn whitespace-nowrap text-lg"
            >
              Free Assessment <ArrowRight className="w-4 h-4 btn-icon" />
            </Link>
          </ScrollReveal>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <ScrollReveal delay={0}>
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-4 group">
                <div className="w-10 h-10 bg-gradient-to-br from-[var(--blue-glow)] to-[var(--visa-blue)] rounded-lg flex items-center justify-center transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 animate-pulse-glow">
                  <span className="text-white font-bold text-lg">V</span>
                </div>
                <div>
                  <span className="text-xl font-bold text-white">Visa</span>
                  <span className="text-xl font-bold text-[var(--orange-main)]">HOBe</span>
                </div>
              </Link>
              <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                {COMPANY.fullName} is your trusted global recruiter and visa partner, helping thousands achieve their immigration dreams worldwide.
              </p>
              <div className="flex gap-3">
                {[Facebook, Twitter, Linkedin, Instagram, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="social-icon w-9 h-9 bg-[var(--dark-card)] hover:bg-[var(--visa-blue-3)] rounded-lg flex items-center justify-center transition-all duration-300">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Quick Links */}
          <ScrollReveal delay={150}>
            <div>
              <h4 className="text-white font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2.5">
                {[
                  { label: "About Us", href: "/about" },
                  { label: "Our Services", href: "/services" },
                  { label: "Resources", href: "/all-resources" },
                  { label: "Contact Us", href: "/contact" },
                  { label: "Privacy Policy", href: "/privacy-policy" },
                  { label: "Terms of Service", href: "/terms" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-sm text-gray-400 hover:text-[var(--cta-orange)] transition-all duration-300 flex items-center gap-1.5 hover:translate-x-2 group">
                      <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" /> {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Services */}
          <ScrollReveal delay={300}>
            <div>
              <h4 className="text-white font-semibold text-lg mb-4">Immigration Services</h4>
              <ul className="space-y-2.5">
                {[
                  { label: "Australia Immigration", href: "/australia-immigration-services" },
                  { label: "Canada Immigration", href: "/canada-immigration-services" },
                  { label: "UK Immigration", href: "/uk-immigration-services" },
                  { label: "US Immigration", href: "/us-immigration-services" },
                  { label: "Singapore Immigration", href: "/singapore-immigration-services" },
                  { label: "Germany Immigration", href: "/germany-immigration-services" },
                ].map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-sm text-gray-400 hover:text-[var(--cta-orange)] transition-all duration-300 flex items-center gap-1.5 hover:translate-x-2 group">
                      <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" /> {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Contact */}
          <ScrollReveal delay={450}>
            <div>
              <h4 className="text-white font-semibold text-lg mb-4">Contact Us</h4>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-[var(--cta-orange)] font-semibold uppercase tracking-wider mb-1.5">🇸🇬 Singapore (HQ)</p>
                  <div className="flex gap-2 text-sm text-gray-400">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[var(--blue-glow)]" />
                    <span>{COMPANY.branches.singapore.address}</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-[var(--cta-orange)] font-semibold uppercase tracking-wider mb-1.5">🇧🇩 Bangladesh</p>
                  <div className="flex gap-2 text-sm text-gray-400">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[var(--blue-glow)]" />
                    <span>{COMPANY.branches.bangladesh.address}</span>
                  </div>
                </div>
                <a href={`tel:${COMPANY.phone}`} className="flex gap-2 text-sm text-gray-400 hover:text-[var(--cta-orange)] transition-all duration-300 group">
                  <Phone className="w-4 h-4 flex-shrink-0 text-[var(--blue-glow)] group-hover:animate-wiggle" />
                  {COMPANY.phone}
                </a>
                <a href={`mailto:${COMPANY.email}`} className="flex gap-2 text-sm text-gray-400 hover:text-[var(--cta-orange)] transition-all duration-300 group">
                  <Mail className="w-4 h-4 flex-shrink-0 text-[var(--blue-glow)] group-hover:animate-wiggle" />
                  {COMPANY.email}
                </a>
                <a href={`https://${COMPANY.website}`} className="flex gap-2 text-sm text-gray-400 hover:text-[var(--cta-orange)] transition-all duration-300 group">
                  <Globe className="w-4 h-4 flex-shrink-0 text-[var(--blue-glow)] group-hover:animate-wiggle" />
                  {COMPANY.website}
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Divider */}
      <div className="divider-gradient mx-8" />

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
        <p>© {new Date().getFullYear()} {COMPANY.fullName}. All rights reserved. UEN: {COMPANY.uen}</p>
        <div className="flex gap-4">
          <Link to="/privacy-policy" className="hover:text-[var(--cta-orange)] transition-all duration-300">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-[var(--cta-orange)] transition-all duration-300">Terms</Link>
          <Link to="/sitemap" className="hover:text-[var(--cta-orange)] transition-all duration-300">Sitemap</Link>
        </div>
      </div>
    </footer>
  );
}
