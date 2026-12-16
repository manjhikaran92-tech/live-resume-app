import React, { useState } from 'react';
import { 
  FileText, 
  Printer, 
  Edit3, 
  Eye, 
  Download, 
  Upload, 
  RotateCcw, 
  Menu, 
  X, 
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function Navbar({ 
  resumeData, 
  onOpenEditor, 
  onPrint, 
  atsMode, 
  setAtsMode, 
  onResetData, 
  onExportJson, 
  onImportJson 
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showDataMenu, setShowDataMenu] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const navLinks = [
    { label: "About", href: "#hero" },
    { label: "Studies", href: "#studies" },
    { label: "Skills", href: "#skills" },
    { label: "Achievements", href: "#achievements" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Certifications", href: "#certifications" },
    { label: "Contact", href: "#contact" },
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand / Name */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-500 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:shadow-cyan-500/40 transition-all">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-cyan-400 group-hover:rotate-12 transition-transform" />
            </div>
          </div>
          <div>
            <div className="font-bold text-slate-100 text-sm sm:text-base tracking-tight flex items-center gap-1.5">
              <span>{resumeData.personal.fullName || "Live Resume"}</span>
              <span className="hidden sm:inline-block text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50">
                Live
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block truncate max-w-[200px]">
              {resumeData.personal.title}
            </p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 text-xs font-medium text-slate-300">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-2.5 py-1.5 rounded-lg hover:text-cyan-400 hover:bg-slate-800/50 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* ATS Mode / Dark Mode Toggle */}
          <button
            onClick={() => setAtsMode(!atsMode)}
            className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              atsMode
                ? 'bg-amber-500/10 text-amber-300 border-amber-500/40'
                : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-slate-600'
            }`}
            title="Toggle ATS Printable White Mode vs Tech Glow Dark Mode"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{atsMode ? 'Tech Theme' : 'ATS Paper Mode'}</span>
          </button>

          {/* Print PDF Button */}
          <button
            onClick={onPrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-900 text-slate-200 border border-slate-700/80 hover:bg-slate-800 hover:border-cyan-500/50 hover:text-cyan-300 transition-all shadow-sm"
            title="Export or Print PDF Resume"
          >
            <Printer className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Print / PDF</span>
          </button>

          {/* Live Editor Trigger */}
          <button
            onClick={onOpenEditor}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:brightness-110 transition-all cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Live Editor</span>
          </button>

          {/* Quick Data Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowDataMenu(!showDataMenu)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
              title="Data Options (Backup/Restore/Share)"
            >
              <FileText className="w-4 h-4" />
            </button>

            {showDataMenu && (
              <div 
                className="absolute right-0 mt-2 w-52 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl p-1.5 z-50 animate-in fade-in zoom-in-95"
                onMouseLeave={() => setShowDataMenu(false)}
              >
                <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 border-b border-slate-800">
                  Data & Backup
                </div>
                <button
                  onClick={() => { onExportJson(); setShowDataMenu(false); }}
                  className="w-full text-left flex items-center gap-2 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-cyan-400 rounded-lg transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export Resume (JSON)</span>
                </button>
                <label className="w-full cursor-pointer flex items-center gap-2 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-cyan-400 rounded-lg transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Import Resume (JSON)</span>
                  <input
                    type="file"
                    accept=".json"
                    className="hidden"
                    onChange={(e) => {
                      onImportJson(e);
                      setShowDataMenu(false);
                    }}
                  />
                </label>
                <button
                  onClick={() => { handleCopyLink(); setShowDataMenu(false); }}
                  className="w-full text-left flex items-center gap-2 px-3 py-2 text-xs text-slate-300 hover:bg-slate-800 hover:text-cyan-400 rounded-lg transition-colors"
                >
                  {copiedLink ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? "Link Copied!" : "Copy Share Link"}</span>
                </button>
                <div className="border-t border-slate-800 my-1"></div>
                <button
                  onClick={() => { onResetData(); setShowDataMenu(false); }}
                  className="w-full text-left flex items-center gap-2 px-3 py-2 text-xs text-rose-400 hover:bg-rose-950/30 rounded-lg transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset to Default</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-slate-800 bg-slate-950 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-slate-900 hover:text-cyan-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-800 flex gap-2">
            <button
              onClick={() => { setAtsMode(!atsMode); setMobileMenuOpen(false); }}
              className="flex-1 py-2 text-center text-xs font-medium rounded-lg border border-slate-700 bg-slate-900 text-slate-300"
            >
              {atsMode ? 'Tech Theme' : 'ATS Paper Mode'}
            </button>
            <button
              onClick={() => { onPrint(); setMobileMenuOpen(false); }}
              className="flex-1 py-2 text-center text-xs font-medium rounded-lg bg-cyan-600 text-white"
            >
              Print / PDF
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
