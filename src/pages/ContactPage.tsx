import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Globe, Send, CheckCircle, MessageCircle } from "lucide-react";
import { COMPANY } from "../data/company";
import { ScrollReveal } from "../components/ScrollReveal";
import { ParticlesBg } from "../components/FloatingElements";

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative hero-gradient-blue py-20 md:py-28 overflow-hidden">
        <ParticlesBg />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute bottom-10 left-20 w-72 h-72 bg-[var(--cta-orange)] rounded-full blur-3xl animate-morphBlob" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-3 animate-fadeInDown">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white animate-fadeInUp">
            Contact <span className="text-shimmer">Us</span>
          </h1>
          <p className="text-lg text-blue-100 mt-6 max-w-2xl mx-auto animate-fadeInUp delay-200">
            Ready to start your immigration journey? Get in touch with our expert team for a free consultation and personalized assessment.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 -mt-28 relative z-20">
            {[
              { icon: Phone, label: "Phone", value: COMPANY.phone, href: `tel:${COMPANY.phone}`, color: "blue" },
              { icon: Mail, label: "Email", value: COMPANY.email, href: `mailto:${COMPANY.email}`, color: "green" },
              { icon: Globe, label: "Website", value: COMPANY.website, href: `https://${COMPANY.website}`, color: "purple" },
              { icon: Clock, label: "Working Hours", value: "Mon-Fri: 9AM - 6PM", href: "#", color: "orange" },
            ].map((item, i) => (
              <ScrollReveal key={item.label} delay={i * 100} direction="scale">
                <a
                  href={item.href}
                  className="block bg-white rounded-2xl p-6 shadow-lg card-hover card-glow border border-gray-100 text-center group"
                >
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 ${
                    item.color === "blue" ? "bg-blue-100 text-[var(--visa-blue-3)] group-hover:bg-[var(--visa-blue-3)] group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-300/40" :
                    item.color === "green" ? "bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-green-300/40" :
                    item.color === "purple" ? "bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-purple-300/40" :
                    "bg-orange-100 text-[var(--cta-orange)] group-hover:bg-[var(--cta-orange)] group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-300/40"
                  }`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <p className="font-semibold text-[var(--text-dark)] mb-1">{item.label}</p>
                  <p className="text-sm text-[var(--text-muted)] group-hover:text-[var(--visa-blue-3)] transition-colors">{item.value}</p>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Office Info */}
      <section className="py-16 bg-[var(--light-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            {/* Form */}
            <ScrollReveal direction="left" className="lg:col-span-3">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <h2 className="text-2xl font-bold text-[var(--text-dark)] mb-2">Free Assessment Form</h2>
                <p className="text-[var(--text-muted)] text-sm mb-8">Fill out the form below and our immigration experts will get back to you within 24 hours.</p>

                {submitted ? (
                  <div className="text-center py-16 animate-bounceIn">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-[var(--text-dark)] mb-2">Thank You!</h3>
                    <p className="text-[var(--text-muted)]">Your assessment request has been submitted. We'll contact you shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-body)] mb-1">First Name *</label>
                        <input type="text" required className="w-full px-4 py-3 rounded-xl input-animate outline-none text-sm" placeholder="Your first name" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-body)] mb-1">Last Name *</label>
                        <input type="text" required className="w-full px-4 py-3 rounded-xl input-animate outline-none text-sm" placeholder="Your last name" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-body)] mb-1">Email Address *</label>
                        <input type="email" required className="w-full px-4 py-3 rounded-xl input-animate outline-none text-sm" placeholder="your@email.com" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-body)] mb-1">Phone Number *</label>
                        <input type="tel" required className="w-full px-4 py-3 rounded-xl input-animate outline-none text-sm" placeholder="+1 (xxx) xxx-xxxx" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-body)] mb-1">Country of Interest *</label>
                        <select required className="w-full px-4 py-3 rounded-xl input-animate outline-none text-sm text-[var(--text-body)]">
                          <option value="">Select country</option>
                          {["Australia", "Canada", "United Kingdom", "United States", "Singapore", "Germany", "Japan", "New Zealand", "Other"].map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[var(--text-body)] mb-1">Visa Type *</label>
                        <select required className="w-full px-4 py-3 rounded-xl input-animate outline-none text-sm text-[var(--text-body)]">
                          <option value="">Select visa type</option>
                          {["Skilled Worker Visa", "Student Visa", "Family/Partner Visa", "Business/Investor Visa", "Tourist Visa", "Permanent Residency", "Other"].map((v) => (
                            <option key={v} value={v}>{v}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-body)] mb-1">Your Message</label>
                      <textarea rows={4} className="w-full px-4 py-3 rounded-xl input-animate outline-none text-sm resize-none" placeholder="Tell us about your immigration goals..." />
                    </div>
                    <div className="flex items-start gap-2">
                      <input type="checkbox" required className="mt-1 rounded accent-[var(--visa-blue-3)]" />
                      <label className="text-xs text-[var(--text-muted)]">I agree to the privacy policy and consent to being contacted regarding my immigration inquiry.</label>
                    </div>
                    <button type="submit" className="btn-secondary ripple-btn w-full justify-center text-lg">
                      <Send className="w-5 h-5" /> Submit Assessment Request
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <ScrollReveal delay={100} direction="right">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover">
                  <h3 className="font-bold text-[var(--text-dark)] text-lg mb-4">🇸🇬 Singapore Office (HQ)</h3>
                  <div className="space-y-3">
                    <p className="text-sm text-[var(--text-body)] font-medium">{COMPANY.branches.singapore.name}</p>
                    <div className="flex gap-2 text-sm text-[var(--text-muted)]">
                      <MapPin className="w-4 h-4 mt-0.5 text-[var(--blue-glow)] flex-shrink-0" />
                      <span>{COMPANY.branches.singapore.address}</span>
                    </div>
                    <p className="text-xs text-gray-400">UEN: {COMPANY.branches.singapore.regNumber}</p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={200} direction="right">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover">
                  <h3 className="font-bold text-[var(--text-dark)] text-lg mb-4">🇧🇩 Bangladesh Office</h3>
                  <div className="space-y-3">
                    <p className="text-sm text-[var(--text-body)] font-medium">{COMPANY.branches.bangladesh.name}</p>
                    <div className="flex gap-2 text-sm text-[var(--text-muted)]">
                      <MapPin className="w-4 h-4 mt-0.5 text-[var(--blue-glow)] flex-shrink-0" />
                      <span>{COMPANY.branches.bangladesh.address}</span>
                    </div>
                    <p className="text-xs text-gray-400">Reg: {COMPANY.branches.bangladesh.regNumber}</p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={300} direction="right">
                <div className="hero-gradient-blue rounded-2xl p-6 text-white relative overflow-hidden">
                  <ParticlesBg />
                  <div className="relative z-10">
                    <h3 className="font-bold text-lg mb-4">Quick Contact</h3>
                    <div className="space-y-3">
                      <a href={`tel:${COMPANY.phone}`} className="flex items-center gap-3 hover:text-[var(--cta-orange)] transition-all duration-300 group">
                        <Phone className="w-5 h-5 group-hover:animate-wiggle" />
                        <span className="text-sm">{COMPANY.phone}</span>
                      </a>
                      <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-3 hover:text-[var(--cta-orange)] transition-all duration-300 group">
                        <Mail className="w-5 h-5 group-hover:animate-wiggle" />
                        <span className="text-sm">{COMPANY.email}</span>
                      </a>
                      <a href={`https://${COMPANY.website}`} className="flex items-center gap-3 hover:text-[var(--cta-orange)] transition-all duration-300 group">
                        <Globe className="w-5 h-5 group-hover:animate-wiggle" />
                        <span className="text-sm">{COMPANY.website}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={400} direction="right">
                <a href="https://wa.me/13236018257" className="block bg-green-500 hover:bg-green-600 rounded-2xl p-6 text-white text-center transition-all duration-500 hover:scale-105 hover:shadow-xl hover:shadow-green-300/30 ripple-btn">
                  <MessageCircle className="w-8 h-8 mx-auto mb-2" />
                  <p className="font-bold">Chat on WhatsApp</p>
                  <p className="text-sm text-green-100 mt-1">Get instant response</p>
                </a>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
