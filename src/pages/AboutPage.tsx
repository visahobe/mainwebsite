import { Link } from "react-router-dom";
import { CheckCircle, Users, Globe, Award, Target, Star, ArrowRight, Shield, Clock, Heart, Briefcase } from "lucide-react";
import { COMPANY, STATS } from "../data/company";
import { ScrollReveal } from "../components/ScrollReveal";
import { ParticlesBg } from "../components/FloatingElements";

export function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative hero-gradient-blue py-20 md:py-28 overflow-hidden">
        <ParticlesBg />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-20 w-72 h-72 bg-[var(--cta-orange)] rounded-full blur-3xl animate-morphBlob" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-3 animate-fadeInDown">About Us</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white animate-fadeInUp">
            About <span className="text-shimmer">{COMPANY.name}</span>
          </h1>
          <p className="text-lg text-blue-100 mt-6 max-w-2xl mx-auto leading-relaxed animate-fadeInUp delay-200">
            Your trusted global recruiter and visa partner, helping thousands of individuals and families achieve their immigration dreams since our founding.
          </p>
          <div className="flex flex-wrap justify-center gap-8 mt-12 animate-fadeInUp delay-400">
            {STATS.map((stat, i) => (
              <div key={stat.label} className="text-center animate-countUp" style={{ animationDelay: `${600 + i * 200}ms` }}>
                <p className="text-3xl md:text-4xl font-bold text-[var(--cta-orange)] animate-textGlow">{stat.value}</p>
                <p className="text-sm text-blue-200 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Our Story</p>
                <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Building Dreams, One Visa at a Time</h2>
                <p className="text-[var(--text-body)] mt-6 leading-relaxed">
                  {COMPANY.fullName} was founded with a simple mission: to make global immigration accessible, transparent, and successful for everyone. What started as a small consultancy has grown into a trusted name in the immigration industry, with offices in Singapore and Bangladesh.
                </p>
                <p className="text-[var(--text-body)] mt-4 leading-relaxed">
                  Our team of licensed immigration professionals brings decades of combined experience across 50+ countries. We understand that immigration is not just a process—it's a life-changing journey, and we're committed to making it as smooth as possible.
                </p>
                <p className="text-[var(--text-body)] mt-4 leading-relaxed">
                  As a registered company in Singapore (UEN: {COMPANY.uen}), we adhere to the highest standards of professionalism and ethical practice. Every case receives personalized attention from our dedicated team.
                </p>
                <div className="grid grid-cols-2 gap-4 mt-8">
                  {[
                    { icon: Shield, label: "Licensed & Registered" },
                    { icon: Globe, label: "50+ Countries" },
                    { icon: Users, label: "Expert Team" },
                    { icon: Award, label: "98% Success Rate" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2 bg-blue-50 rounded-xl p-3 transition-all duration-300 hover:bg-blue-100 hover:scale-105 cursor-default group">
                      <item.icon className="w-5 h-5 text-[var(--visa-blue-3)] group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-[var(--text-body)]">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="relative">
                <div className="img-zoom rounded-2xl overflow-hidden shadow-xl">
                  <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80" alt="Our team" className="w-full" />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-[var(--visa-blue)] to-[var(--visa-blue-3)] rounded-2xl shadow-xl p-6 text-white animate-pulse-glow">
                  <p className="text-3xl font-bold">10+</p>
                  <p className="text-sm text-blue-200">Years of Excellence</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[var(--light-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal direction="left">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover card-glow h-full">
                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 hover:bg-[var(--visa-blue-3)] hover:text-white group cursor-default">
                  <Target className="w-7 h-7 text-[var(--visa-blue-3)]" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--text-dark)] mb-4">Our Mission</h3>
                <p className="text-[var(--text-body)] leading-relaxed">
                  To provide world-class immigration services that empower individuals and families to achieve their global mobility goals. We are committed to transparency, excellence, and client satisfaction in every case we handle.
                </p>
                <ul className="mt-4 space-y-2">
                  {["Transparent & ethical practices", "Client-first approach", "Continuous education & updates", "Accessible global services"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[var(--text-body)]">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 card-hover card-glow h-full">
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 hover:bg-[var(--cta-orange)] hover:text-white cursor-default">
                  <Star className="w-7 h-7 text-[var(--cta-orange)]" />
                </div>
                <h3 className="text-2xl font-bold text-[var(--text-dark)] mb-4">Our Vision</h3>
                <p className="text-[var(--text-body)] leading-relaxed">
                  To be the world's most trusted immigration partner, known for our integrity, expertise, and commitment to making dreams of global mobility a reality for people from every corner of the world.
                </p>
                <ul className="mt-4 space-y-2">
                  {["Global leader in immigration", "Technology-driven solutions", "Industry-best success rates", "Inclusive & diverse workforce"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[var(--text-body)]">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Our Values</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">What Drives Us Every Day</h2>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: "Integrity", desc: "We maintain the highest ethical standards in all our dealings.", color: "blue" },
              { icon: Heart, title: "Empathy", desc: "We understand the emotional journey of immigration and provide compassionate support.", color: "red" },
              { icon: Award, title: "Excellence", desc: "We strive for perfection in every application and consultation.", color: "orange" },
              { icon: Users, title: "Collaboration", desc: "We work as a team with our clients to achieve the best outcomes.", color: "green" },
            ].map((v, i) => (
              <ScrollReveal key={v.title} delay={i * 120}>
                <div className="text-center p-6 rounded-2xl border border-gray-100 card-hover card-glow cursor-default group">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 ${
                    v.color === "blue" ? "bg-blue-100 text-[var(--visa-blue-3)] group-hover:bg-[var(--visa-blue-3)] group-hover:text-white group-hover:shadow-lg group-hover:shadow-blue-300/40" :
                    v.color === "red" ? "bg-red-100 text-red-600 group-hover:bg-red-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-red-300/40" :
                    v.color === "orange" ? "bg-orange-100 text-[var(--cta-orange)] group-hover:bg-[var(--cta-orange)] group-hover:text-white group-hover:shadow-lg group-hover:shadow-orange-300/40" :
                    "bg-green-100 text-green-600 group-hover:bg-green-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-green-300/40"
                  }`}>
                    <v.icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-bold text-[var(--text-dark)] text-lg mb-2 group-hover:text-[var(--visa-blue-3)] transition-colors">{v.title}</h3>
                  <p className="text-sm text-[var(--text-muted)]">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-[var(--light-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Our Team</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Meet Our Expert Team</h2>
              <p className="text-[var(--text-muted)] mt-4">Our team of licensed immigration professionals is dedicated to your success.</p>
            </div>
          </ScrollReveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Sarah Chen", role: "Chief Immigration Officer", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80" },
              { name: "David Rahman", role: "Senior Visa Consultant", img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=300&q=80" },
              { name: "Priya Nair", role: "Australia Immigration Lead", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80" },
              { name: "James Wilson", role: "Client Relations Manager", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80" },
            ].map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 120}>
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 card-hover card-glow group">
                  <div className="h-64 overflow-hidden img-zoom">
                    <img src={member.img} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="font-bold text-[var(--text-dark)] group-hover:text-[var(--visa-blue-3)] transition-colors">{member.name}</h3>
                    <p className="text-sm text-[var(--text-muted)] mt-1">{member.role}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-2">Our Offices</p>
              <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-dark)]">Global Locations</h2>
            </div>
          </ScrollReveal>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { ...COMPANY.branches.singapore, flag: "🇸🇬" },
              { ...COMPANY.branches.bangladesh, flag: "🇧🇩" },
            ].map((office, i) => (
              <ScrollReveal key={office.label} delay={i * 200} direction={i === 0 ? "left" : "right"}>
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-100 card-hover card-glow">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-4xl transition-transform duration-500 hover:scale-125 hover:rotate-12 cursor-default">{office.flag}</span>
                    <div>
                      <h3 className="font-bold text-[var(--text-dark)] text-lg">{office.label}</h3>
                      <p className="text-sm text-[var(--text-muted)]">Reg: {office.regNumber}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--text-body)] font-medium mb-2">{office.name}</p>
                  <div className="flex items-start gap-2 text-sm text-[var(--text-muted)] mb-2">
                    <Clock className="w-4 h-4 mt-0.5 text-[var(--blue-glow)] flex-shrink-0" />
                    <span>{office.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
                    <Briefcase className="w-4 h-4 text-[var(--blue-glow)] flex-shrink-0" />
                    <span>Mon-Fri: 9:00 AM - 6:00 PM</span>
                  </div>
                </div>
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
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Start Your Immigration Journey?</h2>
            <p className="text-blue-100 mb-8 text-lg">Contact our team for a free assessment and personalized consultation.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/contact" className="btn-primary ripple-btn text-lg">
                Free Assessment <ArrowRight className="w-5 h-5 btn-icon" />
              </Link>
              <Link to="/services" className="btn-outline">
                View Services
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
