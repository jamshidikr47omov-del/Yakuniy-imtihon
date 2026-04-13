import React from "react";
import { Building2, GraduationCap, Award, Trophy, Star } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

const Experience = () => {
  const { t } = useLanguage();
  const experiences = [
    {
      year: t("experience.items.job1.year"),
      title: t("experience.items.job1.title"),
      company: t("experience.items.job1.company"),
      description: t("experience.items.job1.desc"),
      icon: <Building2 className="w-5 h-5" />,
      gradient: "from-cyan-500 to-blue-600",
      accentColor: "text-cyan-400",
      borderColor: "hover:border-cyan-500/40",
      shadowColor: "hover:shadow-cyan-500/10",
    },
    {
      year: t("experience.items.job2.year"),
      title: t("experience.items.job2.title"),
      company: t("experience.items.job2.company"),
      description: t("experience.items.job2.desc"),
      icon: <Building2 className="w-5 h-5" />,
      gradient: "from-purple-500 to-violet-600",
      accentColor: "text-purple-400",
      borderColor: "hover:border-purple-500/40",
      shadowColor: "hover:shadow-purple-500/10",
    },
    {
      year: t("experience.items.job3.year"),
      title: t("experience.items.job3.title"),
      company: t("experience.items.job3.company"),
      description: t("experience.items.job3.desc"),
      icon: <Building2 className="w-5 h-5" />,
      gradient: "from-pink-500 to-rose-600",
      accentColor: "text-pink-400",
      borderColor: "hover:border-pink-500/40",
      shadowColor: "hover:shadow-pink-500/10",
    },
    {
      year: t("experience.items.edu.year"),
      title: t("experience.items.edu.title"),
      company: t("experience.items.edu.company"),
      description: t("experience.items.edu.desc"),
      icon: <GraduationCap className="w-5 h-5" />,
      gradient: "from-blue-500 to-indigo-600",
      accentColor: "text-blue-400",
      borderColor: "hover:border-blue-500/40",
      shadowColor: "hover:shadow-blue-500/10",
    },
  ];

  const certifications = [
    {
      title: t("experience.certs.c1"),
      subtitle: "Meta Certified",
      icon: <Trophy className="w-8 h-8" />,
      gradient: "from-yellow-400 to-orange-500",
    },
    {
      title: t("experience.certs.c2"),
      subtitle: "Udemy Certification",
      icon: <Award className="w-8 h-8" />,
      gradient: "from-purple-400 to-pink-500",
    },
    {
      title: t("experience.certs.c3"),
      subtitle: "Design Contest 2024",
      icon: <Star className="w-8 h-8" />,
      gradient: "from-cyan-400 to-blue-500",
    },
  ];

  return (
    <div className="bg-[#080920] py-16 sm:py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 bg-cyan-500/10 border border-cyan-500/25 rounded-full text-cyan-400 text-sm font-medium mb-4">
            {t("experience.badge")}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            {t("experience.titlePrefix")}{" "}
            <span className="gradient-text">{t("experience.titleSuffix")}</span>
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-500" />
            <div className="w-2 h-2 rounded-full bg-cyan-500" />
            <div className="h-px w-12 bg-gradient-to-r from-cyan-500 to-transparent" />
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mb-24">
          {/* Center Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-cyan-500 to-purple-500 opacity-30 hidden md:block" />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`flex items-center ${index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
                  } flex-col md:gap-0 gap-4`}
              >
                {/* Content Card */}
                <div
                  className={`w-full md:w-5/12 ${index % 2 === 0 ? "md:text-right md:pr-10" : "md:text-left md:pl-10"
                    }`}
                >
                  <div
                    className={`glass-card rounded-2xl p-6 ${exp.borderColor} ${exp.shadowColor} hover:shadow-xl hover:-translate-y-1 transition-all duration-400`}
                  >
                    <span
                      className={`inline-block px-3 py-1 bg-gradient-to-r ${exp.gradient} bg-opacity-20 rounded-full text-white text-xs font-semibold mb-3`}
                    >
                      {exp.year}
                    </span>
                    <h3 className="text-lg font-bold text-white mb-1">{exp.title}</h3>
                    <p className={`font-semibold text-sm mb-3 ${exp.accentColor}`}>
                      {exp.company}
                    </p>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>

                {/* Center Icon */}
                <div className="relative hidden md:flex items-center justify-center w-2/12">
                  <div
                    className={`w-14 h-14 rounded-full bg-gradient-to-br ${exp.gradient} flex items-center justify-center text-white shadow-xl z-10 hover:scale-110 transition-transform duration-300`}
                  >
                    {exp.icon}
                  </div>
                </div>

                <div className="hidden md:block w-5/12" />
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              {t("experience.certifications")}{" "}
              <span className="gradient-text">{t("experience.awards")}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="glass-card rounded-2xl p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition-all duration-400 group cursor-default"
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cert.gradient} flex items-center justify-center text-white mx-auto mb-5 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
                >
                  {cert.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{cert.title}</h3>
                <p className="text-slate-400 text-sm">{cert.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
