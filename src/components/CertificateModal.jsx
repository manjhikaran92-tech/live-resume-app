import React from 'react';
import { X, ExternalLink, Download, Award } from 'lucide-react';

export default function CertificateModal({ cert, onClose }) {
  if (!cert) return null;

  const isPdf = cert.fileType === 'pdf' || cert.fileUrl?.toLowerCase().endsWith('.pdf');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 no-print"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between gap-4 bg-slate-900/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <Award className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="min-w-0">
              <h3 className="text-sm font-bold text-white truncate">
                {cert.name || cert.title}
              </h3>
              <p className="text-xs text-slate-400 truncate">
                {cert.issuer} {cert.credentialId ? `• ${cert.credentialId}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={cert.fileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Open File</span>
            </a>
            <a
              href={cert.fileUrl}
              download
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close certificate preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Viewer Body */}
        <div className="flex-1 overflow-auto bg-slate-950 flex items-center justify-center p-4">
          {isPdf ? (
            <iframe
              src={cert.fileUrl}
              title={cert.name || cert.title}
              className="w-full h-[70vh] rounded-lg border border-slate-800 bg-white"
            />
          ) : (
            <img
              src={cert.fileUrl}
              alt={cert.name || cert.title}
              className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-lg"
            />
          )}
        </div>
      </div>
    </div>
  );
}
