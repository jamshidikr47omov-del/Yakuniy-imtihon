import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Zap, Globe } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t("header.about"), path: "/about", anchor: "#about" },
    { name: t("header.skills"), path: "/skills", anchor: "#skills" },
    { name: t("header.projects"), path: "/projects", anchor: "#projects" },
    { name: t("header.experience"), path: "/experience", anchor: "#experience" },
    { name: t("header.contact"), path: "/contact", anchor: "#contact" },
  ];

  const languages = [
    { code: "uz", label: "UZ", flag: "🇺🇿" },
    { code: "ru", label: "RU", flag: "🇷🇺" },
    { code: "en", label: "EN", flag: "🇺🇸" },
  ];

  const isActive = (path) => location.pathname === path;
  const isHomePage = location.pathname === "/";

  const handleNavigation = (e, link) => {
    e.preventDefault();
    if (isHomePage) {
      const element = document.querySelector(link.anchor);
      if (element) {
        const headerOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        window.history.pushState(null, "", link.anchor);
      }
    } else {
      navigate(link.path);
    }
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? "bg-[#0a0b1e]/80 backdrop-blur-2xl border-b border-purple-500/20 shadow-lg shadow-purple-500/10"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="group flex items-center gap-2 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform duration-300">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent group-hover:from-purple-300 group-hover:to-cyan-300 transition-all duration-300">
              Jamshidbek
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={isHomePage ? link.anchor : link.path}
                onClick={(e) => handleNavigation(e, link)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 cursor-pointer group ${isActive(link.path)
                  ? "text-white"
                  : "text-slate-400 hover:text-white"
                  }`}
              >
                {isActive(link.path) && (
                  <span className="absolute inset-0 rounded-lg bg-purple-500/15 border border-purple-500/30" />
                )}
                <span className="relative">{link.name}</span>
                {!isActive(link.path) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-cyan-500 group-hover:w-4/5 transition-all duration-300 rounded-full" />
                )}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-purple-500/50 transition-all duration-300 text-sm font-medium"
              >
                <Globe className="w-4 h-4" />
                <span>{languages.find(l => l.code === language)?.label}</span>
              </button>

              {isLangOpen && (
                <div className="absolute top-full right-0 mt-2 w-32 bg-[#0d0e24] border border-white/10 rounded-xl overflow-hidden shadow-2xl py-1 animate-slide-up">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`flex items-center justify-between w-full px-4 py-2 text-sm transition-colors ${language === lang.code
                        ? "bg-purple-500/20 text-white"
                        : "text-slate-400 hover:bg-white/5 hover:text-white"
                        }`}
                    >
                      <span>{lang.label}</span>
                      <span className="text-xs">{lang.flag}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Hire Me Button */}
            <div className="hidden md:block">
              <a
                href={isHomePage ? "#contact" : "/contact"}
                onClick={(e) =>
                  handleNavigation(e, { path: "/contact", anchor: "#contact" })
                }
                className="relative px-6 py-2.5 rounded-xl text-sm font-semibold text-white overflow-hidden cursor-pointer group transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/40"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 transition-all duration-300" />
                <span className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  {t("header.hireMe")}
                </span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-300 hover:text-white hover:bg-purple-500/20 border border-transparent hover:border-purple-500/30 transition-all duration-300"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${isMenuOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <div className="bg-[#0d0e24]/95 backdrop-blur-2xl border-t border-purple-500/20 px-4 py-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={isHomePage ? link.anchor : link.path}
              onClick={(e) => handleNavigation(e, link)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 cursor-pointer ${isActive(link.path)
                ? "bg-purple-500/20 text-white border border-purple-500/30"
                : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href={isHomePage ? "#contact" : "/contact"}
            onClick={(e) =>
              handleNavigation(e, { path: "/contact", anchor: "#contact" })
            }
            className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-xl text-sm font-semibold hover:from-purple-500 hover:to-cyan-500 transition-all duration-300 mt-2"
          >
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            {t("header.hireMe")}
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
