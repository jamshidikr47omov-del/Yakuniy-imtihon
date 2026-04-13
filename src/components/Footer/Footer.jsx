import React, { useEffect, useRef } from "react";
import { Github, Linkedin, Send, Heart, ArrowUp } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const LIBS = [
  "React", "Vite", "TailwindCSS", "TypeScript", "JavaScript",
  "Node.js", "Git", "Redux", "Axios", "Framer Motion",
  "GSAP", "Webpack", "ESLint", "Prettier", "Figma",
  "HTML5", "CSS3", "REST API", "GraphQL", "Docker",
  "Next.js", "Vue", "Sass", "Zustand", "React Query",
];

const FloatingParticles = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const particles = [];
    const count = 22;

    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.textContent = LIBS[i % LIBS.length];
      const size = Math.random() * 4 + 9; // 9–13px
      const startX = Math.random() * 100; // %
      const duration = 12 + Math.random() * 14; // s
      const delay = -(Math.random() * duration); // negative so they start mid-animation
      const opacity = 0.12 + Math.random() * 0.22;
      const hue = Math.random() > 0.5 ? "#a78bfa" : "#67e8f9"; // purple / cyan

      Object.assign(span.style, {
        position: "absolute",
        bottom: "-2rem",
        left: `${startX}%`,
        fontSize: `${size}px`,
        color: hue,
        opacity: opacity,
        fontFamily: "monospace",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        userSelect: "none",
        animation: `footerFloat ${duration}s linear ${delay}s infinite`,
      });

      container.appendChild(span);
      particles.push(span);
    }

    return () => particles.forEach((p) => p.remove());
  }, []);

  return (
    <>
      <style>{`
        @keyframes footerFloat {
          0%   { transform: translateY(0)   rotate(0deg);   opacity: 0; }
          5%   { opacity: 1; }
          90%  { opacity: 0.8; }
          100% { transform: translateY(-260px) rotate(15deg); opacity: 0; }
        }
      `}</style>
      <div
        ref={containerRef}
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
};

const Footer = () => {
  const { t } = useLanguage();
  const socialLinks = [
    { icon: <Github className="w-4 h-4" />, href: "https://github.com/iminboyevmuhhidin-spec", label: "GitHub" },
    { icon: <Linkedin className="w-4 h-4" />, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
    { icon: <Send className="w-4 h-4" />, href: "https://t.me/iminboyev", label: "Telegram" },
  ];

  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#080920] border-t border-white/5 overflow-hidden">
      {/* Floating library name particles */}
      <FloatingParticles />

      {/* Gradient top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/50 to-transparent" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[100px] bg-purple-600/5 rounded-full blur-[60px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Left — Brand */}
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
              <span className="text-white text-xs font-black">J</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400 text-sm">
              <span>© {currentYear}</span>
              <span className="font-semibold text-slate-300">Jamshidbek</span>
              <span>— {t("footer.builtWith")}</span>
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
              <span>{t("footer.using")}</span>
              <span className="text-purple-400 font-medium">React</span>
              <span>&amp;</span>
              <span className="text-cyan-400 font-medium">Tailwind</span>
            </div>
          </div>

          {/* Right — Social + Scroll to top */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/8 flex items-center justify-center text-slate-400 hover:text-white hover:border-purple-500/40 hover:bg-purple-500/15 hover:-translate-y-1 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 cursor-pointer"
              >
                {social.icon}
              </a>
            ))}

            <div className="w-px h-6 bg-white/10 mx-1" />

            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-500/25 flex items-center justify-center text-purple-400 hover:text-white hover:from-purple-500/40 hover:to-cyan-500/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
