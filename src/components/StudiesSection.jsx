import React from 'react';
import { GraduationCap, Calendar, MapPin, Award, BookOpen, CheckCircle, Plus } from 'lucide-react';

export default function StudiesSection({ studies, onOpenEditor }) {
  return (
    <section id="studies" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <GraduationCap className="w-4 h-4" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education & Studies
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Formal degrees, academic milestones, specialized coursework, and university research.
          </p>
        </div>

        <button
          onClick={() => onOpenEditor('studies')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 hover:bg-cyan-900/40 hover:border-cyan-700 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add / Edit Studies</span>
        </button>
      </div>

      {/* Studies Timeline */}
      <div className="relative border-l border-slate-800 ml-4 sm:ml-6 space-y-10">
        {studies?.map((edu, idx) => (
          <div key={edu.id || idx} className="relative pl-6 sm:pl-8 group">
            
            {/* Timeline Dot Icon */}
            <div className="absolute -left-3.5 top-1.5 w-7 h-7 rounded-full bg-slate-950 border-2 border-cyan-500/80 flex items-center justify-center text-cyan-400 shadow-md shadow-cyan-500/20 group-hover:scale-110 group-hover:border-cyan-400 transition-all">
              <GraduationCap className="w-3.5 h-3.5" />
            </div>

            {/* Study Card */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/40 backdrop-blur-md shadow-xl transition-all duration-300">
              
              {/* Header row: Degree, Institution, GPA */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {edu.degree}
                  </h3>
                  <div className="text-base font-semibold text-slate-300 mt-0.5">
                    {edu.institution}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {edu.gpa && (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 shadow-sm">
                      GPA: {edu.gpa}
                    </span>
                  )}
                  {edu.duration && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-800/80 text-slate-300 border border-slate-700/80">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {edu.duration}
                    </span>
                  )}
                  {edu.location && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-800/80 text-slate-300 border border-slate-700/80">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {edu.location}
                    </span>
                  )}
                </div>
              </div>

              {/* Honors Badge */}
              {edu.honors && (
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-medium mb-4">
                  <Award className="w-3.5 h-3.5 text-amber-400" />
                  <span>Honors: {edu.honors}</span>
                </div>
              )}

              {/* Highlights & Key Achievements */}
              {edu.highlights && edu.highlights.length > 0 && (
                <div className="space-y-2 mb-5">
                  {edu.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Major Coursework Tags */}
              {edu.coursework && edu.coursework.length > 0 && (
                <div className="pt-4 border-t border-slate-800/80">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-2.5">
                    <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Key Coursework & Domains:</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, cIdx) => (
                      <span
                        key={cIdx}
                        className="px-2.5 py-1 rounded-md bg-slate-800/70 hover:bg-slate-700/60 text-slate-300 text-xs font-mono transition-colors border border-slate-700/50"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
