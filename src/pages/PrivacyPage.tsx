import { COMPANY } from "../data/company";
import { ScrollReveal } from "../components/ScrollReveal";
import { ParticlesBg } from "../components/FloatingElements";

export function PrivacyPage() {
  return (
    <div>
      <section className="hero-gradient-blue py-20 relative overflow-hidden">
        <ParticlesBg />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white animate-fadeInUp">Privacy Policy</h1>
          <p className="text-blue-200 mt-4 animate-fadeInUp delay-200">Last updated: January 2025</p>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="space-y-8 text-[var(--text-body)] leading-relaxed">
            {[
              { title: "1. Information We Collect", content: `${COMPANY.fullName} collects personal information that you voluntarily provide when you use our services, including your name, email address, phone number, nationality, passport details, educational qualifications, and employment history.` },
              { title: "2. How We Use Your Information", content: "We use the information we collect to: process your visa and immigration applications, communicate with you about your case, provide immigration consultation services, comply with legal requirements, and improve our services." },
              { title: "3. Data Security", content: "We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction. All data is encrypted and stored securely." },
              { title: "4. Data Sharing", content: "We do not sell your personal information. We may share your data with government immigration authorities as required for your visa application, and with trusted partners who assist in processing your application." },
              { title: "5. Your Rights", content: `You have the right to access, correct, or delete your personal data. You may also object to processing or request data portability. Contact us at ${COMPANY.email} to exercise these rights.` },
              { title: "6. Contact Us", content: `${COMPANY.fullName}\nUEN: ${COMPANY.uen}\nAddress: ${COMPANY.branches.singapore.address}\nEmail: ${COMPANY.email}\nPhone: ${COMPANY.phone}` },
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
