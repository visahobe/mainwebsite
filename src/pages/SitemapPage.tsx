import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { ScrollReveal } from "../components/ScrollReveal";
import { ParticlesBg } from "../components/FloatingElements";

export function SitemapPage() {
  const sections = [
    {
      title: "Main Pages",
      links: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about" },
        { label: "Services", href: "/services" },
        { label: "Resources", href: "/all-resources" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
    {
      title: "Immigration Services",
      links: [
        { label: "Australia Immigration Services", href: "/australia-immigration-services" },
        { label: "Canada Immigration Services", href: "/canada-immigration-services" },
        { label: "UK Immigration Services", href: "/uk-immigration-services" },
        { label: "US Immigration Services", href: "/us-immigration-services" },
        { label: "Singapore Immigration Services", href: "/singapore-immigration-services" },
        { label: "Germany Immigration Services", href: "/germany-immigration-services" },
        { label: "Japan Immigration Services", href: "/japan-immigration-services" },
        { label: "New Zealand Immigration Services", href: "/nz-immigration-services" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Sitemap", href: "/sitemap" },
      ],
    },
  ];

  return (
    <div>
      <section className="hero-gradient-blue py-20 relative overflow-hidden">
        <ParticlesBg />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white animate-fadeInUp">Sitemap</h1>
          <p className="text-blue-200 mt-4 animate-fadeInUp delay-200">Navigate all pages on our website</p>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-10">
            {sections.map((section, si) => (
              <ScrollReveal key={section.title} delay={si * 150}>
                <div>
                  <h2 className="text-xl font-bold text-[var(--text-dark)] mb-4 pb-2 border-b-2 border-gradient-to-r from-[var(--visa-blue-3)] to-transparent">{section.title}</h2>
                  <ul className="space-y-2">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link to={link.href} className="flex items-center gap-1 text-[var(--text-body)] hover:text-[var(--visa-blue-3)] transition-all duration-300 text-sm hover:translate-x-2 group">
                          <ChevronRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-[var(--cta-orange)] transition-colors" />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
