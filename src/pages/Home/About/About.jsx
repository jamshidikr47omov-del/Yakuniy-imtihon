import React, { useEffect, useRef, useState } from "react";
import { Code2, Palette, Zap, Users, Download } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

const About = () => {
  const { t } = useLanguage();
  const [counted, setCounted] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setCounted(true); },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: <Code2 className="w-6 h-6" />,
      title: t("about.features.cleanCode.title"),
      description: t("about.features.cleanCode.description"),
      gradient: "from-purple-500 to-violet-600",
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: t("about.features.uiux.title"),
      description: t("about.features.uiux.description"),
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: t("about.features.performance.title"),
      description: t("about.features.performance.description"),
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: t("about.features.collaboration.title"),
      description: t("about.features.collaboration.description"),
      gradient: "from-pink-500 to-rose-600",
    },
  ];

  const techStack = [
    { name: "HTML5", icon: "🌐", color: "from-orange-500 to-red-500" },
    { name: "CSS3", icon: "🎨", color: "from-blue-500 to-cyan-500" },
    { name: "JavaScript", icon: "⚡", color: "from-yellow-500 to-orange-500" },
    { name: "React", icon: "⚛️", color: "from-cyan-500 to-blue-500" },
    { name: "Tailwind", icon: "🎯", color: "from-cyan-400 to-blue-500" },
    { name: "Figma", icon: "🖌️", color: "from-purple-500 to-pink-500" },
    { name: "TypeScript", icon: "📘", color: "from-blue-600 to-blue-400" },
    { name: "Git", icon: "🔧", color: "from-orange-600 to-red-600" },
  ];

  const stats = [
    { number: "3+", label: t("hero.stats.experience") },
    { number: "50+", label: t("hero.stats.projects") },
    { number: "20+", label: t("hero.stats.clients") },
  ];

  return (
    <div ref={sectionRef} className="bg-[#0a0b1e] py-16 sm:py-24 px-4 relative overflow-hidden">
      {/* Decorative gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 bg-purple-500/10 border border-purple-500/25 rounded-full text-purple-400 text-sm font-medium mb-4">
            {t("about.badge")}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            {t("about.titlePrefix")} <span className="gradient-text">{t("about.titleSuffix")}</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-purple-500" />
            <div className="w-2 h-2 rounded-full bg-purple-500" />
            <div className="h-px w-12 bg-gradient-to-r from-purple-500 to-transparent" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Column */}
          <div className="space-y-6">
            {/* About Text Card */}
            <div className="glass-card rounded-2xl p-8 hover:shadow-xl hover:shadow-purple-500/10 transition-all duration-500">
              <p className="text-slate-300 leading-relaxed mb-4 text-base">
                {t("about.description1")}
              </p>
              <p className="text-slate-300 leading-relaxed mb-4 text-base">
                {t("about.description2")}
              </p>
              <p className="text-slate-300 leading-relaxed text-base">
                {t("about.description3")}
              </p>

              <button className="mt-6 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl font-medium hover:from-purple-500 hover:to-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5">
                <Download className="w-4 h-4" />
                {t("about.downloadCv")}
              </button>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="glass-card rounded-xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group cursor-default"
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="text-white font-bold mb-1 text-sm">{feature.title}</h3>
                  <p className="text-slate-400 text-xs leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Tech Stack */}
            <div className="glass-card rounded-2xl p-8">
              <h3 className="text-xl font-bold text-white mb-6 text-center">
                🛠️ {t("about.techStack")}
              </h3>
              <div className="grid grid-cols-4 gap-3">
                {techStack.map((tech, index) => (
                  <div
                    key={index}
                    className="group relative p-3 rounded-xl bg-white/3 border border-white/8 flex flex-col items-center justify-center hover:border-purple-500/50 hover:bg-purple-500/10 hover:-translate-y-1 transition-all duration-300 cursor-default"
                  >
                    <div className="text-2xl mb-1.5 group-hover:scale-125 transition-transform duration-300">
                      {tech.icon}
                    </div>
                    <span className="text-slate-400 text-[10px] font-medium group-hover:text-white transition-colors">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="glass-card rounded-2xl p-6 text-center hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div
                    className={`text-3xl font-black gradient-text mb-2 transition-all duration-1000 ${counted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                      }`}
                    style={{ transitionDelay: `${index * 0.15}s` }}
                  >
                    {stat.number}
                  </div>
                  <div className="text-slate-400 text-xs font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
