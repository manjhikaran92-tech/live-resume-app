import React from 'react';
import { UserCheck, Heart, Sparkles, Languages, FileSignature } from 'lucide-react';

export default function PersonalDetailsSection({ personal }) {
  return (
    <section id="personal-details" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-2">
          <UserCheck className="w-4 h-4" />
          <span>Profile & Background</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Personal Details, Strengths & Interests
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md shadow-xl">
          <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <UserCheck className="w-4 h-4 text-cyan-400" />
            <span>Personal Information</span>
          </h3>
          <dl className="space-y-2.5 text-xs sm:text-sm">
            {personal.fatherName && (
              <div className="flex justify-between gap-2 py-1 border-b border-slate-800/60">
                <dt className="text-slate-400">Father's Name</dt>
                <dd className="text-slate-200 font-medium text-right">{personal.fatherName}</dd>
              </div>
            )}
            {personal.dob && (
              <div className="flex justify-between gap-2 py-1 border-b border-slate-800/60">
                <dt className="text-slate-400">Date of Birth</dt>
                <dd className="text-slate-200 font-medium text-right">{personal.dob}</dd>
              </div>
            )}
            {personal.gender && (
              <div className="flex justify-between gap-2 py-1 border-b border-slate-800/60">
                <dt className="text-slate-400">Gender</dt>
                <dd className="text-slate-200 font-medium text-right">{personal.gender}</dd>
              </div>
            )}
            {personal.nationality && (
              <div className="flex justify-between gap-2 py-1 border-b border-slate-800/60">
                <dt className="text-slate-400">Nationality</dt>
                <dd className="text-slate-200 font-medium text-right">{personal.nationality}</dd>
              </div>
            )}
            {personal.maritalStatus && (
              <div className="flex justify-between gap-2 py-1 border-b border-slate-800/60">
                <dt className="text-slate-400">Marital Status</dt>
                <dd className="text-slate-200 font-medium text-right">{personal.maritalStatus}</dd>
              </div>
            )}
            {personal.address && (
              <div className="flex justify-between gap-2 py-1">
                <dt className="text-slate-400">Address</dt>
                <dd className="text-slate-200 font-medium text-right">{personal.address}</dd>
              </div>
            )}
          </dl>
        </div>

        {/* Strengths & Languages */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md shadow-xl flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Core Strengths</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {personal.strengths?.map((str, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/25 text-xs font-medium"
                >
                  {str}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80">
            <h3 className="text-base font-bold text-white mb-3 flex items-center gap-2">
              <Languages className="w-4 h-4 text-emerald-400" />
              <span>Languages Known</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {personal.spokenLanguages?.map((lang, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-emerald-500/10 text-emerald-300 border border-emerald-500/25 text-xs font-semibold"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Hobbies, Interests & Declaration */}
        <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md shadow-xl flex flex-col justify-between gap-5">
          <div>
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" />
              <span>Hobbies & Interests</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {personal.hobbies?.map((hobby, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-lg bg-slate-800/80 text-slate-300 border border-slate-700/70 text-xs font-medium"
                >
                  {hobby}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800/80">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-300 mb-1.5">
              <FileSignature className="w-4 h-4 text-cyan-400" />
              <span>Declaration</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              I hereby declare that all the information provided above is true and correct to the best of my knowledge and belief.
            </p>
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500">
              <span>Place: Ranchi</span>
              <span className="font-semibold text-slate-300">— {personal.fullName}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
