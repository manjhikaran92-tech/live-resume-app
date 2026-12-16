import React, { useState } from 'react';
import { ShieldCheck, Award, ExternalLink, Calendar, Eye, Plus } from 'lucide-react';
import CertificateModal from './CertificateModal';

export default function CertificationsSection({ certifications, onOpenEditor }) {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" />
            <span>Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Licenses & Certifications
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Verified credentials, NPTEL IIT Madras certification, Oracle Academy completion, and national hackathon awards.
          </p>
        </div>

        <button
          onClick={() => onOpenEditor('certifications')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 hover:bg-emerald-900/40 hover:border-emerald-700 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add / Edit Certifications</span>
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {certifications?.map((cert, idx) => (
          <div
            key={cert.id || idx}
            className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-emerald-500/40 backdrop-blur-md shadow-xl transition-all duration-300 flex items-start justify-between gap-4 group"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 group-hover:scale-105 group-hover:bg-emerald-500/20 transition-all shadow-sm">
                <Award className="w-5 h-5" />
              </div>

              <div>
                <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                  {cert.name}
                </h3>
                <div className="text-xs font-semibold text-slate-300 mt-0.5">
                  {cert.issuer}
                </div>

                <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-400">
                  {cert.date && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span>{cert.date}</span>
                    </span>
                  )}
                  {cert.credentialId && (
                    <span className="font-mono text-[11px] text-slate-400 bg-slate-950/60 px-2 py-0.5 rounded border border-slate-800">
                      {cert.credentialId}
                    </span>
                  )}
                </div>

                {(cert.fileUrl || cert.verifyUrl) && (
                  <div className="mt-3 flex items-center gap-2">
                    {cert.fileUrl && (
                      <button
                        onClick={() => setSelectedCert(cert)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-medium transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>View Certificate</span>
                      </button>
                    )}
                    {cert.verifyUrl && !cert.fileUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-emerald-950 text-slate-300 hover:text-emerald-300 border border-slate-700/80 text-xs font-medium transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Verify</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            {cert.fileUrl && (
              <button
                onClick={() => setSelectedCert(cert)}
                className="p-2 rounded-xl bg-slate-800/80 hover:bg-emerald-950 text-slate-400 hover:text-emerald-300 border border-slate-700/80 hover:border-emerald-500/40 transition-all shrink-0 cursor-pointer"
                title="Preview Certificate"
              >
                <Eye className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>

      <CertificateModal cert={selectedCert} onClose={() => setSelectedCert(null)} />

    </section>
  );
}
