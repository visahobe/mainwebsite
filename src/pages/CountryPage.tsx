import { useParams, Link } from "react-router-dom";
import { ArrowRight, CheckCircle, ChevronRight, Briefcase, GraduationCap, Heart, TrendingUp, Star, Shield } from "lucide-react";
import { COMPANY, SERVICE_COUNTRIES } from "../data/company";
import { ScrollReveal } from "../components/ScrollReveal";
import { ParticlesBg } from "../components/FloatingElements";

export function CountryPage() {
  const { slug } = useParams<{ slug: string }>();
  const country = SERVICE_COUNTRIES.find((c) => c.slug === slug);

  if (!country) {
    return (
      <div className="py-32 text-center animate-fadeInUp">
        <h1 className="text-4xl font-bold text-[var(--text-dark)] mb-4">Page Not Found</h1>
        <p className="text-[var(--text-muted)] mb-8">The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn-secondary ripple-btn inline-flex">
          Go Home
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative hero-gradient-blue py-20 md:py-28 overflow-hidden min-h-[70vh] flex items-center">
        <ParticlesBg />
        <div className="absolute inset-0 opacity-20">
          <img src={country.image} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--dark-bg)]/90 to-[var(--dark-navy)]/70" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-blue-200 text-sm mb-6 animate-fadeInDown badge-pulse">
              <span className="text-xl">{country.flag}</span>
              <span>{country.name} Immigration Services</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight animate-fadeInUp">
              {country.name} <span className="text-shimmer">Immigration</span> Services
            </h1>
            <p className="text-lg text-blue-100 mt-6 leading-relaxed max-w-xl animate-fadeInUp delay-200">
              {country.description} Let {COMPANY.name}'s expert team guide you through the entire immigration process.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8 animate-fadeInUp delay-400">
              <Link to="/contact" className="btn-primary ripple-btn text-lg">
                Free Assessment <ArrowRight className="w-5 h-5 btn-icon" />
              </Link>
              <Link to="/services" className="btn-outline">
                All Services
              </Link>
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
                <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Why {country.name}</p>
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Why Migrate to {country.name}?</h2>
                <p className="text-[var(--text-body)] mt-4 leading-relaxed">
                  {country.name} offers excellent opportunities for skilled professionals, students, and families. With a strong economy, world-class infrastructure, and welcoming immigration policies, it's a top choice for global migrants.
                </p>
                <div className="grid sm:grid-cols-2 gap-3 mt-8">
                  {[
                    "Strong economy & job market", "World-class education", "Quality healthcare", "High standard of living",
                    "Multicultural society", "Career growth opportunities", "Path to permanent residency", "Safe & stable environment",
                  ].map((item, i) => (
                    <div key={item} className="flex items-center gap-2 group" style={{ animationDelay: `${i * 60}ms` }}>
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 group-hover:scale-125 transition-transform" />
                      <span className="text-sm text-[var(--text-body)]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="img-zoom rounded-2xl overflow-hidden shadow-xl">
                <img src={country.image} alt={country.name} className="w-full h-96 object-cover" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Visa Types */}
      <section className="py-20 bg-[var(--light-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Visa Categories</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">{country.name} Visa Types</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Briefcase, title: "Work Visas", desc: "Employment-based visas for skilled professionals and workers." },
              { icon: GraduationCap, title: "Student Visas", desc: "Study permits for international students at accredited institutions." },
              { icon: Heart, title: "Family Visas", desc: "Spouse, partner, and dependent visa applications." },
              { icon: TrendingUp, title: "Business Visas", desc: "Investor and entrepreneur immigration pathways." },
            ].map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 120}>
                <Link to="/contact" className="group bg-white rounded-2xl p-6 shadow-sm border border-gray-100 card-hover card-glow block">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4 transition-all duration-500 group-hover:bg-[var(--visa-blue-3)] group-hover:text-white group-hover:scale-110 group-hover:rotate-6 group-hover:shadow-lg group-hover:shadow-blue-300/30">
                    <v.icon className="w-6 h-6 text-[var(--visa-blue-3)] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-[var(--text-dark)] mb-2 group-hover:text-[var(--visa-blue-3)] transition-colors">{v.title}</h3>
                  <p className="text-sm text-[var(--text-muted)]">{v.desc}</p>
                  <span className="mt-3 flex items-center gap-1 text-[var(--visa-blue-3)] text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    Apply Now <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Our Process</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Application Process</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Assessment", desc: "Free eligibility evaluation" },
              { step: "02", title: "Documentation", desc: "Complete document preparation" },
              { step: "03", title: "Application", desc: "Professional submission" },
              { step: "04", title: "Approval", desc: "Visa grant & support" },
            ].map((s, i) => (
              <ScrollReveal key={s.step} delay={i * 150}>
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

      {/* Testimonial */}
      <section className="py-20 bg-[var(--light-bg)]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal direction="scale">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover card-glow">
              <div className="flex justify-center gap-1 mb-4">
                {[1,2,3,4,5].map((s) => <Star key={s} className="w-5 h-5 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-lg text-[var(--text-body)] italic mb-6">
                "{COMPANY.name} made my immigration journey to {country.name} seamless. Their expertise and dedication is unmatched. I highly recommend their services to anyone looking to migrate."
              </p>
              <div className="flex items-center justify-center gap-2">
                <Shield className="w-4 h-4 text-green-500" />
                <span className="font-semibold text-[var(--text-dark)]">Verified Client</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 hero-gradient-blue relative overflow-hidden">
        <ParticlesBg />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start Your {country.name} Immigration Today</h2>
            <p className="text-blue-100 mb-8 text-lg">Get a free assessment and personalized consultation from our experts.</p>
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
