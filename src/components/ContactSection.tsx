import { useState, FormEvent } from 'react';
import { personalInfo } from '../data/portfolioData';
import { Mail, Linkedin, Github, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

export function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#16803C', '#111111', '#858585'],
        });
      } catch (err) {
        // ignore
      }
    }, 600);
  };

  return (
    <section id="contact" className="py-10 border-t border-[#E6E4DE] dark:border-[#1e2026]">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[11px] font-semibold tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          CONTACT
        </h2>
        <span className="text-[11px] font-mono tracking-widest text-[#858585] dark:text-[#6B7280] uppercase">
          09 / CONTACT
        </span>
      </div>

      {/* 2-Column Contact Container */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
        {/* Left Column: Get in Touch Card (5 cols) */}
        <div className="md:col-span-5 rounded-xl border border-[#E6E4DE] dark:border-[#1e2026] bg-white dark:bg-[#0e1014] shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-sm font-semibold text-[#111111] dark:text-white mb-0.5">
              Get in Touch
            </h3>
            <p className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] mb-4">
              Let's connect and build something amazing.
            </p>

            {/* List of Contact Methods */}
            <div className="space-y-3">
              {/* Email */}
              <a
                href={`mailto:${personalInfo.email}`}
                className="group flex items-center justify-between text-xs py-1 transition-colors hover:text-[#111111] dark:hover:text-white"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Mail size={14} className="text-[#858585] dark:text-[#6B7280] shrink-0" />
                  <div className="min-w-0">
                    <span className="block font-semibold text-[#111111] dark:text-[#e5e7eb] text-[11px]">
                      Email
                    </span>
                    <span className="text-[11px] text-[#5F5F5F] dark:text-[#9CA3AF] truncate block">
                      {personalInfo.email}
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={13} className="text-[#858585] group-hover:text-[#111111] dark:group-hover:text-white shrink-0 ml-1" />
              </a>

              {/* LinkedIn */}
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between text-xs py-1 transition-colors hover:text-[#111111] dark:hover:text-white"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Linkedin size={14} className="text-[#858585] dark:text-[#6B7280] shrink-0" />
                  <div className="min-w-0">
                    <span className="block font-semibold text-[#111111] dark:text-[#e5e7eb] text-[11px]">
                      LinkedIn
                    </span>
                    <span className="text-[11px] text-[#5F5F5F] dark:text-[#9CA3AF] truncate block">
                      linkedin.com/in/raghvendrasahu100
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={13} className="text-[#858585] group-hover:text-[#111111] dark:group-hover:text-white shrink-0 ml-1" />
              </a>

              {/* GitHub */}
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between text-xs py-1 transition-colors hover:text-[#111111] dark:hover:text-white"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <Github size={14} className="text-[#858585] dark:text-[#6B7280] shrink-0" />
                  <div className="min-w-0">
                    <span className="block font-semibold text-[#111111] dark:text-[#e5e7eb] text-[11px]">
                      GitHub
                    </span>
                    <span className="text-[11px] text-[#5F5F5F] dark:text-[#9CA3AF] truncate block">
                      github.com/raigenlabs
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={13} className="text-[#858585] group-hover:text-[#111111] dark:group-hover:text-white shrink-0 ml-1" />
              </a>

              {/* X / Twitter */}
              <a
                href={personalInfo.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between text-xs py-1 transition-colors hover:text-[#111111] dark:hover:text-white"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <div className="w-3.5 flex items-center justify-center shrink-0">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="text-[#858585] dark:text-[#6B7280]">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <span className="block font-semibold text-[#111111] dark:text-[#e5e7eb] text-[11px]">
                      X (Twitter)
                    </span>
                    <span className="text-[11px] text-[#5F5F5F] dark:text-[#9CA3AF] truncate block">
                      x.com/raigenlabs
                    </span>
                  </div>
                </div>
                <ArrowUpRight size={13} className="text-[#858585] group-hover:text-[#111111] dark:group-hover:text-white shrink-0 ml-1" />
              </a>
            </div>
          </div>

          {/* Meta Footer */}
          <div className="pt-3 mt-4 border-t border-[#E6E4DE] dark:border-[#1e2026] text-[11px] text-[#5F5F5F] dark:text-[#9CA3AF] space-y-1">
            <p className="flex items-center gap-1.5">
              <Clock size={12} className="text-[#858585] dark:text-[#6B7280]" />
              Replies within 24 hours
            </p>
            <p className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16803C] dark:bg-emerald-400"></span>
              Open to remote, freelance &amp; full-time
            </p>
          </div>
        </div>

        {/* Right Column: Send a Message Form (7 cols) */}
        <div className="md:col-span-7 rounded-xl border border-[#E6E4DE] dark:border-[#1e2026] bg-white dark:bg-[#0e1014] shadow-[0_1px_3px_rgba(0,0,0,0.03)] dark:shadow-none p-4 sm:p-5 flex flex-col justify-between">
          <div>
            <h3 className="font-display text-sm font-semibold text-[#111111] dark:text-white mb-0.5">
              Send a Message
            </h3>
            <p className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] mb-4">
              Direct inquiries, project ideas, or questions.
            </p>

            {submitted ? (
              <div className="py-8 text-center space-y-2">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[#16803C] dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={20} />
                </div>
                <h4 className="text-sm font-semibold text-[#111111] dark:text-white">
                  Message received!
                </h4>
                <p className="text-xs text-[#5F5F5F] dark:text-[#9CA3AF] max-w-xs mx-auto">
                  Thanks for reaching out, {formData.name}. I'll get back to you shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="text-xs text-[#5F5F5F] hover:text-[#111111] dark:hover:text-white underline pt-2 cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#858585] dark:text-[#6B7280] mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full text-xs px-3 py-2 rounded-lg border border-[#E6E4DE] dark:border-[#1e2026] bg-[#FAFAF7] dark:bg-[#15171c] text-[#111111] dark:text-white placeholder:text-[#858585] dark:placeholder:text-[#6B7280] focus:outline-none focus:border-[#111111] dark:focus:border-[#404040] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#858585] dark:text-[#6B7280] mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full text-xs px-3 py-2 rounded-lg border border-[#E6E4DE] dark:border-[#1e2026] bg-[#FAFAF7] dark:bg-[#15171c] text-[#111111] dark:text-white placeholder:text-[#858585] dark:placeholder:text-[#6B7280] focus:outline-none focus:border-[#111111] dark:focus:border-[#404040] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-[#858585] dark:text-[#6B7280] mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Your message..."
                    className="w-full text-xs px-3 py-2 rounded-lg border border-[#E6E4DE] dark:border-[#1e2026] bg-[#FAFAF7] dark:bg-[#15171c] text-[#111111] dark:text-white placeholder:text-[#858585] dark:placeholder:text-[#6B7280] focus:outline-none focus:border-[#111111] dark:focus:border-[#404040] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#111111] dark:bg-white text-white dark:text-[#111111] text-xs font-semibold hover:bg-[#222222] dark:hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <span className="text-sm">→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
