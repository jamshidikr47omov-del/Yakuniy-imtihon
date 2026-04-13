import React, { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Send, CheckCircle, AlertCircle, Loader } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";

const Contact = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    // EmailJS integration ready — credentials shu yerga qo'shiladi
    // import emailjs from '@emailjs/browser';
    // emailjs.send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)
    //   .then(() => setStatus("success"))
    //   .catch(() => setStatus("error"));

    // Hozircha simulation:
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus(null), 5000);
    }, 1500);
  };

  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: t("contact.info.email"),
      value: "iminboyevmuhhidin@gmail.com",
      href: "mailto:iminboyevmuhhidin@gmail.com",
      gradient: "from-purple-500 to-violet-600",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: t("contact.info.phone"),
      value: "+998 (90) 123-45-67",
      href: "tel:+998901234567",
      gradient: "from-cyan-500 to-blue-600",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: t("contact.info.location"),
      value: "Tashkent, Uzbekistan",
      href: null,
      gradient: "from-pink-500 to-rose-600",
    },
  ];

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, name: "GitHub", href: "https://github.com/iminboyevmuhhidin-spec", gradient: "from-slate-600 to-slate-700" },
    { icon: <Linkedin className="w-5 h-5" />, name: "LinkedIn", href: "https://linkedin.com/in/yourusername", gradient: "from-blue-600 to-blue-700" },
    { icon: <Send className="w-5 h-5" />, name: "Telegram", href: "https://t.me/iminboyev", gradient: "from-cyan-500 to-blue-600" },
  ];

  return (
    <div className="bg-[#0a0b1e] py-16 sm:py-24 px-4 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 bg-purple-500/10 border border-purple-500/25 rounded-full text-purple-400 text-sm font-medium mb-4">
            {t("contact.badge")}
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            {t("contact.titlePrefix")} <span className="gradient-text">{t("contact.titleSuffix")}</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            {t("contact.description")}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left — Form (wider) */}
          <div className="lg:col-span-3">
            <div className="glass-card rounded-3xl p-8 h-full">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center">
                  <Send className="w-4 h-4 text-white" />
                </span>
                {t("contact.form.title")}
              </h3>

              {/* Status Notifications */}
              {status === "success" && (
                <div className="flex items-center gap-3 p-4 bg-green-500/10 border border-green-500/30 rounded-xl mb-6 animate-slide-up">
                  <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <p className="text-green-400 text-sm font-medium">
                    {t("contact.form.success")}
                  </p>
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-xl mb-6">
                  <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                  <p className="text-red-400 text-sm font-medium">
                    {t("contact.form.error")}
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Name + Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-slate-300 text-sm font-semibold mb-2">
                      {t("contact.form.name")}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t("contact.form.placeholderName")}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/70 focus:bg-purple-500/5 focus:shadow-lg focus:shadow-purple-500/10 transition-all duration-300 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-slate-300 text-sm font-semibold mb-2">
                      {t("contact.form.email")}
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t("contact.form.placeholderEmail")}
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/70 focus:bg-purple-500/5 focus:shadow-lg focus:shadow-purple-500/10 transition-all duration-300 text-sm"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-slate-300 text-sm font-semibold mb-2">
                    {t("contact.form.subject")}
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={t("contact.form.placeholderSubject")}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/70 focus:bg-purple-500/5 focus:shadow-lg focus:shadow-purple-500/10 transition-all duration-300 text-sm"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-slate-300 text-sm font-semibold mb-2">
                    {t("contact.form.message")}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t("contact.form.placeholderMessage")}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500/70 focus:bg-purple-500/5 focus:shadow-lg focus:shadow-purple-500/10 transition-all duration-300 resize-none text-sm"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`w-full px-6 py-4 rounded-xl font-bold text-white text-sm transition-all duration-300 flex items-center justify-center gap-3 ${status === "sending"
                    ? "bg-purple-500/50 cursor-not-allowed"
                    : "bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 hover:shadow-xl hover:shadow-purple-500/40 hover:-translate-y-0.5"
                    }`}
                >
                  {status === "sending" ? (
                    <>
                      <Loader className="w-5 h-5 animate-spin" />
                      {t("contact.form.sending")}
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      {t("contact.form.send")}
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right — Info */}
          <div className="lg:col-span-2 space-y-5">
            {/* Contact Info */}
            <div className="glass-card rounded-3xl p-7">
              <h3 className="text-lg font-bold text-white mb-5">{t("contact.info.title")}</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-center gap-4 group cursor-default">
                    <div
                      className={`w-11 h-11 rounded-xl bg-gradient-to-br ${info.gradient} flex items-center justify-center text-white flex-shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    >
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-slate-500 text-xs font-medium mb-0.5">{info.label}</p>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-white text-sm font-medium hover:text-purple-400 transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-white text-sm font-medium">{info.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-card rounded-3xl p-7">
              <h3 className="text-lg font-bold text-white mb-5">{t("contact.info.connect")}</h3>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/8 text-slate-300 hover:text-white hover:bg-white/10 hover:border-white/15 hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    <div
                      className={`w-9 h-9 rounded-lg bg-gradient-to-br ${social.gradient} flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-md flex-shrink-0`}
                    >
                      {social.icon}
                    </div>
                    <span className="text-sm font-medium">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Card */}
            <div className="relative rounded-3xl p-7 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/90 to-cyan-600/90" />
              <div className="absolute inset-0 grid-bg opacity-20" />
              <div className="relative z-10 text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <div className="relative">
                    <span className="w-3 h-3 bg-green-400 rounded-full block" />
                    <span className="absolute inset-0 w-3 h-3 bg-green-400 rounded-full animate-ping" />
                  </div>
                  <span className="text-green-300 font-semibold text-sm">{t("contact.info.available")}</span>
                </div>
                <h3 className="text-xl font-black text-white mb-2">{t("contact.info.freelance")}</h3>
                <p className="text-white/75 text-sm">
                  {t("contact.info.freelanceDesc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
