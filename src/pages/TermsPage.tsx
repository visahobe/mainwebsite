import { COMPANY } from "../data/company";
import { ScrollReveal } from "../components/ScrollReveal";
import { ParticlesBg } from "../components/FloatingElements";

export function TermsPage() {
  return (
    <div>
      <section className="hero-gradient-blue py-20 relative overflow-hidden">
        <ParticlesBg />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white animate-fadeInUp">Terms of Service</h1>
          <p className="text-blue-200 mt-4 animate-fadeInUp delay-200">Last updated: January 2025</p>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-8 text-[var(--text-body)] leading-relaxed">
            {[
              { title: "1. Acceptance of Terms", content: `By accessing and using the services provided by ${COMPANY.fullName} (UEN: ${COMPANY.uen}), you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.` },
              { title: "2. Services Description", content: "We provide immigration consulting, visa application assistance, global recruitment services, and related advisory services. Our services include eligibility assessments, document preparation, application submission, and post-landing support." },
              { title: "3. Client Responsibilities", content: "Clients must provide accurate and truthful information. Any false or misleading information may result in visa refusal and termination of our services. Clients are responsible for meeting all deadlines and requirements communicated by our team." },
              { title: "4. Fees and Payments", content: "Our service fees are communicated upfront before engagement. Government fees and third-party charges are separate and subject to change. Refund policies are outlined in individual service agreements." },
              { title: "5. Disclaimer", content: `While we strive for the highest success rate, ${COMPANY.name} cannot guarantee visa approval as final decisions rest with immigration authorities. Our success rate of 98% is based on historical data and does not guarantee future outcomes.` },
              { title: "6. Contact Information", content: `${COMPANY.fullName}\nAddress: ${COMPANY.branches.singapore.address}\nEmail: ${COMPANY.email}\nPhone: ${COMPANY.phone}` },
            ].map((section, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div>
                  <h2 className="text-2xl font-bold text-[var(--text-dark)] mb-4">{section.title}</h2>
                  <p className="whitespace-pre-line">{section.content}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
