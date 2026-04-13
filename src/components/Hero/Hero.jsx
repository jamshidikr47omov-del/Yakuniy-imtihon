import React, { useState, useEffect } from "react";
import { Github, Linkedin, Send, ArrowDown, Code, Sparkles } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const Hero = () => {
  const { t } = useLanguage();
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = t("hero.roles");

  useEffect(() => {
    const currentTitle = titles[currentIndex];
    const speed = isDeleting ? 80 : 160;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentTitle.slice(0, displayText.length + 1));
        if (displayText === currentTitle) {
          setTimeout(() => setIsDeleting(true), 2200);
        }
      } else {
        setDisplayText(currentTitle.slice(0, displayText.length - 1));
        if (displayText === "") {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [displayText, currentIndex, isDeleting]);

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, href: "https://github.com/iminboyevmuhhidin-spec", label: "GitHub" },
    { icon: <Linkedin className="w-5 h-5" />, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
    { icon: <Send className="w-5 h-5" />, href: "https://t.me/iminboyev", label: "Telegram" },
  ];

  const handleScroll = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      window.history.pushState(null, "", href);
    }
  };

  return (
    <section className="min-h-screen bg-[#0a0b1e] relative overflow-hidden pt-16 grid-bg">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/5 w-[500px] h-[500px] bg-purple-600/8 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 left-1/5 w-[400px] h-[400px] bg-cyan-600/8 rounded-full blur-[100px] animate-float-slow" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-800/5 rounded-full blur-[150px]" />

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-purple-400/40"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
              animation: `float ${4 + i * 0.8}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}

        {/* ✨ Twinkling Stars — left half only (chap ustun, rasm oldida emas) */}
        <style>{`
          @keyframes twinkle {
            0%, 100% { opacity: 0; transform: scale(0.6); }
            30%       { opacity: 1; transform: scale(1.15); }
            60%       { opacity: 0.5; transform: scale(0.9); }
          }
        `}</style>
        {[
          { left: "3%", top: "12%", size: 2, dur: 3.2, delay: 0 },
          { left: "8%", top: "68%", size: 1.5, dur: 4.1, delay: 0.7 },
          { left: "13%", top: "35%", size: 3, dur: 2.8, delay: 1.2 },
          { left: "18%", top: "80%", size: 1.5, dur: 5.0, delay: 0.3 },
          { left: "22%", top: "22%", size: 2, dur: 3.6, delay: 1.8 },
          { left: "6%", top: "50%", size: 1, dur: 4.5, delay: 2.1 },
          { left: "28%", top: "60%", size: 2.5, dur: 3.0, delay: 0.9 },
          { left: "33%", top: "14%", size: 1.5, dur: 4.8, delay: 1.5 },
          { left: "10%", top: "90%", size: 2, dur: 3.9, delay: 2.6 },
          { left: "38%", top: "45%", size: 1, dur: 5.2, delay: 0.5 },
          { left: "25%", top: "75%", size: 3, dur: 2.6, delay: 3.0 },
          { left: "42%", top: "28%", size: 1.5, dur: 4.3, delay: 1.1 },
          { left: "16%", top: "55%", size: 2, dur: 3.5, delay: 2.4 },
          { left: "44%", top: "88%", size: 1, dur: 6.0, delay: 0.2 },
          { left: "36%", top: "8%", size: 2.5, dur: 3.3, delay: 1.7 },
          { left: "5%", top: "30%", size: 1.5, dur: 4.7, delay: 3.3 },
          { left: "30%", top: "92%", size: 1, dur: 5.5, delay: 2.8 },
          { left: "20%", top: "42%", size: 2, dur: 2.9, delay: 0.6 },
        ].map((star, i) => (
          <div
            key={`star-${i}`}
            style={{
              position: "absolute",
              left: star.left,
              top: star.top,
              width: `${star.size}px`,
              height: `${star.size}px`,
              borderRadius: "50%",
              background: i % 3 === 0
                ? "rgba(167,139,250,0.9)"   // purple
                : i % 3 === 1
                  ? "rgba(255,255,255,0.85)"  // white
                  : "rgba(103,232,249,0.85)", // cyan
              boxShadow: i % 3 === 0
                ? `0 0 ${star.size * 2}px rgba(167,139,250,0.6)`
                : i % 3 === 1
                  ? `0 0 ${star.size * 2}px rgba(255,255,255,0.5)`
                  : `0 0 ${star.size * 2}px rgba(103,232,249,0.5)`,
              animation: `twinkle ${star.dur}s ease-in-out ${star.delay}s infinite`,
            }}
          />
        ))}
      </div>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-4rem)] py-12">
          {/* Left Column */}
          <div className="space-y-6 sm:space-y-8 animate-slide-up text-center lg:text-left">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 sm:py-2.5 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/25 rounded-full backdrop-blur-sm">
              <div className="relative flex items-center">
                <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 bg-green-400 rounded-full" />
                <span className="absolute w-2 h-2 sm:w-2.5 sm:h-2.5 bg-green-400 rounded-full animate-ping opacity-75" />
              </div>
              <span className="text-xs sm:text-sm font-medium text-slate-300">
                {t("contact.info.available")}
              </span>
              <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />
            </div>

            {/* Name */}
            <div>
              <p className="text-slate-400 text-base sm:text-lg mb-2 font-medium">
                {t("hero.hello")}{" "}
                <span className="text-purple-400 font-semibold">Jamshidbek</span> 👋
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-4 sm:mb-6">
                {t("hero.frontend")}
                <br />
                <span className="gradient-text">{displayText}</span>
                <span className="inline-block w-0.5 h-10 sm:h-14 md:h-16 lg:h-20 bg-purple-500 ml-1 animate-pulse align-middle" />
              </h1>
              <p className="text-slate-400 text-base sm:text-lg md:text-xl max-w-xl leading-relaxed mx-auto lg:mx-0">
                {t("hero.description")}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
              <a
                href="#projects"
                onClick={(e) => handleScroll(e, "#projects")}
                className="group relative px-8 py-3.5 text-white rounded-xl font-semibold overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/40 hover:-translate-y-0.5"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-500 transition-all duration-300 group-hover:from-purple-500 group-hover:to-cyan-500" />
                <span className="relative flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  {t("hero.viewWork")}
                </span>
              </a>

              <a
                href="#contact"
                onClick={(e) => handleScroll(e, "#contact")}
                className="group px-8 py-3.5 bg-transparent border-2 border-slate-600 text-white rounded-xl font-semibold hover:border-purple-500 hover:bg-purple-500/10 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer flex items-center gap-2"
              >
                <span className="relative flex items-center gap-2">
                  <Send className="w-4 h-4 group-hover:text-purple-400 transition-colors" />
                  {t("hero.contactMe")}
                </span>
              </a>
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2">
              <span className="text-slate-500 text-sm">{t("hero.followMe")}</span>
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-purple-500/50 hover:bg-purple-500/15 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* Stats Row */}
            <div className="flex items-center justify-center lg:justify-start gap-6 sm:gap-8 pt-4 border-t border-white/5 overflow-x-auto">
              {[
                { number: "3+", label: t("hero.stats.experience") },
                { number: "50+", label: t("hero.stats.projects") },
                { number: "20+", label: t("hero.stats.clients") },
              ].map((stat, i) => (
                <div key={i} className="text-center min-w-[80px]">
                  <div className="text-2xl font-black gradient-text">{stat.number}</div>
                  <div className="text-slate-500 text-[10px] sm:text-xs mt-1 uppercase tracking-wider">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="flex items-center justify-center lg:justify-end mt-8 lg:mt-0">
            <div className="relative">
              {/* Outer rotating ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 opacity-20 blur-xl animate-glow-pulse" />

              {/* Rotating gradient border */}
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-purple-500 via-cyan-400 to-purple-500 animate-spin" style={{ animationDuration: "8s" }} />

              {/* Image Container */}
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-[#0a0b1e]">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop"
                  alt="Jamshidbek - Frontend Developer"
                  className="w-full h-full object-cover"
                />
                {/* Image overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 to-transparent" />
              </div>

              {/* Floating badge — Skills */}
              <div className="absolute -bottom-4 -left-4 glass-card rounded-2xl px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-2 sm:gap-3 shadow-xl shadow-purple-500/20 animate-float">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-base sm:text-lg">
                  ⚛️
                </div>
                <div>
                  <div className="text-white text-xs sm:text-sm font-semibold">React Expert</div>
                  <div className="text-slate-400 text-[10px] sm:text-xs">95% proficiency</div>
                </div>
              </div>

              {/* Floating badge — Experience */}
              <div className="absolute -top-4 -right-4 glass-card rounded-2xl px-3 py-2 sm:px-4 sm:py-3 shadow-xl shadow-cyan-500/20 animate-float-slow">
                <div className="text-center">
                  <div className="text-xl sm:text-2xl font-black gradient-text">3+</div>
                  <div className="text-slate-400 text-[10px] sm:text-xs">Years Exp.</div>
                </div>
              </div>

              {/* Orbiting Tech Pills — only on large screens */}
              <style>{`
                @keyframes orbitCW {
                  from { transform: rotate(var(--start-deg)) translateX(var(--r)) rotate(calc(-1 * var(--start-deg))); }
                  to   { transform: rotate(calc(var(--start-deg) + 360deg)) translateX(var(--r)) rotate(calc(-1 * (var(--start-deg) + 360deg))); }
                }
                @keyframes orbitCCW {
                  from { transform: rotate(var(--start-deg)) translateX(var(--r)) rotate(calc(-1 * var(--start-deg))); }
                  to   { transform: rotate(calc(var(--start-deg) - 360deg)) translateX(var(--r)) rotate(calc(-1 * (var(--start-deg) - 360deg))); }
                }
                .tech-pill {
                  position: absolute;
                  top: 50%;
                  left: 50%;
                  margin-top: -14px;
                  margin-left: -28px;
                  display: flex;
                  align-items: center;
                  gap: 5px;
                  padding: 4px 10px;
                  border-radius: 999px;
                  background: rgba(10, 11, 30, 0.82);
                  border: 1px solid rgba(167, 139, 250, 0.30);
                  backdrop-filter: blur(8px);
                  font-size: 11px;
                  font-weight: 600;
                  white-space: nowrap;
                  box-shadow: 0 0 12px rgba(167,139,250,0.18);
                }
                .tech-pill-cyan {
                  border-color: rgba(103, 232, 249, 0.30);
                  box-shadow: 0 0 12px rgba(103,232,249,0.18);
                }
              `}</style>

              {/* Orbit ring 1 — hidden on small screens */}
              <div className="hidden lg:block">
                {[
                  { label: "React", emoji: "⚛️", color: "text-purple-300", deg: 0 },
                  { label: "TypeScript", emoji: "🔷", color: "text-cyan-300", deg: 90 },
                  { label: "Vite", emoji: "⚡", color: "text-purple-300", deg: 180 },
                  { label: "TailwindCSS", emoji: "🎨", color: "text-cyan-300", deg: 270 },
                ].map(({ label, emoji, color, deg }) => (
                  <span
                    key={label}
                    className={`tech-pill ${color.includes("cyan") ? "tech-pill-cyan" : ""}`}
                    style={{
                      "--start-deg": `${deg}deg`,
                      "--r": "200px",
                      animation: `orbitCW 18s linear infinite`,
                      animationDelay: `${-deg / 360 * 18}s`,
                      color: "inherit",
                    }}
                  >
                    <span>{emoji}</span>
                    <span className={color}>{label}</span>
                  </span>
                ))}
              </div>

              {/* Orbit ring 2 — hidden on small screens */}
              <div className="hidden lg:block">
                {[
                  { label: "Node.js", emoji: "🟢", color: "text-emerald-400", deg: 45 },
                  { label: "Git", emoji: "🔀", color: "text-orange-400", deg: 135 },
                  { label: "Redux", emoji: "🔮", color: "text-purple-300", deg: 225 },
                  { label: "Figma", emoji: "🖌️", color: "text-pink-400", deg: 315 },
                ].map(({ label, emoji, color, deg }) => (
                  <span
                    key={label}
                    className="tech-pill tech-pill-cyan"
                    style={{
                      "--start-deg": `${deg}deg`,
                      "--r": "155px",
                      animation: `orbitCCW 13s linear infinite`,
                      animationDelay: `${-deg / 360 * 13}s`,
                    }}
                  >
                    <span>{emoji}</span>
                    <span className={color}>{label}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group animate-bounce">
          <a
            href="#about"
            onClick={(e) => handleScroll(e, "#about")}
            className="flex flex-col items-center gap-2 text-slate-500 hover:text-purple-400 transition-colors duration-300"
          >
            <span className="text-xs font-medium">{t("hero.scrollDown")}</span>
            <ArrowDown className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
