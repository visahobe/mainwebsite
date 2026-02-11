import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, ChevronRight, Globe, Award, Briefcase, GraduationCap, Heart, Plane, TrendingUp, FileText, Headphones, Shield } from "lucide-react";
import { COMPANY, SERVICE_COUNTRIES, STATS } from "../data/company";
import { ScrollReveal } from "../components/ScrollReveal";
import { ParticlesBg } from "../components/FloatingElements";

export function ServicesPage() {
  const services = [
    { icon: Briefcase, title: "Skilled Worker Visas", color: "blue", desc: "Employment-based immigration for skilled professionals. We handle work permits, employment passes, and skilled worker visas for top destinations worldwide.", features: ["Skills assessment guidance", "Employer sponsorship", "Points-based visa optimization", "Job search assistance"] },
    { icon: GraduationCap, title: "Student Visas", color: "green", desc: "Complete study abroad support from university selection to visa approval. We help students achieve their academic dreams internationally.", features: ["University selection & admission", "Scholarship guidance", "Visa application support", "Pre-departure briefing"] },
    { icon: FileText, title: "Permanent Residency", color: "purple", desc: "Comprehensive PR application services for Australia, Canada, New Zealand, Singapore and more. Expert guidance for a successful outcome.", features: ["Eligibility assessment", "Points optimization", "Document preparation", "Application tracking"] },
    { icon: Heart, title: "Family & Partner Visas", color: "red", desc: "Reunite with your loved ones through family sponsorship visas, spouse visas, and dependent visa applications.", features: ["Spouse/partner visas", "Parent visas", "Child visas", "Family stream migration"] },
    { icon: TrendingUp, title: "Business & Investor Visas", color: "orange", desc: "Business immigration solutions including investor visas, startup visas, and business talent programs.", features: ["Investor visa programs", "Business plan preparation", "Startup visa assistance", "Entrepreneur visas"] },
    { icon: Plane, title: "Visitor & Tourist Visas", color: "teal", desc: "Quick and hassle-free visitor visa applications for tourism, business visits, and short-term stays worldwide.", features: ["Tourist visas", "Business visitor visas", "Transit visas", "eVisa assistance"] },
    { icon: Globe, title: "Global Recruitment", color: "indigo", desc: "End-to-end recruitment services connecting talented professionals with employers worldwide, including work visa sponsorship.", features: ["Talent sourcing", "Employer matching", "Work visa processing", "Relocation support"] },
    { icon: Shield, title: "Citizenship & Naturalization", color: "emerald", desc: "Guidance through citizenship applications and naturalization processes in various countries.", features: ["Citizenship applications", "Naturalization support", "Dual citizenship guidance", "Civic test preparation"] },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative hero-gradient-blue py-20 md:py-28 overflow-hidden">
        <ParticlesBg />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-72 h-72 bg-[var(--blue-glow)] rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-[var(--cta-orange)] rounded-full blur-3xl animate-morphBlob" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-3 animate-fadeInDown">Our Services</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white animate-fadeInUp">
            Immigration <span className="text-shimmer">Services</span>
          </h1>
          <p className="text-lg text-blue-100 mt-6 max-w-2xl mx-auto animate-fadeInUp delay-200">
            Comprehensive visa and immigration solutions for 50+ countries. From assessment to approval, we're with you every step.
          </p>
          <div className="flex justify-center gap-4 mt-8 animate-fadeInUp delay-400">
            <Link to="/contact" className="btn-primary ripple-btn text-lg">
              Free Assessment <ArrowRight className="w-4 h-4 btn-icon" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-12 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <ScrollReveal key={stat.label} delay={i * 100} direction="scale">
                <div className="text-center cursor-default group">
                  <p className="text-3xl md:text-4xl font-bold text-[var(--visa-blue-3)] group-hover:text-[var(--cta-orange)] transition-colors">{stat.value}</p>
                  <p className="text-sm text-[var(--text-muted)] mt-1">{stat.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* All Services */}
      <section className="py-20 bg-[var(--light-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">What We Offer</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Our Immigration Services</h2>
              <p className="text-[var(--text-muted)] mt-4">We provide end-to-end immigration solutions tailored to your unique needs.</p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <ScrollReveal key={s.title} delay={i * 80}>
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover card-glow group">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${
                      s.color === "blue" ? "bg-blue-100 text-[var(--visa-blue-3)] group-hover:bg-[var(--visa-blue-3)] group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-300/30" :
                      s.color === "green" ? "bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-green-300/30" :
                      s.color === "purple" ? "bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-purple-300/30" :
                      s.color === "red" ? "bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-red-300/30" :
                      s.color === "orange" ? "bg-orange-100 text-[var(--cta-orange)] group-hover:bg-[var(--cta-orange)] group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-300/30" :
                      s.color === "teal" ? "bg-teal-100 text-teal-600 group-hover:bg-teal-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-teal-300/30" :
                      s.color === "indigo" ? "bg-indigo-100 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-indigo-300/30" :
                      "bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-emerald-300/30"
                    }`}>
                      <s.icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-[var(--text-dark)] text-xl mb-2 group-hover:text-[var(--visa-blue-3)] transition-colors">{s.title}</h3>
                      <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-4">{s.desc}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {s.features.map((f) => (
                          <div key={f} className="flex items-center gap-1.5 text-xs text-[var(--text-body)]">
                            <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                            {f}
                          </div>
                        ))}
                      </div>
                      <Link to="/contact" className="btn-ghost mt-4 !px-0">
                        Get Started <ChevronRight className="w-4 h-4 btn-icon" />
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Countries */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Countries We Serve</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Popular Immigration Destinations</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICE_COUNTRIES.map((country, i) => (
              <ScrollReveal key={country.name} delay={i * 80}>
                <Link to={`/${country.slug}`} className="group relative bg-white rounded-2xl overflow-hidden shadow-sm card-hover card-glow border border-gray-100 block">
                  <div className="h-44 overflow-hidden img-zoom">
                    <img src={country.image} alt={country.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                  </div>
                  <div className="absolute top-3 right-3 text-2xl transition-transform duration-500 group-hover:scale-125 group-hover:rotate-12">{country.flag}</div>
                  <div className="p-4">
                    <h3 className="font-bold text-[var(--text-dark)] group-hover:text-[var(--visa-blue-3)] transition-colors">{country.name}</h3>
                    <p className="text-xs text-[var(--text-muted)] mt-1 line-clamp-2">{country.description}</p>
                    <span className="mt-2 flex items-center gap-1 text-[var(--visa-blue-3)] text-xs font-medium">
                      Learn More <ChevronRight className="w-3 h-3 group-hover:translate-x-2 transition-transform duration-300" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 hero-gradient relative overflow-hidden">
        <ParticlesBg />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Our Process</p>
              <h2 className="text-3xl md:text-4xl font-bold text-white">How We Work</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Assessment", desc: "Free eligibility check and pathway recommendation.", icon: FileText },
              { step: "2", title: "Consultation", desc: "Detailed discussion with immigration expert.", icon: Headphones },
              { step: "3", title: "Application", desc: "Complete document preparation and submission.", icon: Globe },
              { step: "4", title: "Approval", desc: "Visa grant and post-landing support.", icon: Award },
            ].map((s, i) => (
              <ScrollReveal key={s.step} delay={i * 150}>
                <div className="text-center group cursor-default">
                  <div className="relative mx-auto w-20 h-20 glass rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <s.icon className="w-8 h-8 text-white" />
                    <span className="absolute -top-3 -right-3 w-8 h-8 bg-[var(--orange-main)] rounded-full flex items-center justify-center text-white text-sm font-bold animate-pulse-orange">{s.step}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-white">{s.title}</h3>
                  <p className="text-sm text-blue-200">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">FAQ</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Frequently Asked Questions</h2>
            </div>
          </ScrollReveal>
          <div className="space-y-4">
            {[
              { q: "What countries do you provide immigration services for?", a: "We provide immigration services for 50+ countries including Australia, Canada, UK, USA, Singapore, Germany, Japan, New Zealand, and many more." },
              { q: "How long does the immigration process take?", a: "Processing times vary by country and visa type. Skilled worker visas typically take 3-12 months, while student visas can be processed in 1-3 months. We'll provide specific timelines during your consultation." },
              { q: "What is your success rate?", a: "Our overall success rate is 98%, thanks to our thorough assessment process and experienced team. We only take on cases where we believe there's a strong chance of approval." },
              { q: "Do you offer free consultations?", a: "Yes! We offer a free initial assessment to evaluate your eligibility. Contact us to book your free consultation with one of our immigration experts." },
              { q: "Are you licensed and registered?", a: `Yes, ${COMPANY.fullName} is registered in Singapore (UEN: ${COMPANY.uen}) and our Bangladesh branch (Reg: ${COMPANY.branches.bangladesh.regNumber}). We adhere to all regulatory requirements.` },
            ].map((faq, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <details className="group bg-[var(--light-bg)] rounded-2xl border border-gray-100 transition-all duration-300 hover:shadow-md hover:border-[var(--blue-glow)]/30">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold text-[var(--text-dark)] hover:text-[var(--visa-blue-3)] transition-colors">
                    {faq.q}
                    <ChevronRight className="w-5 h-5 text-gray-400 group-open:rotate-90 transition-transform duration-300" />
                  </summary>
                  <div className="px-6 pb-6 text-[var(--text-body)] text-sm leading-relaxed animate-fadeInUp">
                    {faq.a}
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 hero-gradient-blue relative overflow-hidden">
        <ParticlesBg />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start Your Immigration Journey Today</h2>
            <p className="text-blue-100 mb-8 text-lg">Get a free eligibility assessment from our immigration experts.</p>
            <Link to="/contact" className="btn-primary ripple-btn text-lg inline-flex">
              Free Assessment <ArrowRight className="w-5 h-5 btn-icon" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
