import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";

export function WhatsAppFloat() {
  return (
    <div className="whatsapp-float">
      <a
        href="https://wa.me/13236018257"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 text-white" />
      </a>
    </div>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`back-to-top ${visible ? "visible" : ""}`}
      aria-label="Back to top"
    >
      <div className="w-12 h-12 bg-gradient-to-br from-[var(--visa-blue)] to-[var(--visa-blue-3)] rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all hover:scale-110 hover:-translate-y-1">
        <ArrowUp className="w-5 h-5" />
      </div>
    </button>
  );
}

export function ParticlesBg() {
  return (
    <div className="particles">
      {Array.from({ length: 20 }).map((_, i) => (
        <span
          key={i}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${4 + Math.random() * 6}s`,
            width: `${2 + Math.random() * 4}px`,
            height: `${2 + Math.random() * 4}px`,
          }}
        />
      ))}
    </div>
  );
}
