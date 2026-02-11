import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, ChevronRight, Clock, Briefcase, Award, MapPin, GraduationCap, Heart, TrendingUp, Plane, Star, Shield } from "lucide-react";
import { COMPANY, AUSTRALIA_VISA_TYPES } from "../data/company";
import { ScrollReveal } from "../components/ScrollReveal";
import { ParticlesBg } from "../components/FloatingElements";

const iconMap: Record<string, React.ElementType> = {
  briefcase: Briefcase, award: Award, map: MapPin, graduation: GraduationCap,
  building: Briefcase, heart: Heart, trending: TrendingUp, plane: Plane,
};

export function AustraliaPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative hero-gradient-blue py-20 md:py-28 overflow-hidden min-h-[70vh] flex items-center">
        <ParticlesBg />
        <div className="absolute inset-0 opacity-20">
          <img src="https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=1200&q=60" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--dark-bg)]/90 to-[var(--dark-navy)]/70" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-blue-200 text-sm mb-6 animate-fadeInDown badge-pulse">
                <span className="text-xl">🇦🇺</span>
                <span>Australia Immigration Services</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight animate-fadeInUp">
                Australia <span className="text-shimmer">Immigration</span> Services
              </h1>
              <p className="text-lg text-blue-100 mt-6 leading-relaxed max-w-xl animate-fadeInUp delay-200">
                Expert guidance for all Australian visa categories including skilled migration, student visas, family sponsorship, and business immigration. Start your Australian dream today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mt-8 animate-fadeInUp delay-400">
                <Link to="/contact" className="btn-primary ripple-btn text-lg">
                  Free Assessment <ArrowRight className="w-5 h-5 btn-icon" />
                </Link>
                <a href="#visa-types" className="btn-outline">
                  View Visa Types
                </a>
              </div>
              <div className="flex flex-wrap gap-6 mt-10 animate-fadeInUp delay-600">
                {[
                  { value: "5,000+", label: "Australian Visas" },
                  { value: "98%", label: "Success Rate" },
                  { value: "MARA", label: "Registered" },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <p className="text-2xl font-bold text-[var(--cta-orange)] animate-textGlow">{s.value}</p>
                    <p className="text-sm text-blue-200">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block animate-fadeInRight delay-300">
              <div className="card-tilt img-zoom rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=600&q=80" alt="Australia" className="w-full rounded-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Why Australia</p>
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Why Migrate to Australia?</h2>
                <p className="text-[var(--text-body)] mt-4 leading-relaxed">
                  Australia offers world-class healthcare, education, and career opportunities. With a strong economy, multicultural society, and high quality of life, it remains one of the top immigration destinations globally.
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mt-8">
                  {[
                    "World-class healthcare system",
                    "High standard of living",
                    "Excellent education system",
                    "Strong job market",
                    "Multicultural society",
                    "Beautiful natural environment",
                    "Path to citizenship",
                    "Social security benefits",
                  ].map((item, i) => (
                    <div key={item} className="flex items-center gap-2 group animate-fadeInLeft" style={{ animationDelay: `${i * 80}ms` }}>
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 group-hover:scale-125 transition-transform" />
                      <span className="text-sm text-[var(--text-body)]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="grid grid-cols-2 gap-4">
                <div className="img-zoom rounded-xl overflow-hidden shadow-lg"><img src="https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=400&q=80" alt="Sydney" className="w-full h-48 object-cover" /></div>
                <div className="img-zoom rounded-xl overflow-hidden shadow-lg mt-8"><img src="https://images.unsplash.com/photo-1529108190281-9a4f620bc2d8?w=400&q=80" alt="Melbourne" className="w-full h-48 object-cover" /></div>
                <div className="img-zoom rounded-xl overflow-hidden shadow-lg"><img src="https://images.unsplash.com/photo-1494233892892-84542a694e72?w=400&q=80" alt="Beach" className="w-full h-48 object-cover" /></div>
                <div className="img-zoom rounded-xl overflow-hidden shadow-lg mt-8"><img src="https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&q=80" alt="Nature" className="w-full h-48 object-cover" /></div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Visa Types */}
      <section id="visa-types" className="py-20 bg-[var(--light-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Visa Categories</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Australian Visa Types</h2>
              <p className="text-[var(--text-muted)] mt-4">We handle all major Australian visa categories with expert precision.</p>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-6">
            {AUSTRALIA_VISA_TYPES.map((visa, i) => {
              const IconComp = iconMap[visa.icon] || Briefcase;
              return (
                <ScrollReveal key={visa.title} delay={i * 100}>
                  <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover card-glow group">
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-[var(--visa-blue-3)] transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-blue-300/30">
                        <IconComp className="w-7 h-7 text-[var(--visa-blue-3)] group-hover:text-white transition-colors" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-[var(--text-dark)] text-lg mb-2 group-hover:text-[var(--visa-blue-3)] transition-colors">{visa.title}</h3>
                        <p className="text-[var(--text-muted)] text-sm leading-relaxed mb-3">{visa.description}</p>
                        <div className="flex items-center gap-2 mb-3 text-sm">
                          <Clock className="w-4 h-4 text-[var(--cta-orange)]" />
                          <span className="text-[var(--text-body)]">Processing: <strong>{visa.processingTime}</strong></span>
                        </div>
                        <div className="space-y-1.5">
                          {visa.requirements.map((req) => (
                            <div key={req} className="flex items-center gap-1.5 text-xs text-[var(--text-body)]">
                              <CheckCircle className="w-3.5 h-3.5 text-green-500 flex-shrink-0" />
                              {req}
                            </div>
                          ))}
                        </div>
                        <Link to="/contact" className="btn-ghost mt-4 !px-0">
                          Apply Now <ChevronRight className="w-4 h-4 btn-icon" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Points Calculator Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="hero-gradient-blue rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
              <ParticlesBg />
              <div className="absolute top-0 right-0 w-72 h-72 bg-[var(--blue-glow)]/20 rounded-full blur-3xl animate-morphBlob" />
              <div className="grid lg:grid-cols-2 gap-10 items-center relative z-10">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold">Australia Points Calculator</h2>
                  <p className="text-blue-100 mt-4 leading-relaxed">
                    The Australian skilled migration points test requires a minimum of 65 points. Factors include age, English proficiency, work experience, qualifications, and more.
                  </p>
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    {[
                      { label: "Age (18-25)", points: "25 pts" },
                      { label: "English (Superior)", points: "20 pts" },
                      { label: "Experience (8+ yrs)", points: "15 pts" },
                      { label: "Qualification (PhD)", points: "20 pts" },
                      { label: "State Nomination", points: "5 pts" },
                      { label: "Partner Skills", points: "10 pts" },
                    ].map((p) => (
                      <div key={p.label} className="glass rounded-xl p-3 transition-all duration-300 hover:bg-white/15 hover:scale-105 cursor-default">
                        <p className="text-xs text-blue-200">{p.label}</p>
                        <p className="font-bold text-lg">{p.points}</p>
                      </div>
                    ))}
                  </div>
                  <Link to="/contact" className="btn-primary ripple-btn mt-8 inline-flex">
                    Check Your Points <ArrowRight className="w-4 h-4 btn-icon" />
                  </Link>
                </div>
                <div className="hidden lg:block">
                  <div className="glass rounded-2xl p-8">
                    <h3 className="font-bold text-xl mb-6">Quick Eligibility Check</h3>
                    <div className="space-y-4">
                      {["What is your age?", "English test score?", "Work experience (years)?", "Highest qualification?"].map((q) => (
                        <div key={q}>
                          <label className="text-sm text-blue-200 mb-1 block">{q}</label>
                          <select className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-white text-sm focus:ring-2 focus:ring-[var(--cta-orange)] outline-none transition-all duration-300 hover:bg-white/15">
                            <option>Select...</option>
                          </select>
                        </div>
                      ))}
                      <Link to="/contact" className="btn-primary ripple-btn !w-full justify-center mt-4">
                        Get Full Assessment
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-[var(--light-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Our Process</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Australia Visa Application Process</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[
              { step: "1", title: "Assessment", desc: "Free eligibility & points assessment" },
              { step: "2", title: "Skills Assessment", desc: "Professional body assessment" },
              { step: "3", title: "EOI Submission", desc: "Expression of Interest lodgement" },
              { step: "4", title: "Invitation", desc: "Receive invitation to apply" },
              { step: "5", title: "Visa Grant", desc: "Application & visa approval" },
            ].map((s, i) => (
              <ScrollReveal key={s.step} delay={i * 120}>
                <div className="text-center group cursor-default">
                  <div className="w-16 h-16 bg-gradient-to-br from-[var(--visa-blue)] to-[var(--visa-blue-3)] rounded-2xl flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl shadow-lg shadow-blue-200 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-xl group-hover:shadow-blue-300/40 animate-pulse-glow">
                    {s.step}
                  </div>
                  <h3 className="font-bold text-[var(--text-dark)] mb-1 group-hover:text-[var(--visa-blue-3)] transition-colors">{s.title}</h3>
                  <p className="text-sm text-[var(--text-muted)]">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Success Stories</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Australia Visa Success Stories</h2>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Rajesh K.", from: "India", visa: "Subclass 189", text: "Got my Australia PR in just 8 months! VisaHOBe's team was incredible." },
              { name: "Sarah L.", from: "Philippines", visa: "Subclass 500", text: "Studying at University of Melbourne thanks to VisaHOBe's guidance." },
              { name: "Ahmed M.", from: "Bangladesh", visa: "Subclass 190", text: "State nominated visa approved! The team knew exactly what to do." },
            ].map((t, i) => (
              <ScrollReveal key={t.name} delay={i * 150}>
                <div className="bg-[var(--light-bg)] rounded-2xl p-6 border border-gray-100 card-hover card-glow">
                  <div className="flex gap-1 mb-3">
                    {[1,2,3,4,5].map((s) => <Star key={s} className="w-4 h-4 text-yellow-400 fill-yellow-400" />)}
                  </div>
                  <p className="text-sm text-[var(--text-body)] italic mb-3">"{t.text}"</p>
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span className="font-semibold text-[var(--text-dark)]">{t.name}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-[var(--text-muted)]">{t.from}</span>
                    <span className="text-gray-400">•</span>
                    <span className="text-[var(--visa-blue-3)] font-medium">{t.visa}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[var(--light-bg)]">
        <div className="max-w-4xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">FAQ</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Australia Immigration FAQ</h2>
            </div>
          </ScrollReveal>
          <div className="space-y-4">
            {[
              { q: "What is the minimum points required for Australia PR?", a: "You need a minimum of 65 points on the points test for skilled migration visas (Subclass 189, 190, 491). However, competitive scores are usually 80+ for Subclass 189." },
              { q: "How long does Australian PR processing take?", a: "Processing times vary: Subclass 189 takes 6-12 months, Subclass 190 takes 6-9 months, and Subclass 491 takes 6-12 months from invitation." },
              { q: "Do I need IELTS for Australia immigration?", a: "Yes, you need to demonstrate English proficiency through IELTS, PTE Academic, TOEFL iBT, or Cambridge English. A minimum of Competent English (IELTS 6.0) is required." },
              { q: "Can I bring my family to Australia?", a: "Yes, you can include your spouse/partner and dependent children in your visa application. They will receive the same visa rights as you." },
              { q: "What is the cost of Australia PR application?", a: "The visa application fee for Subclass 189 is approximately AUD 4,640 for the primary applicant. Additional costs include skills assessment, English tests, and health examinations. Contact us for a detailed cost breakdown." },
            ].map((faq, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <details className="group bg-white rounded-2xl border border-gray-100 shadow-sm transition-all duration-300 hover:shadow-md hover:border-[var(--blue-glow)]/30">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-semibold text-[var(--text-dark)] hover:text-[var(--visa-blue-3)] transition-colors">
                    {faq.q}
                    <ChevronRight className="w-5 h-5 text-gray-400 group-open:rotate-90 transition-transform duration-300 flex-shrink-0 ml-2" />
                  </summary>
                  <div className="px-6 pb-6 text-[var(--text-body)] text-sm leading-relaxed animate-fadeInUp">{faq.a}</div>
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start Your Australia Immigration Today</h2>
            <p className="text-blue-100 mb-8 text-lg">Get a free points assessment and consultation from our MARA registered agents.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="btn-primary ripple-btn text-lg">
                Free Assessment <ArrowRight className="w-5 h-5 btn-icon" />
              </Link>
              <a href={`tel:${COMPANY.phone}`} className="btn-outline">
                Call Us Now
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
