import { motion, AnimatePresence } from "motion/react";
import { EASE_OUT, Magnetic, PageHeader, SpotlightCard, StaggerGroup, fadeUp, pageMotionProps } from "../ui/motion";
import { Mail, MapPin, Globe, Github, Linkedin, Send, CheckCircle2, AlertCircle, Copy, Check } from "lucide-react";
import { ContactButton } from "../ui/ContactButton";
import { useRef, useState, FormEvent } from "react";
import emailjs from "@emailjs/browser";

export function ConnectSection() {
  const form = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const copyEmail = () => {
    navigator.clipboard.writeText("marquez.ronrons@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const sendEmail = async (e: FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setStatus("idle");

    try {
      const templateParams = {
        from_name: formData.name,
        user_name: formData.name,
        from_email: formData.email,
        user_email: formData.email,
        reply_to: formData.email,
        message: formData.message,
        message_text: formData.message,
        to_name: "Ron Marquez"
      };

      await emailjs.send(
        "service_4x8o8xt", 
        "template_mmgxojl", 
        templateParams, 
        "rj6WqqdOkjuH-1iHf"
      );

      setStatus("success");
      setFormData({ name: "", email: "", message: "" });
      form.current?.reset();
    } catch (error) {
      console.error("EmailJS submission error:", error);
      setStatus("error");
    } finally {
      setIsSending(false);
    }
  };

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(`Message from ${formData.name || "a visitor"}`);
    const body = encodeURIComponent(
      `Hi Ron,\n\n${formData.message || "Just wanted to say hello and connect!"}\n\nBest regards,\n${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:marquez.ronrons@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <motion.section 
      key="connect"
      {...pageMotionProps}
      className="w-full max-w-4xl mx-auto py-8"
    >
      <div className="mb-16">
        <PageHeader
          center
          title="Let's connect."
          lede="Whether you'd like to talk tech, exchange ideas, explore opportunities, or just say hello — my inbox is always open. Drop a message below or reach out directly."
        />
      </div>

      <StaggerGroup each={0.12} delay={0.3} className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
        {/* Left Side: Contact Info */}
        <motion.div variants={fadeUp} className="space-y-6">
          <SpotlightCard lift={false} variants={fadeUp} className="bg-white dark:bg-[#121826] p-8 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-2 text-zinc-900 dark:text-white font-mono">
              <Globe className="w-5 h-5 text-zinc-800 dark:text-zinc-200" />
              Contact Information
            </h3>

            <div className="space-y-4 font-mono text-sm">
              <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 group">
                <div className="flex items-center gap-3.5 text-zinc-600 dark:text-zinc-300">
                  <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-800 dark:text-zinc-200 shadow-2xs">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-[10px] uppercase text-zinc-500 dark:text-zinc-400 font-semibold mb-0.5">Direct Email</div>
                    <a 
                      href="mailto:marquez.ronrons@gmail.com" 
                      className="text-zinc-900 dark:text-white hover:text-black dark:hover:text-blue-400 font-semibold transition-colors font-mono text-xs md:text-sm"
                    >
                      marquez.ronrons@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  onClick={copyEmail}
                  type="button"
                  aria-label="Copy email address"
                  className="p-2 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-all text-xs cursor-pointer"
                  title="Copy email address"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={copied ? "check" : "copy"}
                      initial={{ scale: 0.4, opacity: 0, rotate: -30 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0.4, opacity: 0, rotate: 30 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex"
                    >
                      {copied ? <Check size={16} className="text-emerald-600 dark:text-emerald-400" /> : <Copy size={16} />}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>

              <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-800 dark:text-zinc-200 shadow-2xs">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-[10px] uppercase text-zinc-500 dark:text-zinc-400 font-semibold mb-0.5">Location</div>
                  <div className="text-zinc-900 dark:text-white font-medium text-xs md:text-sm">Antipolo City, Philippines</div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap gap-3">
              <Magnetic><ContactButton icon={<Linkedin size={18} />} label="LinkedIn" href="https://www.linkedin.com/in/ronmarquez/" /></Magnetic>
              <Magnetic><ContactButton icon={<Github size={18} />} label="GitHub" href="https://github.com/rnmrqz-pmc" /></Magnetic>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Right Side: Contact Form */}
        <SpotlightCard lift={false} variants={fadeUp} className="bg-white dark:bg-[#121826] p-8 rounded-3xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-zinc-900 dark:text-white font-mono">
            <Send className="w-5 h-5 text-zinc-800 dark:text-zinc-200" />
            Send a Message
          </h3>

          <AnimatePresence mode="wait">
          {status === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="mb-6 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200 text-sm flex items-start gap-3">
              <CheckCircle2 size={20} className="shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <div className="font-bold">Message sent successfully!</div>
                <div className="text-xs text-emerald-700 dark:text-emerald-300 mt-1">Thank you for reaching out. I will get back to you as soon as possible.</div>
              </div>
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.97 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-sm space-y-3">
              <div className="flex items-start gap-3">
                <AlertCircle size={20} className="shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
                <div>
                  <div className="font-bold">Could not send via web service</div>
                  <div className="text-xs text-amber-800 dark:text-amber-300 mt-0.5">Click below to send your pre-filled message directly via your email app:</div>
                </div>
              </div>
              <button
                type="button"
                onClick={openMailtoFallback}
                className="w-full py-2.5 px-4 rounded-xl bg-amber-100 dark:bg-amber-900/60 hover:bg-amber-200 dark:hover:bg-amber-900 text-amber-900 dark:text-amber-100 border border-amber-300 dark:border-amber-700 font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail size={14} /> Open in Email App (Gmail / Outlook) ↗
              </button>
            </motion.div>
          )}
          </AnimatePresence>

          <form ref={form} onSubmit={sendEmail} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-700 dark:text-zinc-300 font-semibold">Your Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-900 dark:focus:border-zinc-400 focus:bg-white dark:focus:bg-zinc-800 focus:outline-none transition-colors text-sm font-mono"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-700 dark:text-zinc-300 font-semibold">Email Address</label>
              <input
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="john@example.com"
                type="email"
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-900 dark:focus:border-zinc-400 focus:bg-white dark:focus:bg-zinc-800 focus:outline-none transition-colors text-sm font-mono"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-700 dark:text-zinc-300 font-semibold">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Say hello, share an idea, or drop a message..."
                rows={4}
                className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-zinc-900 dark:focus:border-zinc-400 focus:bg-white dark:focus:bg-zinc-800 focus:outline-none transition-colors text-sm font-mono resize-none"
                required
              />
            </div>

            <button 
              type="submit" 
              disabled={isSending}
              className="group/send w-full py-4 rounded-xl text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:bg-black dark:hover:bg-zinc-100 shadow-md hover:shadow-lg hover:-translate-y-0.5 cursor-pointer"
            >
              {isSending ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white dark:border-zinc-900 border-t-transparent animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send size={14} className="transition-transform duration-300 group-hover/send:translate-x-1 group-hover/send:-translate-y-1 group-hover/send:rotate-12" />
                  <span>Send Message ↗</span>
                </>
              )}
            </button>
          </form>
        </SpotlightCard>
      </StaggerGroup>
    </motion.section>
  );
}
