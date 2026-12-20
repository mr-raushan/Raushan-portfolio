import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiMapPin, FiClock, FiSend, FiArrowUpRight } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { playClickSound } from "../utils/sound";

const Contact = ({ soundEnabled }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    playClickSound(soundEnabled);
    setIsSubmitting(true);
    setStatus({ type: "pending", text: "Sending message..." });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "32342261-da0a-4155-8965-5702ef223708",
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({
          type: "success",
          text: "Message sent! I'll get back to you within 12 hours.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          text: "Something went wrong. Please email me directly.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Failed to send message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-14 border-t border-zinc-200/80 dark:border-white/[0.08] px-2 sm:px-4"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-2.5 mb-3">
          <FiMail className="text-zinc-500 dark:text-zinc-400" size={20} />
          <h2 className="text-3xl sm:text-4xl font-serif italic text-zinc-900 dark:text-white tracking-tight">
            Get in touch
          </h2>
        </div>

        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-xl mb-8 leading-relaxed">
          Open to frontend developer roles, freelance web &amp; mobile builds, or just a quick chat about frontend development.
        </p>

        <div className="grid md:grid-cols-12 gap-6 items-start">
          {/* Direct details */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="mailto:kraushan9056@gmail.com"
              className="group flex items-center justify-between p-4 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.02] hover:border-zinc-400 dark:hover:border-white/25 transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <FiMail className="text-zinc-500 dark:text-zinc-400 shrink-0" size={16} />
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Email
                  </div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                    kraushan9056@gmail.com
                  </div>
                </div>
              </div>
              <FiArrowUpRight className="text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white shrink-0" />
            </a>

            <div className="flex items-center gap-3 p-4 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.02]">
              <FiMapPin className="text-zinc-500 dark:text-zinc-400 shrink-0" size={16} />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  Location
                </div>
                <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  New Delhi, India{" "}
                  <span className="font-mono text-[11px] text-zinc-500">IST</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.02]">
              <FiClock className="text-zinc-500 dark:text-zinc-400 shrink-0" size={16} />
              <div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  Response time
                </div>
                <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  Usually within &lt; 12 hours
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href="https://github.com/mr-raushan"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.02] text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-white/25 transition-colors"
              >
                <FaGithub size={15} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/raushan-kumar-ba0a28273/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-zinc-200 dark:border-white/[0.09] bg-white/70 dark:bg-white/[0.02] text-sm font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-white/25 transition-colors"
              >
                <FaLinkedin size={15} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Minimal Message Form */}
          <form
            onSubmit={handleSubmit}
            className="md:col-span-7 p-5 sm:p-6 rounded-2xl border border-zinc-200 dark:border-white/[0.09] bg-white/75 dark:bg-white/[0.02] space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] text-zinc-500 dark:text-zinc-400 mb-1.5"
                >
                  name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Alex Johnson"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-white/[0.1] bg-zinc-50 dark:bg-[#0d0d0d] text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-[#2563eb] dark:focus:border-[#3b82f6] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] text-zinc-500 dark:text-zinc-400 mb-1.5"
                >
                  email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="alex@company.com"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-white/[0.1] bg-zinc-50 dark:bg-[#0d0d0d] text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-[#2563eb] dark:focus:border-[#3b82f6] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] text-zinc-500 dark:text-zinc-400 mb-1.5"
              >
                message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project or role..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-zinc-200 dark:border-white/[0.1] bg-zinc-50 dark:bg-[#0d0d0d] text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-[#2563eb] dark:focus:border-[#3b82f6] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-sm font-medium transition-all disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]"
            >
              <FiSend size={14} />
              <span>{isSubmitting ? "Sending..." : "Send message"}</span>
            </button>

            {status.text && (
              <p
                className={`text-xs font-mono pt-1 ${
                  status.type === "success"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : status.type === "error"
                    ? "text-rose-600 dark:text-rose-400"
                    : "text-zinc-500"
                }`}
              >
                {status.text}
              </p>
            )}
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
