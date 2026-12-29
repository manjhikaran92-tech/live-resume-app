import React, { useState } from 'react';
import { 
  Mail, 
  MapPin, 
  Phone, 
  Globe, 
  Code2, 
  Download, 
  Edit3, 
  Check, 
  Copy, 
  Sparkles,
  ExternalLink,
  Award,
  BookOpen,
  Briefcase
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';


export default function Hero({ resumeData, onOpenEditor, onPrint }) {
  const { personal } = resumeData;
  const [copiedField, setCopiedField] = useState(null);

  const copyToClipboard = (text, fieldName) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  return (
    <section id="hero" className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background ambient glow effect */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-72 bg-gradient-to-tr from-cyan-600/15 via-indigo-600/15 to-purple-600/15 blur-[120px] pointer-events-none rounded-full" />

      <div className="relative z-10">
        
        {/* Availability Status Badge */}
        {personal.status && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-emerald-400 text-xs font-semibold shadow-lg shadow-emerald-950/40 mb-6 backdrop-blur-md">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>{personal.status}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left / Main Profile Bio */}
          <div className="lg:col-span-8 space-y-5 text-left">
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-2">
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                  {personal.fullName || "Your Name"}
                </span>
              </h1>
              <h2 className="text-xl sm:text-2xl font-semibold text-cyan-300 tracking-wide flex items-center gap-2">
                <span>{personal.title}</span>
              </h2>
            </div>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-3xl">
              {personal.tagline}
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl border-l-2 border-cyan-500/40 pl-4 py-0.5 bg-slate-900/40 rounded-r-lg">
              {personal.bio}
            </p>

            {/* Quick Contact & Social Pills */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              {personal.email && (
                <button
                  onClick={() => copyToClipboard(personal.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 border border-slate-800 hover:border-cyan-500/40 text-xs transition-all shadow-sm"
                  title="Click to copy email"
                >
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  <span>{personal.email}</span>
                  {copiedField === 'email' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-slate-500" />}
                </button>
              )}

              {personal.phone && (
                <button
                  onClick={() => copyToClipboard(personal.phone, 'phone')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-300 border border-slate-800 hover:border-cyan-500/40 text-xs transition-all shadow-sm"
                  title="Click to copy phone"
                >
                  <Phone className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{personal.phone}</span>
                  {copiedField === 'phone' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-slate-500" />}
                </button>
              )}

              {personal.location && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 text-slate-300 border border-slate-800 text-xs shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-rose-400" />
                  <span>{personal.location}</span>
                </div>
              )}

              {personal.github && (
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-600 text-xs transition-all shadow-sm"
                >
                  <GithubIcon className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              )}

              {personal.linkedin && (
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-cyan-400 border border-slate-800 hover:border-cyan-600/40 text-xs transition-all shadow-sm"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-cyan-400" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              )}

              {personal.leetcode && (
                <a
                  href={personal.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-amber-400 border border-slate-800 hover:border-amber-600/40 text-xs transition-all shadow-sm"
                >
                  <Code2 className="w-3.5 h-3.5 text-amber-400" />
                  <span>LeetCode</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              )}

              {personal.website && (
                <a
                  href={personal.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-purple-400 border border-slate-800 hover:border-purple-600/40 text-xs transition-all shadow-sm"
                >
                  <Globe className="w-3.5 h-3.5 text-purple-400" />
                  <span>Portfolio</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <button
                onClick={onPrint}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Resume</span>
              </button>

              <button
                onClick={onOpenEditor}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 hover:text-white font-medium text-sm border border-slate-700 hover:border-slate-500 transition-all cursor-pointer shadow-sm"
              >
                <Edit3 className="w-4 h-4 text-cyan-400" />
                <span>Customize Data</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-slate-400 hover:text-cyan-300 text-sm font-medium transition-colors"
              >
                <span>Get In Touch</span>
                <span>&rarr;</span>
              </a>
            </div>
          </div>

          {/* Right / Avatar & High-Impact Metric Stat Cards */}
          <div className="lg:col-span-4 flex flex-col items-center">
            
            {/* High-tech Glow Avatar */}
            <div className="relative group mb-6">
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 rounded-3xl blur-md opacity-75 group-hover:opacity-100 transition duration-500 group-hover:scale-105" />
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl overflow-hidden bg-slate-950 border-2 border-slate-700/80 shadow-2xl flex items-center justify-center">
                {personal.avatar ? (
                  <img
                    src={personal.avatar}
                    alt={personal.fullName}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                ) : null}
                <div className="absolute inset-0 flex items-center justify-center text-4xl font-extrabold text-cyan-400 -z-10">
                  {personal.fullName?.split(" ").map(n => n[0]).join("") || "AR"}
                </div>
              </div>

              {/* Verified Badge */}
              <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-cyan-500 to-indigo-600 text-white p-2 rounded-xl shadow-lg border border-slate-900 flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
              </div>
            </div>

            {/* Quick Metrics Grid */}
            <div className="w-full grid grid-cols-2 gap-3 max-w-sm">
              {personal.metrics?.map((metric, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md hover:border-cyan-500/30 transition-all text-center"
                >
                  <div className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-indigo-300 bg-clip-text text-transparent">
                    {metric.value}
                  </div>
                  <div className="text-[11px] font-medium text-slate-400 mt-0.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
