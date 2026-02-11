import { Link } from "react-router-dom";
import {
  ArrowRight, CheckCircle, Globe, Users, Award, Shield,
  Star, ChevronRight, Plane, FileText, Clock, Headphones,
  TrendingUp, Target, Zap, Heart
} from "lucide-react";
import { COMPANY, SERVICE_COUNTRIES, TESTIMONIALS, STATS } from "../data/company";
import { ScrollReveal } from "../components/ScrollReveal";
import { ParticlesBg } from "../components/FloatingElements";

export function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative hero-gradient-blue overflow-hidden min-h-[90vh] flex items-center">
        <ParticlesBg />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--blue-glow)] rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[var(--orange-main)] rounded-full blur-3xl animate-floatSlow" />
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[var(--visa-blue-3)] rounded-full blur-3xl animate-morphBlob" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-blue-200 text-sm mb-6 animate-fadeInDown badge-pulse">
                <Globe className="w-4 h-4 animate-wiggle" />
                <span>Trusted by 15,000+ clients worldwide</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight animate-fadeInUp">
                Your Global
                <span className="text-shimmer"> Immigration</span> Partner
              </h1>
              <p className="text-lg text-blue-100 mt-6 leading-relaxed max-w-xl animate-fadeInUp delay-200">
                {COMPANY.fullName} provides expert visa and immigration services for 50+ countries. Start your journey to a new life abroad with confidence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 animate-fadeInUp delay-400">
                <Link to="/contact" className="btn-primary ripple-btn text-lg">
                  Free Assessment <ArrowRight className="w-5 h-5 btn-icon" />
                </Link>
                <Link to="/services" className="btn-outline">
                  Our Services
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-6 mt-10 animate-fadeInUp delay-600">
                {STATS.map((stat, i) => (
                  <div key={stat.label} className="text-center animate-countUp" style={{ animationDelay: `${800 + i * 200}ms` }}>
                    <p className="text-2xl md:text-3xl font-bold text-[var(--cta-orange)] animate-textGlow">{stat.value}</p>
                    <p className="text-sm text-blue-200">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block relative animate-fadeInRight delay-300">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl card-tilt img-zoom">
                <img
                  src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=700&q=80"
                  alt="Immigration consultation"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--dark-bg)]/60 to-transparent" />
              </div>
              {/* Floating cards */}
              <div className="absolute -left-8 top-20 glass-card rounded-xl shadow-xl p-4 flex items-center gap-3 animate-float animate-pulse-glow" style={{ animationDuration: "4s" }}>
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Visa Approved!</p>
                  <p className="text-xs text-gray-500">Australia PR - Today</p>
                </div>
              </div>
              <div className="absolute -right-4 bottom-24 glass-card rounded-xl shadow-xl p-4 flex items-center gap-3 animate-floatSlow animate-pulse-glow">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <Star className="w-5 h-5 text-[var(--visa-blue-3)]" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">4.9/5 Rating</p>
                  <p className="text-xs text-gray-500">1,200+ Reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="bg-[var(--light-bg)] py-8 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {["MARA Registered", "ICCRC Member", "UK OISC", "MOIA Licensed", "ISO 9001"].map((item, i) => (
              <ScrollReveal key={item} delay={i * 100} direction="scale">
                <div className="flex items-center gap-2 text-[var(--text-muted)] opacity-60 hover:opacity-100 transition-all duration-500 cursor-default group">
                  <Shield className="w-5 h-5 group-hover:text-[var(--visa-blue-3)] transition-colors" />
                  <span className="font-semibold text-sm group-hover:text-[var(--text-dark)] transition-colors">{item}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">What We Offer</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Comprehensive Immigration Services</h2>
              <p className="text-[var(--text-muted)] mt-4">From skilled migration to student visas, we provide end-to-end immigration solutions tailored to your needs.</p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Plane, title: "Work Visas", desc: "Skilled worker visas, employment passes, and work permits for top destinations.", color: "blue" },
              { icon: FileText, title: "Permanent Residency", desc: "PR applications for Australia, Canada, NZ, Singapore and more.", color: "green" },
              { icon: Users, title: "Student Visas", desc: "Study abroad programs with complete visa assistance and guidance.", color: "purple" },
              { icon: Heart, title: "Family Visas", desc: "Spouse, partner, parent and child visa sponsorship applications.", color: "red" },
              { icon: TrendingUp, title: "Business Visas", desc: "Investor visas, startup visas and business immigration pathways.", color: "orange" },
              { icon: Globe, title: "Tourist Visas", desc: "Visitor visas and travel documentation for worldwide destinations.", color: "teal" },
              { icon: Target, title: "Skills Assessment", desc: "Professional skills assessment for migration purposes.", color: "indigo" },
              { icon: Zap, title: "Fast Track", desc: "Priority processing and expedited visa services available.", color: "yellow" },
            ].map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 80}>
                <Link
                  to="/services"
                  className="group block bg-white border border-gray-100 rounded-2xl p-6 card-hover card-glow"
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${
                    service.color === "blue" ? "bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-300/40" :
                    service.color === "green" ? "bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-green-300/40" :
                    service.color === "purple" ? "bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-purple-300/40" :
                    service.color === "red" ? "bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-red-300/40" :
                    service.color === "orange" ? "bg-orange-100 text-orange-600 group-hover:bg-orange-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-300/40" :
                    service.color === "teal" ? "bg-teal-100 text-teal-600 group-hover:bg-teal-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-teal-300/40" :
                    service.color === "indigo" ? "bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-indigo-300/40" :
                    "bg-yellow-100 text-yellow-600 group-hover:bg-yellow-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-yellow-300/40"
                  }`}>
                    <service.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-[var(--text-dark)] mb-2 group-hover:text-[var(--visa-blue-3)] transition-colors">{service.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{service.desc}</p>
                  <div className="mt-4 flex items-center gap-1 text-[var(--visa-blue-3)] text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    Learn more <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Country Cards */}
      <section className="py-20 bg-[var(--light-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Popular Destinations</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Immigration Services by Country</h2>
              <p className="text-[var(--text-muted)] mt-4">Choose your destination and let our experts guide you through the entire immigration process.</p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_COUNTRIES.map((country, i) => (
              <ScrollReveal key={country.name} delay={i * 100}>
                <Link
                  to={`/${country.slug}`}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-sm card-hover"
                >
                  <div className="h-48 overflow-hidden img-zoom">
                    <img
                      src={country.image}
                      alt={country.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  </div>
                  <div className="absolute top-4 right-4 text-3xl transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12">{country.flag}</div>
                  <div className="p-5">
                    <h3 className="font-bold text-[var(--text-dark)] text-lg group-hover:text-[var(--visa-blue-3)] transition-colors">{country.name}</h3>
                    <p className="text-sm text-[var(--text-muted)] mt-1 line-clamp-2">{country.description}</p>
                    <div className="mt-3 flex items-center gap-1 text-[var(--visa-blue-3)] text-sm font-medium">
                      Explore <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Simple Process</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">How It Works</h2>
              <p className="text-[var(--text-muted)] mt-4">Our streamlined process makes immigration simple and stress-free.</p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Free Assessment", desc: "Submit your details for a comprehensive eligibility assessment.", icon: FileText },
              { step: "02", title: "Consultation", desc: "Speak with our immigration experts for personalized guidance.", icon: Headphones },
              { step: "03", title: "Application", desc: "We prepare and submit your visa application with precision.", icon: Target },
              { step: "04", title: "Visa Granted", desc: "Receive your visa and start your journey to a new life.", icon: Award },
            ].map((item, i) => (
              <ScrollReveal key={item.step} delay={i * 150}>
                <div className="text-center group cursor-default">
                  <div className="relative mx-auto w-20 h-20 bg-gradient-to-br from-[var(--visa-blue)] to-[var(--visa-blue-3)] rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 shadow-lg shadow-blue-200 group-hover:shadow-xl group-hover:shadow-blue-300/40 animate-pulse-glow">
                    <item.icon className="w-8 h-8 text-white transition-transform duration-300 group-hover:scale-110" />
                    <span className="absolute -top-2 -right-2 w-8 h-8 bg-[var(--orange-main)] rounded-full flex items-center justify-center text-white text-xs font-bold animate-pulse-orange">{item.step}</span>
                  </div>
                  <h3 className="font-bold text-[var(--text-dark)] text-lg mb-2 group-hover:text-[var(--visa-blue-3)] transition-colors">{item.title}</h3>
                  <p className="text-sm text-[var(--text-muted)]">{item.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 hero-gradient relative overflow-hidden">
        <ParticlesBg />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Why Choose Us</p>
                <h2 className="text-3xl md:text-4xl font-bold text-white">Why {COMPANY.name} Is Your Best Immigration Partner</h2>
                <p className="text-blue-200 mt-4 leading-relaxed">With offices in Singapore and Bangladesh, we provide personalized immigration solutions backed by years of expertise and a proven track record.</p>
                <div className="grid sm:grid-cols-2 gap-4 mt-8">
                  {[
                    "Licensed & Registered Agents",
                    "98% Success Rate",
                    "15,000+ Successful Cases",
                    "50+ Countries Coverage",
                    "Personalized Consultation",
                    "End-to-End Support",
                    "Transparent Pricing",
                    "Post-Landing Assistance",
                  ].map((item, i) => (
                    <div key={item} className="flex items-center gap-2 animate-fadeInLeft" style={{ animationDelay: `${i * 100}ms` }}>
                      <CheckCircle className="w-5 h-5 text-[var(--cta-orange)] flex-shrink-0" />
                      <span className="text-sm text-blue-100">{item}</span>
                    </div>
                  ))}
                </div>
                <Link
                  to="/about"
                  className="btn-primary ripple-btn mt-8 inline-flex"
                >
                  About Us <ArrowRight className="w-4 h-4 btn-icon" />
                </Link>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80"
                  alt="Professional team"
                  className="rounded-2xl shadow-2xl w-full"
                />
                <div className="absolute -bottom-6 -left-6 glass-card rounded-2xl shadow-xl p-6 max-w-xs animate-floatSlow">
                  <div className="flex items-center gap-1 mb-2">
                    {[1,2,3,4,5].map((s) => <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                  </div>
                  <p className="text-gray-600 text-sm">"Best immigration consultancy! They made my Australia PR process so smooth."</p>
                  <p className="text-gray-900 font-semibold text-sm mt-2">— Rajesh K., India</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[var(--light-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Testimonials</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">What Our Clients Say</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover card-glow">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: t.rating }, (_, j) => (
                      <Star key={j} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <p className="text-[var(--text-body)] text-sm leading-relaxed italic">"{t.text}"</p>
                  <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[var(--visa-blue)] to-[var(--visa-blue-3)] rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-md">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--text-dark)] text-sm">{t.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">{t.country}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Our Offices</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Global Presence</h2>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { ...COMPANY.branches.singapore, flag: "🇸🇬", img: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&q=80" },
              { ...COMPANY.branches.bangladesh, flag: "🇧🇩", img: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=600&q=80" },
            ].map((office, i) => (
              <ScrollReveal key={office.label} delay={i * 200} direction={i === 0 ? "left" : "right"}>
                <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm card-hover card-glow">
                  <div className="h-48 overflow-hidden img-zoom">
                    <img src={office.img} alt={office.label} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{office.flag}</span>
                      <h3 className="font-bold text-[var(--text-dark)] text-lg">{office.label}</h3>
                    </div>
                    <p className="text-sm text-[var(--text-body)] mb-1">{office.name}</p>
                    <p className="text-sm text-[var(--text-muted)]">Reg: {office.regNumber}</p>
                    <div className="flex items-start gap-2 mt-3 text-sm text-[var(--text-muted)]">
                      <Clock className="w-4 h-4 mt-0.5 text-[var(--blue-glow)] flex-shrink-0" />
                      <span>{office.address}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[var(--light-bg)]">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-dark)] mb-4">Stay Updated with Immigration News</h2>
            <p className="text-[var(--text-muted)] mb-8">Subscribe to our newsletter for the latest visa updates, policy changes, and immigration tips.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-xl input-animate outline-none"
              />
              <button className="btn-secondary ripple-btn !rounded-xl whitespace-nowrap">
                Subscribe
              </button>
            </form>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
