"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./Motion";
import { FiMail, FiUser, FiMessageSquare, FiSend, FiGithub, FiLinkedin, FiFacebook, FiCheck, FiMapPin } from "react-icons/fi";
import toast from "react-hot-toast";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields before sending!");
      return;
    }

    setIsSubmitting(true);
    const loadingToast = toast.loading("Sending your message...");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const responseData = await res.json();
      toast.dismiss(loadingToast);

      if (res.ok && responseData.success) {
        setIsSubmitted(true);
        toast.success("Thank you! Your message has been sent. I will get in touch with you shortly!");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        const fallbackRes = await fetch("https://formsubmit.co/ajax/shohanur.rs.bd@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
            _subject: `Portfolio Message from ${formData.name}`,
            _template: "table",
            _captcha: "false",
          }),
        });

        if (fallbackRes.ok) {
          setIsSubmitted(true);
          toast.success("Message sent successfully!");
          setFormData({ name: "", email: "", message: "" });
          setTimeout(() => setIsSubmitted(false), 5000);
        } else {
          toast.error("Could not send email automatically. Please email directly to shohanur.rs.bd@gmail.com");
        }
      }
    } catch (error) {
      console.error("Contact Form Error:", error);
      toast.dismiss(loadingToast);
      toast.error("Network error. Please email directly to shohanur.rs.bd@gmail.com");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-surface-a py-24 sm:py-28 relative overflow-hidden">
      <div className="portfolio-width relative z-10">
        <SectionHeading label="Let's Work Together" title="Get In" accent="Touch">
          Have a project in mind, a job opportunity, or a question? Send me a message and I&apos;ll reply promptly.
        </SectionHeading>

        <div className="grid lg:grid-cols-[minmax(320px,1fr)_1.75fr] gap-6 max-w-6xl mx-auto items-stretch">
          {/* Contact Info Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="min-w-0 flex flex-col"
          >
            <div className="glass-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between h-full hover:border-cyan-500/30 transition-colors">
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">Let&apos;s Connect</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  I&apos;m available for full-stack roles, freelance projects, and developer collaborations.
                </p>

                <div className="space-y-5">
                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 group-hover:scale-105 group-hover:bg-cyan-500/20 transition-all shrink-0">
                      <FiMail size={20} />
                    </div>
                    <div className="min-w-0 [overflow-wrap:anywhere]">
                      <p className="text-xs text-slate-400 font-medium">Direct Email</p>
                      <a href="mailto:shohanur.rs.bd@gmail.com" className="text-white font-semibold text-sm hover:text-cyan-300 transition-colors">
                        shohanur.rs.bd@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 group">
                    <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400 group-hover:scale-105 group-hover:bg-purple-500/20 transition-all shrink-0">
                      <FiMapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 font-medium">Location</p>
                      <p className="text-white font-semibold text-sm">Dhaka, Bangladesh</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-7 mt-8 border-t border-white/[0.08]">
                <p className="text-[11px] text-slate-400 uppercase tracking-[0.14em] font-semibold mb-4">
                  Connect on Social Media
                </p>
                <div className="flex gap-3">
                  <a
                    href="https://github.com/sr-shuvobd"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub Profile"
                    className="size-11 rounded-2xl glass-control flex items-center justify-center text-slate-300 hover:text-white hover:border-cyan-400/50"
                  >
                    <FiGithub size={19} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/shohanur-rahman-bd/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn Profile"
                    className="size-11 rounded-2xl glass-control flex items-center justify-center text-slate-300 hover:text-sky-300 hover:border-sky-400/50"
                  >
                    <FiLinkedin size={19} />
                  </a>
                  <a
                    href="https://www.facebook.com/shohanur.rs"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook Profile"
                    className="size-11 rounded-2xl glass-control flex items-center justify-center text-slate-300 hover:text-indigo-300 hover:border-indigo-400/50"
                  >
                    <FiFacebook size={19} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="min-w-0"
          >
            <form
              onSubmit={handleSubmit}
              className="glass-card p-6 sm:p-8 rounded-3xl h-full flex flex-col justify-between gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="contact-name">
                    Full name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <FiUser />
                    </div>
                    <input
                      id="contact-name"
                      autoComplete="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full pl-11 pr-4 py-3 bg-slate-950/60 border border-slate-700/70 rounded-2xl focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 text-white transition-all placeholder-slate-500 text-sm"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="contact-email">
                    Email address
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                      <FiMail />
                    </div>
                    <input
                      id="contact-email"
                      autoComplete="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full pl-11 pr-4 py-3 bg-slate-950/60 border border-slate-700/70 rounded-2xl focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 text-white transition-all placeholder-slate-500 text-sm"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="contact-message">
                  Message
                </label>
                <div className="relative">
                  <div className="absolute top-3.5 left-0 pl-4 pointer-events-none text-slate-400">
                    <FiMessageSquare />
                  </div>
                  <textarea
                    id="contact-message"
                    rows="5"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    className="w-full pl-11 pr-4 py-3 bg-slate-950/60 border border-slate-700/70 rounded-2xl focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 text-white transition-all placeholder-slate-500 text-sm resize-none"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className="group relative w-full flex justify-center items-center py-4 px-6 rounded-xl text-white font-semibold text-sm bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                <span className="flex items-center gap-2 relative z-10">
                  {isSubmitting ? (
                    "Sending Message..."
                  ) : isSubmitted ? (
                    <>
                      <FiCheck className="text-lg text-emerald-300" />
                      Thank You! Message Sent Successfully
                    </>
                  ) : (
                    <>
                      <FiSend className="text-lg group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      Send Message Now
                    </>
                  )}
                </span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
