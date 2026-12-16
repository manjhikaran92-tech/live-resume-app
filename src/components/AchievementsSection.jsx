import React, { useState } from 'react';
import { Trophy, Award, Star, Calendar, Eye, Plus } from 'lucide-react';
import CertificateModal from './CertificateModal';

export default function AchievementsSection({ achievements, onOpenEditor }) {
  const [selectedAch, setSelectedAch] = useState(null);

  return (
    <section id="achievements" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Trophy className="w-4 h-4" />
            <span>Honors & Recognitions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Key Achievements & Hackathons
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Hackathon participations, NPTEL Elite certification, Oracle Academy completion, and technical milestones.
          </p>
        </div>

        <button
          onClick={() => onOpenEditor('achievements')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-amber-400 bg-amber-950/40 border border-amber-800/40 hover:bg-amber-900/40 hover:border-amber-700 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add / Edit Achievements</span>
        </button>
      </div>

      {/* Achievements Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements?.map((ach, idx) => (
          <div
            key={ach.id || idx}
            className="relative group p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-amber-500/40 backdrop-blur-md shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            {/* Subtle glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

            <div>
              {/* Card Top Row: Trophy Icon & Badge */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-105 group-hover:bg-amber-500/20 transition-all shadow-sm">
                  {idx % 2 === 0 ? <Trophy className="w-5 h-5" /> : <Award className="w-5 h-5" />}
                </div>

                <div className="flex items-center gap-2 flex-wrap justify-end">
                  {ach.badge && (
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      {ach.badge}
                    </span>
                  )}
                  {ach.year && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-800/80 text-slate-300 border border-slate-700">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {ach.year}
                    </span>
                  )}
                </div>
              </div>

              {/* Title & Issuer */}
              <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors mb-1">
                {ach.title}
              </h3>
              <div className="text-xs font-medium text-cyan-400 mb-3">
                Issued by: {ach.issuer} {ach.category && <span className="text-slate-500">• {ach.category}</span>}
              </div>

              {/* Description */}
              <p className="text-slate-300 text-sm leading-relaxed">
                {ach.description}
              </p>
            </div>

            {/* Bottom Accent */}
            <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-slate-500">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Star className="w-3.5 h-3.5 text-amber-400" />
                <span>Verified Milestone</span>
              </span>
              {ach.fileUrl ? (
                <button
                  onClick={() => setSelectedAch(ach)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-medium transition-colors cursor-pointer relative z-10"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Certificate</span>
                </button>
              ) : (
                <span className="font-mono text-[11px] text-slate-500">ID #{ach.id || `ACH-${idx + 1}`}</span>
              )}
            </div>

          </div>
        ))}
      </div>

      <CertificateModal cert={selectedAch} onClose={() => setSelectedAch(null)} />

    </section>
  );
}
