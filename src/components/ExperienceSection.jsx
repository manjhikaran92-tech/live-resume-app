import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, Plus } from 'lucide-react';

export default function ExperienceSection({ experience, onOpenEditor }) {
  return (
    <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Briefcase className="w-4 h-4" />
            <span>Career Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Work Experience & Internships
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Professional roles, engineering contributions, team leadership, and real-world system impacts.
          </p>
        </div>

        <button
          onClick={() => onOpenEditor('experience')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-indigo-400 bg-indigo-950/40 border border-indigo-800/40 hover:bg-indigo-900/40 hover:border-indigo-700 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add / Edit Experience</span>
        </button>
      </div>

      {/* Timeline */}
      <div className="relative border-l border-slate-800 ml-4 sm:ml-6 space-y-10">
        {experience?.map((exp, idx) => (
          <div key={exp.id || idx} className="relative pl-6 sm:pl-8 group">
            
            {/* Timeline Dot Icon */}
            <div className="absolute -left-3.5 top-1.5 w-7 h-7 rounded-full bg-slate-950 border-2 border-indigo-500/80 flex items-center justify-center text-indigo-400 shadow-md shadow-indigo-500/20 group-hover:scale-110 group-hover:border-indigo-400 transition-all">
              <Briefcase className="w-3.5 h-3.5" />
            </div>

            {/* Experience Card */}
            <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-indigo-500/40 backdrop-blur-md shadow-xl transition-all duration-300">
              
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-3">
                <div>
                  <h3 className="text-xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {exp.role}
                  </h3>
                  <div className="text-base font-semibold text-slate-300 mt-0.5">
                    {exp.company}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {exp.type && (
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/30">
                      {exp.type}
                    </span>
                  )}
                  {exp.duration && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-800/80 text-slate-300 border border-slate-700">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {exp.duration}
                    </span>
                  )}
                  {exp.location && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-slate-800/80 text-slate-300 border border-slate-700">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {exp.location}
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              {exp.description && (
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {exp.description}
                </p>
              )}

              {/* Bullet Points */}
              {exp.bullets && exp.bullets.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  {exp.bullets.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                      <CheckCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
