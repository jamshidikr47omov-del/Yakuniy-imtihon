import React, { useEffect, useRef, useState } from "react";
import { Monitor, Code2, Layers, Smartphone, GitBranch, Users } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

const Skills = () => {
  const { t } = useLanguage();
  const [animated, setAnimated] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const skills = [
    {
      icon: <Monitor className="w-6 h-6" />,
      title: t("skills.items.responsive.title"),
      description: t("skills.items.responsive.description"),
      gradient: "from-purple-500 to-violet-600",
    },
    {
      icon: <Code2 className="w-6 h-6" />,
      title: t("skills.items.cleanCode.title"),
      description: t("skills.items.cleanCode.description"),
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      icon: <Layers className="w-6 h-6" />,
      title: t("skills.items.ui.title"),
      description: t("skills.items.ui.description"),
      gradient: "from-pink-500 to-rose-600",
    },
    {
      icon: <Smartphone className="w-6 h-6" />,
      title: t("skills.items.browser.title"),
      description: t("skills.items.browser.description"),
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: <GitBranch className="w-6 h-6" />,
      title: t("skills.items.git.title"),
      description: t("skills.items.git.description"),
      gradient: "from-green-500 to-emerald-600",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: t("skills.items.team.title"),
      description: t("skills.items.team.description"),
      gradient: "from-indigo-500 to-purple-600",
    },
  ];

  const technicalSkills = [
    { name: "ReactJS", level: 95, color: "from-cyan-500 to-blue-500" },
    { name: "JavaScript / ES6+", level: 90, color: "from-yellow-500 to-orange-500" },
    { name: "TypeScript", level: 85, color: "from-blue-500 to-indigo-500" },
    { name: "Tailwind CSS", level: 92, color: "from-cyan-400 to-sky-500" },
    { name: "HTML5 / CSS3", level: 98, color: "from-orange-500 to-red-500" },
    { name: "Git & GitHub", level: 88, color: "from-orange-600 to-red-600" },
  ];

  return (
    <div ref={sectionRef} className="bg-[#0a0b1e] py-16 sm:py-24 px-4 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/25 rounded-full text-cyan-400 text-sm font-medium mb-4">
            {t("skills.badge")}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            {t("skills.titlePrefix")}{" "}
            <span className="gradient-text">{t("skills.titleSuffix")}</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-500" />
            <div className="w-2 h-2 rounded-full bg-cyan-500" />
            <div className="h-px w-12 bg-gradient-to-r from-cyan-500 to-transparent" />
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mb-12 sm:mb-16">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-6 group hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/15 transition-all duration-400 cursor-default"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.gradient} flex items-center justify-center text-white mb-5 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300`}
              >
                {skill.icon}
              </div>
              <h3 className="text-base font-bold text-white mb-2">{skill.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{skill.description}</p>
            </div>
          ))}
        </div>

        {/* Technical Proficiency */}
        <div className="glass-card rounded-3xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-black text-white mb-2">
              {t("skills.proficiency")}
            </h3>
            <p className="text-slate-400 text-sm">{t("skills.proficiencyDesc")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 md:gap-x-16 gap-y-6 sm:gap-y-7">
            {technicalSkills.map((skill, index) => (
              <div key={index} className="group">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-slate-200 text-sm font-semibold">{skill.name}</span>
                  <span
                    className={`text-sm font-bold bg-gradient-to-r ${skill.color} bg-clip-text text-transparent`}
                  >
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full h-2.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <div
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full transition-all duration-1000 ease-out relative overflow-hidden`}
                    style={{
                      width: animated ? `${skill.level}%` : "0%",
                      transitionDelay: `${index * 0.1}s`,
                    }}
                  >
                    <div className="absolute inset-0 shimmer-bg" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
