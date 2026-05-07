"use client";
import { useState } from "react";
import { Mail, Phone, Github, Linkedin, Copy, Check, Send, MessageCircle, MapPin } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { personalInfo } from "@/data";
import toast from "react-hot-toast";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    toast.success("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    // Simulate send (integrate EmailJS or backend here)
    await new Promise((r) => setTimeout(r, 1500));
    toast.success("Message sent! I'll get back to you soon. 🚀");
    setFormData({ name: "", email: "", subject: "", message: "" });
    setLoading(false);
  };

  const contactCards = [
    {
      icon: Mail,
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      color: "#7C3AED",
      action: { label: "Copy", onClick: copyEmail },
    },
    {
      icon: Phone,
      label: "Phone / WhatsApp",
      value: personalInfo.phone,
      href: `https://wa.me/${personalInfo.whatsapp}`,
      color: "#25D366",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "github.com/zaidahmadkhan",
      href: personalInfo.github,
      color: "#E2E8F0",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/zaidahmadkhan",
      href: personalInfo.linkedin,
      color: "#0A66C2",
    },
  ];

  return (
    <section id="contact" className="section-pad relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container-custom">
        <SectionHeader
          tag="Contact"
          title="Let's Work"
          highlight="Together"
          description="Have a project idea? I'd love to hear about it. Let's create something amazing."
        />

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left — Contact info */}
          <div>
            {/* Availability badge */}
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-green-400 text-sm font-heading font-medium">
                Currently available for new projects
              </span>
            </div>

            <p className="text-white/50 leading-relaxed mb-8">
              I'm open to freelance projects, full-time positions, and collaboration opportunities worldwide.
              Whether you're a startup or an established enterprise, I can help you build scalable web solutions.
            </p>

            {/* Contact cards */}
            <div className="space-y-3">
              {contactCards.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.label}
                    className="glass-card p-4 rounded-xl flex items-center justify-between group hover:border-primary/25 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${card.color}15`, border: `1px solid ${card.color}25` }}
                      >
                        <Icon size={18} style={{ color: card.color }} />
                      </div>
                      <div>
                        <div className="text-white/30 text-xs">{card.label}</div>
                        <div className="text-white text-sm font-heading">{card.value}</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {card.action && (
                        <button
                          onClick={card.action.onClick}
                          className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all"
                        >
                          {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                        </button>
                      )}
                      <a
                        href={card.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-primary/40 transition-all"
                      >
                        <Send size={13} />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Location */}
            <div className="mt-6 flex items-center gap-2 text-white/30 text-sm">
              <MapPin size={14} className="text-primary" />
              Based in India · Available for Remote Projects Worldwide
            </div>

            {/* WhatsApp quick action */}
            <a
              href={`https://wa.me/${personalInfo.whatsapp}?text=Hi%20Zaid%2C%20I%20have%20a%20project%20to%20discuss!`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 font-heading font-medium hover:bg-green-500/20 transition-all"
            >
              <MessageCircle size={18} />
              Quick Chat on WhatsApp
            </a>
          </div>

          {/* Right — Contact form */}
          <div>
            <form onSubmit={handleSubmit} className="glass-card p-6 rounded-2xl space-y-4">
              <h3 className="font-heading font-bold text-white text-lg mb-2">Send a Message</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-white/40 text-xs mb-1.5 block font-heading">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="form-input"
                    required
                  />
                </div>
                <div>
                  <label className="text-white/40 text-xs mb-1.5 block font-heading">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-white/40 text-xs mb-1.5 block font-heading">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Project Discussion"
                  className="form-input"
                />
              </div>

              <div>
                <label className="text-white/40 text-xs mb-1.5 block font-heading">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="form-input resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-white/25 text-xs text-center">
                I typically respond within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
