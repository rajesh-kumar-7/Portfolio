import React, { useState } from "react";
import { motion } from "motion/react";
import { MdEmail, MdContentCopy } from "react-icons/md";
import { FaPhone, FaLocationDot } from "react-icons/fa6";
import { AiFillLinkedin, AiFillGithub } from "react-icons/ai";
import { FiSend, FiCheck, FiCompass } from "react-icons/fi";

const Contact = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const email = "rajeshkumarwork7@gmail.com";
  const phone = "+91-7494918290";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText(phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="relative px-4 sm:px-8 md:px-16 lg:px-24 py-20 bg-white border-t-2 border-slate-900"
    >
      <div className="max-w-4xl mx-auto">
        {/* Storyboard Chapter Header */}
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-lg border-2 border-slate-900 bg-white px-3 py-1 font-pixel text-xs text-red-600 shadow-[2px_2px_0px_0px_#ef4444]">
            <FiCompass className="text-sm" />
            <span>CHAPTER 08: THE SPAWN BEACON</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
            Let's <span className="text-red-600">Connect</span>
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            I am actively seeking an entry-level Full Stack Developer role. 
            Feel free to reach out directly via email, phone, or LinkedIn!
          </p>
        </div>

        {/* Contact Block Card */}
        <div className="mt-12 block-card p-6 sm:p-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Email Card */}
            <div className="rounded-xl border-2 border-slate-900 bg-slate-50 p-4 flex flex-col justify-between shadow-[2px_2px_0px_0px_#0f172a]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-slate-900 bg-red-100 text-red-600 text-xl">
                  <MdEmail />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs text-slate-500">Direct Email</p>
                  <p className="font-mono text-xs sm:text-sm font-bold text-slate-900 truncate">
                    {email}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <a
                  href={`mailto:${email}?subject=Full%20Stack%20Developer%20Opportunity`}
                  className="block-btn-primary flex-1 py-1.5 text-xs"
                >
                  <FiSend /> Send Email
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="rounded-lg border-2 border-slate-900 bg-white px-3 py-1.5 text-xs font-mono font-bold text-slate-800 hover:bg-slate-100 transition"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? <FiCheck className="text-emerald-600" /> : <MdContentCopy />}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="rounded-xl border-2 border-slate-900 bg-slate-50 p-4 flex flex-col justify-between shadow-[2px_2px_0px_0px_#0f172a]">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border-2 border-slate-900 bg-red-100 text-red-600 text-xl">
                  <FaPhone />
                </div>
                <div>
                  <p className="font-mono text-xs text-slate-500">Phone / WhatsApp</p>
                  <p className="font-mono text-xs sm:text-sm font-bold text-slate-900">
                    {phone}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <a
                  href={`tel:${phone}`}
                  className="block-btn-secondary flex-1 py-1.5 text-xs"
                >
                  <FaPhone className="text-xs text-red-500" /> Call Me
                </a>
                <button
                  onClick={handleCopyPhone}
                  className="rounded-lg border-2 border-slate-900 bg-white px-3 py-1.5 text-xs font-mono font-bold text-slate-800 hover:bg-slate-100 transition"
                  title="Copy phone number"
                >
                  {copiedPhone ? <FiCheck className="text-emerald-600" /> : <MdContentCopy />}
                </button>
              </div>
            </div>

            {/* GitHub Card */}
            <a
              href="https://github.com/rajesh-kumar-7"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border-2 border-slate-900 bg-white p-4 flex items-center justify-between shadow-[2px_2px_0px_0px_#0f172a] hover:bg-red-50 hover:border-red-600 transition"
            >
              <div className="flex items-center gap-3">
                <AiFillGithub className="text-3xl text-slate-900" />
                <div>
                  <p className="font-mono text-xs text-slate-500">GitHub</p>
                  <p className="font-mono text-xs sm:text-sm font-bold text-slate-900">
                    github.com/rajesh-kumar-7
                  </p>
                </div>
              </div>
              <span className="font-pixel text-xs text-red-600 font-bold">➔</span>
            </a>

            {/* LinkedIn Card */}
            <a
              href="https://www.linkedin.com/in/rajeshkumar57/"
              target="_blank"
              rel="noreferrer"
              className="rounded-xl border-2 border-slate-900 bg-white p-4 flex items-center justify-between shadow-[2px_2px_0px_0px_#0f172a] hover:bg-red-50 hover:border-red-600 transition"
            >
              <div className="flex items-center gap-3">
                <AiFillLinkedin className="text-3xl text-blue-600" />
                <div>
                  <p className="font-mono text-xs text-slate-500">LinkedIn</p>
                  <p className="font-mono text-xs sm:text-sm font-bold text-slate-900">
                    linkedin.com/in/rajeshkumar57
                  </p>
                </div>
              </div>
              <span className="font-pixel text-xs text-red-600 font-bold">➔</span>
            </a>

          </div>

          {/* Location & Status Banner */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
            <div className="flex items-center gap-2 text-slate-700">
              <FaLocationDot className="text-red-500" />
              <span>India 🇮🇳 (Ready for Remote or Onsite Relocation)</span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-600 font-bold">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Available for Immediate Hiring</span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t-2 border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-slate-600">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <span className="font-pixel text-red-600">[ RK ]</span>
            <span>Crafted by Rajesh Kumar — Full Stack Developer</span>
          </div>

          <a
            href="#home"
            className="hover:text-red-600 font-pixel text-xs font-bold transition"
          >
            ▲ BACK TO SPAWN POINT
          </a>
        </footer>
      </div>
    </motion.section>
  );
};

export default Contact;
