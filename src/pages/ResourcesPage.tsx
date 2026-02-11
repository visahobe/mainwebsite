import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, ArrowRight, ChevronRight, Calendar, Tag, Clock, BookOpen } from "lucide-react";
import { RESOURCES } from "../data/company";
import { ScrollReveal } from "../components/ScrollReveal";
import { ParticlesBg } from "../components/FloatingElements";

const CATEGORIES = ["All", "Immigration Guide", "Visa Requirements", "Work Visa", "Student Visa", "Immigration Tips", "Industry Insights"];

export function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = RESOURCES.filter((r) => {
    const matchesCategory = activeCategory === "All" || r.category === activeCategory;
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Hero */}
      <section className="relative hero-gradient-blue py-20 md:py-28 overflow-hidden">
        <ParticlesBg />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 right-20 w-72 h-72 bg-[var(--cta-orange)] rounded-full blur-3xl animate-morphBlob" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <p className="text-[var(--cta-orange)] font-semibold text-sm uppercase tracking-wider mb-3 animate-fadeInDown">Knowledge Center</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white animate-fadeInUp">
            Immigration <span className="text-shimmer">Resources</span>
          </h1>
          <p className="text-lg text-blue-100 mt-6 max-w-2xl mx-auto animate-fadeInUp delay-200">
            Expert guides, visa information, and immigration tips to help you navigate your journey abroad.
          </p>
          {/* Search */}
          <div className="max-w-xl mx-auto mt-8 relative animate-fadeInUp delay-400">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-gray-900 placeholder-gray-400 input-animate outline-none shadow-xl text-sm"
            />
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-white border-b sticky top-[104px] md:top-[112px] z-40 backdrop-blur-xl bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-2 py-4 overflow-x-auto scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-400 ripple-btn ${
                  activeCategory === cat
                    ? "bg-gradient-to-r from-[var(--visa-blue)] to-[var(--visa-blue-3)] text-white shadow-md shadow-blue-200/40 scale-105"
                    : "bg-gray-100 text-[var(--text-body)] hover:bg-gray-200 hover:scale-105"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-16 bg-[var(--light-bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured */}
          {activeCategory === "All" && searchQuery === "" && (
            <div className="mb-12">
              <div className="grid lg:grid-cols-2 gap-8">
                <ScrollReveal direction="left">
                  <Link to="/all-resources" className="group bg-white rounded-2xl overflow-hidden shadow-sm card-hover card-glow border border-gray-100 block">
                    <div className="h-64 overflow-hidden img-zoom">
                      <img src={RESOURCES[0].image} alt={RESOURCES[0].title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-sm mb-3">
                        <span className="bg-blue-100 text-[var(--visa-blue-3)] px-3 py-1 rounded-full text-xs font-medium">{RESOURCES[0].category}</span>
                        <span className="text-gray-400 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {RESOURCES[0].date}</span>
                      </div>
                      <h2 className="text-xl font-bold text-[var(--text-dark)] group-hover:text-[var(--visa-blue-3)] transition-colors mb-2">{RESOURCES[0].title}</h2>
                      <p className="text-[var(--text-muted)] text-sm">{RESOURCES[0].excerpt}</p>
                      <span className="mt-4 flex items-center gap-1 text-[var(--visa-blue-3)] text-sm font-medium">
                        Read More <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
                <ScrollReveal direction="right">
                  <div className="space-y-4">
                    {RESOURCES.slice(1, 4).map((r, i) => (
                      <Link key={r.slug} to="/all-resources" className="group flex gap-4 bg-white rounded-xl p-4 shadow-sm card-hover card-glow border border-gray-100" style={{ animationDelay: `${i * 100}ms` }}>
                        <div className="w-28 h-24 flex-shrink-0 rounded-lg overflow-hidden img-zoom">
                          <img src={r.image} alt={r.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 text-xs mb-1">
                            <span className="text-[var(--visa-blue-3)] font-medium">{r.category}</span>
                            <span className="text-gray-400">{r.date}</span>
                          </div>
                          <h3 className="font-semibold text-[var(--text-dark)] group-hover:text-[var(--visa-blue-3)] transition-colors text-sm line-clamp-2">{r.title}</h3>
                          <p className="text-xs text-[var(--text-muted)] mt-1 line-clamp-1">{r.excerpt}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </ScrollReveal>
              </div>
            </div>
          )}

          {/* All Resources Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((r, i) => (
              <ScrollReveal key={r.slug} delay={i * 80}>
                <Link to="/all-resources" className="group bg-white rounded-2xl overflow-hidden shadow-sm card-hover card-glow border border-gray-100 block">
                  <div className="h-48 overflow-hidden relative img-zoom">
                    <img src={r.image} alt={r.title} className="w-full h-full object-cover" />
                    <div className="absolute top-3 left-3">
                      <span className="glass-card text-[var(--visa-blue-3)] px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                        <Tag className="w-3 h-3" /> {r.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {r.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 5 min read</span>
                    </div>
                    <h3 className="font-bold text-[var(--text-dark)] group-hover:text-[var(--visa-blue-3)] transition-colors mb-2">{r.title}</h3>
                    <p className="text-sm text-[var(--text-muted)] line-clamp-2">{r.excerpt}</p>
                    <span className="mt-3 flex items-center gap-1 text-[var(--visa-blue-3)] text-sm font-medium">
                      Read More <ChevronRight className="w-4 h-4 group-hover:translate-x-2 transition-transform duration-300" />
                    </span>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 animate-fadeInUp">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[var(--text-dark)] mb-2">No resources found</h3>
              <p className="text-[var(--text-muted)]">Try adjusting your search or filter criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-white">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-dark)] mb-4">Subscribe to Immigration Updates</h2>
            <p className="text-[var(--text-muted)] mb-8">Stay informed with the latest visa news, policy changes, and immigration tips delivered to your inbox.</p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 rounded-xl input-animate outline-none" />
              <button className="btn-secondary ripple-btn !rounded-xl">Subscribe</button>
            </form>
          </div>
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="py-16 hero-gradient-blue relative overflow-hidden">
        <ParticlesBg />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-white mb-4">Need Personalized Immigration Advice?</h2>
            <p className="text-blue-100 mb-8">Our experts are ready to help you navigate your immigration journey.</p>
            <Link to="/contact" className="btn-primary ripple-btn text-lg inline-flex">
              Book Consultation <ArrowRight className="w-5 h-5 btn-icon" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
