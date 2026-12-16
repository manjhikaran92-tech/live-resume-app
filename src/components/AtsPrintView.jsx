import React from 'react';

export default function AtsPrintView({ resumeData }) {
  const { personal, studies, technicalSkills, achievements, projects, experience, certifications } = resumeData;

  return (
    <div className="bg-white text-slate-900 font-sans max-w-4xl mx-auto p-8 sm:p-12 shadow-2xl rounded-2xl print:p-0 print:shadow-none print:rounded-none print:max-w-none">
      
      {/* ATS Header */}
      <div className="border-b-2 border-slate-900 pb-4 mb-6 text-center">
        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-slate-950">
          {personal.fullName}
        </h1>
        <div className="text-base font-semibold text-slate-700 mt-1">
          {personal.title}
        </div>
        
        {/* Contact Strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-slate-600 mt-2 font-medium">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>• {personal.phone}</span>}
          {personal.location && <span>• {personal.location}</span>}
          {personal.linkedin && <span>• {personal.linkedin.replace("https://", "")}</span>}
          {personal.github && <span>• {personal.github.replace("https://", "")}</span>}
          {personal.website && <span>• {personal.website.replace("https://", "")}</span>}
        </div>
      </div>

      {/* Summary */}
      {personal.bio && (
        <div className="mb-6 page-break-avoid">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5 mb-2">
            Professional Summary
          </h2>
          <p className="text-xs text-slate-700 leading-relaxed text-justify">
            {personal.bio}
          </p>
        </div>
      )}

      {/* Technical Skills */}
      {technicalSkills?.categories && (
        <div className="mb-6 page-break-avoid">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5 mb-2">
            Technical Skills & Proficiencies
          </h2>
          <div className="space-y-1 text-xs">
            {technicalSkills.categories.map((cat, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row sm:items-start gap-1">
                <span className="font-bold text-slate-900 min-w-[170px]">{cat.name}:</span>
                <span className="text-slate-700">
                  {cat.skills.map(s => s.name).join(", ")}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Work Experience */}
      {experience && experience.length > 0 && (
        <div className="mb-6 page-break-avoid">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5 mb-2">
            Work Experience & Internships
          </h2>
          <div className="space-y-4">
            {experience.map((exp, idx) => (
              <div key={exp.id || idx}>
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-slate-950">{exp.role}</span>
                    <span className="text-slate-700"> — {exp.company}</span>
                    {exp.type && <span className="text-slate-500 italic"> ({exp.type})</span>}
                  </div>
                  <div className="font-medium text-slate-600 text-right">
                    <span>{exp.duration}</span>
                    {exp.location && <span> | {exp.location}</span>}
                  </div>
                </div>

                {exp.bullets && exp.bullets.length > 0 && (
                  <ul className="list-disc list-outside ml-4 mt-1.5 space-y-1 text-xs text-slate-700">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="leading-relaxed">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Studies & Education */}
      {studies && studies.length > 0 && (
        <div className="mb-6 page-break-avoid">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5 mb-2">
            Education & Academic Studies
          </h2>
          <div className="space-y-4">
            {studies.map((edu, idx) => (
              <div key={edu.id || idx}>
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-slate-950">{edu.degree}</span>
                    <span className="text-slate-700"> — {edu.institution}</span>
                    {edu.gpa && <span className="font-semibold text-slate-800"> (GPA: {edu.gpa})</span>}
                  </div>
                  <div className="font-medium text-slate-600 text-right">
                    <span>{edu.duration}</span>
                    {edu.location && <span> | {edu.location}</span>}
                  </div>
                </div>

                {edu.honors && (
                  <div className="text-xs text-slate-700 italic mt-0.5">
                    Honors: {edu.honors}
                  </div>
                )}

                {edu.coursework && edu.coursework.length > 0 && (
                  <div className="text-xs text-slate-600 mt-1">
                    <span className="font-semibold text-slate-800">Relevant Coursework: </span>
                    {edu.coursework.join(", ")}
                  </div>
                )}

                {edu.highlights && edu.highlights.length > 0 && (
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-xs text-slate-700">
                    {edu.highlights.map((h, hIdx) => (
                      <li key={hIdx}>{h}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Software Projects */}
      {projects && projects.length > 0 && (
        <div className="mb-6 page-break-avoid">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5 mb-2">
            Key Software Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj, idx) => (
              <div key={proj.id || idx}>
                <div className="flex justify-between items-baseline text-xs">
                  <div>
                    <span className="font-bold text-slate-950">{proj.title}</span>
                    {proj.category && <span className="text-slate-500 italic"> ({proj.category})</span>}
                  </div>
                  <div className="text-slate-600 text-[11px]">
                    {proj.github && <span>Repo: {proj.github.replace("https://", "")}</span>}
                  </div>
                </div>

                <p className="text-xs text-slate-700 mt-0.5">
                  {proj.description}
                </p>

                {proj.highlights && proj.highlights.length > 0 && (
                  <ul className="list-disc list-outside ml-4 mt-1 space-y-0.5 text-xs text-slate-700">
                    {proj.highlights.map((hl, hlIdx) => (
                      <li key={hlIdx}>{hl}</li>
                    ))}
                  </ul>
                )}

                {proj.tags && proj.tags.length > 0 && (
                  <div className="text-[11px] text-slate-600 mt-0.5">
                    <span className="font-semibold text-slate-800">Technologies: </span>
                    {proj.tags.join(", ")}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Achievements & Awards */}
      {achievements && achievements.length > 0 && (
        <div className="mb-6 page-break-avoid">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5 mb-2">
            Achievements, Awards & Milestones
          </h2>
          <div className="space-y-2">
            {achievements.map((ach, idx) => (
              <div key={ach.id || idx} className="text-xs">
                <div className="flex justify-between items-baseline font-bold text-slate-950">
                  <span>{ach.title} {ach.badge && <span className="font-normal text-slate-600">({ach.badge})</span>}</span>
                  <span className="font-medium text-slate-600">{ach.year}</span>
                </div>
                <div className="text-slate-700">
                  <span className="font-medium">{ach.issuer}: </span>
                  {ach.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <div className="mb-6 page-break-avoid">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5 mb-2">
            Certifications & Accreditations
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {certifications.map((cert, idx) => (
              <div key={cert.id || idx} className="border-l-2 border-slate-300 pl-2">
                <div className="font-bold text-slate-950">{cert.name}</div>
                <div className="text-slate-600">
                  {cert.issuer} {cert.date && <span>• {cert.date}</span>}
                </div>
                {cert.credentialId && (
                  <div className="text-[10px] text-slate-500 font-mono">
                    ID: {cert.credentialId}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Personal Details, Strengths & Languages */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-xs page-break-avoid">
        <div>
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5 mb-2">
            Personal Information
          </h2>
          <div className="space-y-0.5 text-slate-700">
            {personal.fatherName && <div><span className="font-semibold">Father's Name:</span> {personal.fatherName}</div>}
            {personal.dob && <div><span className="font-semibold">Date of Birth:</span> {personal.dob}</div>}
            {personal.gender && <div><span className="font-semibold">Gender:</span> {personal.gender} | <span className="font-semibold">Nationality:</span> {personal.nationality}</div>}
            {personal.maritalStatus && <div><span className="font-semibold">Marital Status:</span> {personal.maritalStatus}</div>}
            {personal.spokenLanguages && <div><span className="font-semibold">Languages Known:</span> {personal.spokenLanguages.join(", ")}</div>}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 border-b border-slate-400 pb-0.5 mb-2">
            Strengths & Hobbies
          </h2>
          <div className="space-y-1 text-slate-700">
            {personal.strengths && <div><span className="font-semibold">Strengths:</span> {personal.strengths.join(", ")}</div>}
            {personal.hobbies && <div><span className="font-semibold">Hobbies & Interests:</span> {personal.hobbies.join(", ")}</div>}
          </div>
        </div>
      </div>

      {/* Declaration */}
      <div className="pt-3 border-t border-slate-300 text-xs text-slate-700 page-break-avoid">
        <div className="font-bold uppercase tracking-wider text-[11px] text-slate-900 mb-1">Declaration</div>
        <p>I hereby declare that all the information provided above is true and correct to the best of my knowledge and belief.</p>
        <div className="mt-3 flex justify-between font-semibold text-slate-900">
          <span>Place: {personal.address || "Ranchi"}</span>
          <span>({personal.fullName})</span>
        </div>
      </div>

    </div>
  );
}
