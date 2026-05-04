import React, { useState } from "react";
import { ExternalLink, Github, Star } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

const Projects = () => {
  const { t } = useLanguage();
  const [hoveredId, setHoveredId] = useState(null);

  const projects = [
    {
      id: 1,
      title: "DentaPro - Stomatologiya", // 1-loyiha
      description: "Zamonaviy stomatologiya klinikasi uchun landing page. To'liq responsiv va toza dizayn.",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
      tags: ["React", "Tailwind", "UI/UX"],
      liveDemo: "https://stately-cocada-703c2c.netlify.app/",
      github: "https://github.com/iminboyevmuhhidin-spec",
      featured: true,
    },
    {
      id: 2,
      title: "Gourmet Restaurant", // 2-loyiha
      description: "Restoran uchun onlayn menyu va bron qilish tizimiga ega bo'lgan interaktiv veb-sayt.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      tags: ["React", "JavaScript", "CSS"],
      liveDemo: "https://stately-cocada-703c2c.netlify.app/", // Bu yerga restoran linkini qo'ysangiz ham bo'ladi
      github: "https://github.com/iminboyevmuhhidin-spec",
      featured: true,
    },
    {
      id: 3,
      title: "Mini Bozor - E-commerce", // 3-loyiha
      description: "Mahsulotlar katalogi va savatcha tizimi bilan jihozlangan kichik hajmdagi internet do'kon.",
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&q=80",
      tags: ["React", "State Management", "API"],
      liveDemo: "https://glittery-tulumba-73a9a4.netlify.app/",
      github: "https://github.com/iminboyevmuhhidin-spec",
      featured: false,
    },
    {
      id: 4,
      title: t("projects.items.p4.title"), // Eskilaridan birini qoldirdim
      description: t("projects.items.p4.description"),
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
      tags: ["React", "Node.js", "MongoDB"],
      liveDemo: "https://demo.example.com",
      github: "https://github.com/iminboyevmuhhidin-spec",
      featured: false,
    },
  ];

  return (
    <div className="bg-[#080920] py-16 sm:py-24 px-4 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 bg-purple-500/10 border border-purple-500/25 rounded-full text-purple-400 text-sm font-medium mb-4">
            {t("projects.badge")}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            {t("projects.titlePrefix")} <span className="gradient-text">{t("projects.titleSuffix")}</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            {t("projects.description")}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-16">
          {projects.map((project) => (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative glass-card rounded-2xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 cursor-default"
            >
              {project.featured && (
                <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full text-xs font-bold text-white shadow-lg">
                  <Star className="w-3 h-3 fill-white" />
                  {t("projects.featured")}
                </div>
              )}

              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0e24] via-[#0d0e24]/50 to-transparent" />

                {/* Hover Overlay */}
                <div
                  className={`absolute inset-0 bg-purple-900/60 backdrop-blur-sm flex items-center justify-center gap-4 transition-all duration-300 ${hoveredId === project.id ? "opacity-100" : "opacity-0"
                    }`}
                >
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 bg-white text-purple-900 rounded-xl font-semibold text-sm hover:bg-purple-50 transition-colors shadow-xl"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t("projects.liveDemo")}
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 bg-white/15 border border-white/30 text-white rounded-xl font-semibold text-sm hover:bg-white/25 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    {t("projects.github")}
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-xs font-medium group-hover:border-purple-500/40 transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <a
                    href={project.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl text-sm font-medium hover:from-purple-500 hover:to-cyan-500 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30"
                  >
                    <ExternalLink className="w-4 h-4" />
                    {t("projects.liveDemo")}
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white/5 border border-white/10 text-slate-300 rounded-xl text-sm font-medium hover:bg-white/10 hover:text-white hover:border-white/20 transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                    {t("projects.github")}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-slate-400 mb-5 text-base">
            {t("projects.viewMore")}
          </p>
          <a
            href="https://github.com/iminboyevmuhhidin-spec"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/15 text-white rounded-2xl font-semibold hover:bg-purple-500/15 hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20"
          >
            <Github className="w-5 h-5 text-purple-400" />
            {t("projects.viewAll")}
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;