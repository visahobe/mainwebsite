import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, ChevronDown, Globe } from "lucide-react";
import { COMPANY, NAV_LINKS } from "../data/company";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const serviceDropdown = [
    { label: "Australia Immigration", href: "/australia-immigration-services" },
    { label: "Canada Immigration", href: "/canada-immigration-services" },
    { label: "UK Immigration", href: "/uk-immigration-services" },
    { label: "US Immigration", href: "/us-immigration-services" },
    { label: "Singapore Immigration", href: "/singapore-immigration-services" },
    { label: "Germany Immigration", href: "/germany-immigration-services" },
    { label: "All Services", href: "/services" },
  ];

  return (
    <header className={`w-full sticky top-0 z-50 transition-all duration-500 ${scrolled ? "shadow-2xl" : ""}`}>
      {/* Top Bar */}
      <div className="hero-gradient-blue text-white animate-fadeInDown">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between py-2 text-sm">
          <div className="flex items-center gap-4 flex-wrap">
            <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-1.5 hover:text-[var(--cta-orange)] transition-all duration-300 group">
              <Mail className="w-3.5 h-3.5 group-hover:animate-wiggle" />
              <span className="hidden sm:inline link-underline">{COMPANY.email}</span>
            </a>
            <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-1.5 hover:text-[var(--cta-orange)] transition-all duration-300 group">
              <Phone className="w-3.5 h-3.5 group-hover:animate-wiggle" />
              <span className="link-underline">{COMPANY.phone}</span>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a href="#" className="hover:text-[var(--cta-orange)] transition-all duration-300 flex items-center gap-1 group">
              <Globe className="w-3.5 h-3.5 group-hover:icon-spin" />
              <span className="hidden md:inline">English</span>
            </a>
            <Link to="/contact" className="btn-primary !py-1 !px-3 !text-xs !rounded-lg !shadow-none hover:!shadow-md ripple-btn">
              Free Assessment
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={`bg-white/95 backdrop-blur-xl transition-all duration-500 ${scrolled ? "border-b border-gray-100" : "shadow-md"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 flex-shrink-0 group">
              <div className="w-10 h-10 bg-gradient-to-br from-[var(--visa-blue)] to-[var(--visa-blue-3)] rounded-lg flex items-center justify-center transition-all duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-blue-300/40 animate-pulse-glow">
                <span className="text-white font-bold text-lg">V</span>
              </div>
              <div className="leading-tight">
                <span className="text-xl font-bold text-[var(--visa-blue)] transition-colors">Visa</span>
                <span className="text-xl font-bold text-[var(--orange-main)] text-shimmer">HOBe</span>
                <p className="text-[10px] text-[var(--text-muted)] -mt-0.5 hidden sm:block">Global Recruiter & Visa Partner</p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) =>
                link.label === "Services" ? (
                  <div
                    key={link.label}
                    className="relative group"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <Link
                      to={link.href}
                      className={`nav-link flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                        location.pathname === link.href
                          ? "text-[var(--visa-blue-3)] bg-blue-50 active"
                          : "text-[var(--text-body)] hover:text-[var(--visa-blue-3)] hover:bg-blue-50/50"
                      }`}
                    >
                      {link.label}
                      <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${servicesOpen ? "rotate-180" : ""}`} />
                    </Link>
                    {servicesOpen && (
                      <div className="dropdown-enter absolute top-full left-0 w-64 bg-white/95 backdrop-blur-xl rounded-xl shadow-2xl border border-gray-100 py-2 z-50">
                        {serviceDropdown.map((item, idx) => (
                          <Link
                            key={item.label}
                            to={item.href}
                            className="block px-4 py-2.5 text-sm text-[var(--text-body)] hover:bg-gradient-to-r hover:from-blue-50 hover:to-transparent hover:text-[var(--visa-blue-3)] transition-all duration-200 hover:pl-6"
                            style={{ animationDelay: `${idx * 50}ms` }}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    to={link.href}
                    className={`nav-link px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                      location.pathname === link.href
                        ? "text-[var(--visa-blue-3)] bg-blue-50 active"
                        : "text-[var(--text-body)] hover:text-[var(--visa-blue-3)] hover:bg-blue-50/50"
                    }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>

            {/* CTA + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className="hidden lg:inline-flex btn-secondary !py-2.5 !px-5 !text-sm ripple-btn"
              >
                Book Consultation
              </Link>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-all duration-300 hover:rotate-90"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-gray-100 shadow-2xl mobile-menu-enter">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link, idx) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 animate-fadeInLeft ${
                    location.pathname === link.href
                      ? "text-[var(--visa-blue-3)] bg-blue-50"
                      : "text-[var(--text-body)] hover:text-[var(--visa-blue-3)] hover:bg-blue-50/50 hover:translate-x-2"
                  }`}
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center btn-primary !rounded-lg mt-3 animate-fadeInUp"
                style={{ animationDelay: "500ms" }}
              >
                Book Consultation
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
