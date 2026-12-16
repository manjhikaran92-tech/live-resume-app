import React, { useState } from 'react';
import { 
  X, 
  Save, 
  RotateCcw, 
  Plus, 
  Trash2, 
  Download, 
  Upload, 
  User, 
  GraduationCap, 
  Cpu, 
  Trophy, 
  FolderGit2, 
  Briefcase, 
  ShieldCheck, 
  Check, 
  Sparkles,
  Database
} from 'lucide-react';

export default function LiveEditorDrawer({
  isOpen,
  onClose,
  resumeData,
  setResumeData,
  initialTab = "personal",
  onResetData,
  onExportJson,
  onImportJson
}) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [savedFeedback, setSavedFeedback] = useState(false);

  if (!isOpen) return null;

  const triggerSaveNotification = () => {
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  // Helper to update personal field
  const handlePersonalChange = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personal: {
        ...prev.personal,
        [field]: value
      }
    }));
    triggerSaveNotification();
  };

  // Studies helpers
  const handleAddStudy = () => {
    const newStudy = {
      id: `edu-${Date.now()}`,
      degree: "Degree / Course Name",
      institution: "College or University",
      location: "City, Country",
      duration: "2022 - 2026",
      gpa: "3.9 / 4.0",
      honors: "First Class with Distinction",
      coursework: ["Algorithms", "Web Tech", "Databases"],
      highlights: ["Key project or academic honor"]
    };
    setResumeData(prev => ({
      ...prev,
      studies: [newStudy, ...prev.studies]
    }));
    triggerSaveNotification();
  };

  const handleDeleteStudy = (id) => {
    setResumeData(prev => ({
      ...prev,
      studies: prev.studies.filter(s => s.id !== id)
    }));
    triggerSaveNotification();
  };

  const handleUpdateStudy = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      studies: prev.studies.map(s => s.id === id ? { ...s, [field]: value } : s)
    }));
    triggerSaveNotification();
  };

  // Achievements helpers
  const handleAddAchievement = () => {
    const newAch = {
      id: `ach-${Date.now()}`,
      title: "New Award / Hackathon Honor",
      issuer: "Competition or Organization",
      year: "2025",
      category: "Hackathon",
      description: "Describe what you achieved, your rank, and the project built.",
      badge: "Winner"
    };
    setResumeData(prev => ({
      ...prev,
      achievements: [newAch, ...prev.achievements]
    }));
    triggerSaveNotification();
  };

  const handleDeleteAchievement = (id) => {
    setResumeData(prev => ({
      ...prev,
      achievements: prev.achievements.filter(a => a.id !== id)
    }));
    triggerSaveNotification();
  };

  const handleUpdateAchievement = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      achievements: prev.achievements.map(a => a.id === id ? { ...a, [field]: value } : a)
    }));
    triggerSaveNotification();
  };

  // Projects helpers
  const handleAddProject = () => {
    const newProj = {
      id: `proj-${Date.now()}`,
      title: "New Project Title",
      category: "Full Stack",
      description: "Brief summary of problem solved and technology used.",
      tags: ["React", "Node.js", "Tailwind"],
      highlights: ["Achieved 99.9% uptime", "Used by 1,000+ active users"],
      github: "https://github.com",
      live: "https://example.com",
      featured: true
    };
    setResumeData(prev => ({
      ...prev,
      projects: [newProj, ...prev.projects]
    }));
    triggerSaveNotification();
  };

  const handleDeleteProject = (id) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id)
    }));
    triggerSaveNotification();
  };

  const handleUpdateProject = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, [field]: value } : p)
    }));
    triggerSaveNotification();
  };

  // Experience helpers
  const handleAddExperience = () => {
    const newExp = {
      id: `exp-${Date.now()}`,
      role: "Software Engineer / Intern",
      company: "Company Name",
      location: "City / Remote",
      duration: "Jan 2024 - Present",
      type: "Full-Time",
      description: "Core responsibilities and tech stack utilized.",
      bullets: ["Built scalable services", "Improved system response latency"]
    };
    setResumeData(prev => ({
      ...prev,
      experience: [newExp, ...prev.experience]
    }));
    triggerSaveNotification();
  };

  const handleDeleteExperience = (id) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(e => e.id !== id)
    }));
    triggerSaveNotification();
  };

  const handleUpdateExperience = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(e => e.id === id ? { ...e, [field]: value } : e)
    }));
    triggerSaveNotification();
  };

  // Certifications helpers
  const handleAddCertification = () => {
    const newCert = {
      id: `cert-${Date.now()}`,
      name: "New Certificate Name",
      issuer: "AWS / Google / Coursera",
      date: "2024",
      credentialId: "CERT-12345",
      verifyUrl: "https://example.com"
    };
    setResumeData(prev => ({
      ...prev,
      certifications: [newCert, ...prev.certifications]
    }));
    triggerSaveNotification();
  };

  const handleDeleteCertification = (id) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.filter(c => c.id !== id)
    }));
    triggerSaveNotification();
  };

  const handleUpdateCertification = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      certifications: prev.certifications.map(c => c.id === id ? { ...c, [field]: value } : c)
    }));
    triggerSaveNotification();
  };

  // Skills helpers
  const handleAddSkillToCategory = (catIndex) => {
    setResumeData(prev => {
      const updatedCategories = [...prev.technicalSkills.categories];
      updatedCategories[catIndex].skills.push({
        name: "New Skill",
        level: 85,
        tag: "Advanced"
      });
      return {
        ...prev,
        technicalSkills: {
          ...prev.technicalSkills,
          categories: updatedCategories
        }
      };
    });
    triggerSaveNotification();
  };

  const handleUpdateSkill = (catIndex, skillIndex, field, value) => {
    setResumeData(prev => {
      const updatedCategories = [...prev.technicalSkills.categories];
      updatedCategories[catIndex].skills[skillIndex] = {
        ...updatedCategories[catIndex].skills[skillIndex],
        [field]: field === 'level' ? parseInt(value) || 0 : value
      };
      return {
        ...prev,
        technicalSkills: {
          ...prev.technicalSkills,
          categories: updatedCategories
        }
      };
    });
    triggerSaveNotification();
  };

  const handleDeleteSkill = (catIndex, skillIndex) => {
    setResumeData(prev => {
      const updatedCategories = [...prev.technicalSkills.categories];
      updatedCategories[catIndex].skills.splice(skillIndex, 1);
      return {
        ...prev,
        technicalSkills: {
          ...prev.technicalSkills,
          categories: updatedCategories
        }
      };
    });
    triggerSaveNotification();
  };

  const tabs = [
    { id: "personal", label: "Personal Info", icon: User },
    { id: "studies", label: "Studies & Edu", icon: GraduationCap },
    { id: "skills", label: "Skills", icon: Cpu },
    { id: "achievements", label: "Achievements", icon: Trophy },
    { id: "projects", label: "Projects", icon: FolderGit2 },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "certifications", label: "Certifications", icon: ShieldCheck },
    { id: "backup", label: "Backup & Sync", icon: Database },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden no-print">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-2xl bg-slate-950 border-l border-slate-800 shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-800/80 flex items-center justify-between bg-slate-900/60 backdrop-blur-md">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-white text-base">Live Resume Editor</h3>
                <p className="text-xs text-slate-400">Edits sync instantly to your live page & browser storage</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {savedFeedback && (
                <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Synced!</span>
                </span>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Subheader Navigation Tabs */}
          <div className="flex overflow-x-auto p-2 border-b border-slate-800/80 bg-slate-900/30 gap-1.5 scrollbar-thin">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
                      : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/50"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Body */}
          <div className="flex-1 overflow-y-auto p-5 space-y-6">
            
            {/* PERSONAL INFO TAB */}
            {activeTab === "personal" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Full Name</label>
                    <input
                      type="text"
                      value={resumeData.personal.fullName || ""}
                      onChange={(e) => handlePersonalChange('fullName', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Professional Title</label>
                    <input
                      type="text"
                      value={resumeData.personal.title || ""}
                      onChange={(e) => handlePersonalChange('title', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Elevator Pitch / Tagline</label>
                  <input
                    type="text"
                    value={resumeData.personal.tagline || ""}
                    onChange={(e) => handlePersonalChange('tagline', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Professional Summary / Bio</label>
                  <textarea
                    rows={4}
                    value={resumeData.personal.bio || ""}
                    onChange={(e) => handlePersonalChange('bio', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Availability Status</label>
                  <input
                    type="text"
                    value={resumeData.personal.status || ""}
                    onChange={(e) => handlePersonalChange('status', e.target.value)}
                    placeholder="e.g. Open to Full-Time Engineering Roles"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Profile Avatar Image URL</label>
                  <input
                    type="text"
                    value={resumeData.personal.avatar || ""}
                    onChange={(e) => handlePersonalChange('avatar', e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Email</label>
                    <input
                      type="email"
                      value={resumeData.personal.email || ""}
                      onChange={(e) => handlePersonalChange('email', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Phone</label>
                    <input
                      type="text"
                      value={resumeData.personal.phone || ""}
                      onChange={(e) => handlePersonalChange('phone', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">Location</label>
                    <input
                      type="text"
                      value={resumeData.personal.location || ""}
                      onChange={(e) => handlePersonalChange('location', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">GitHub URL</label>
                    <input
                      type="text"
                      value={resumeData.personal.github || ""}
                      onChange={(e) => handlePersonalChange('github', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">LinkedIn URL</label>
                    <input
                      type="text"
                      value={resumeData.personal.linkedin || ""}
                      onChange={(e) => handlePersonalChange('linkedin', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1">LeetCode URL</label>
                    <input
                      type="text"
                      value={resumeData.personal.leetcode || ""}
                      onChange={(e) => handlePersonalChange('leetcode', e.target.value)}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STUDIES & EDUCATION TAB */}
            {activeTab === "studies" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Degrees & Academic Records ({resumeData.studies.length})
                  </h4>
                  <button
                    onClick={handleAddStudy}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Degree</span>
                  </button>
                </div>

                {resumeData.studies.map((edu, idx) => (
                  <div key={edu.id || idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 relative group">
                    <button
                      onClick={() => handleDeleteStudy(edu.id)}
                      className="absolute top-3 right-3 text-slate-500 hover:text-rose-400 p-1 rounded transition-colors"
                      title="Delete study"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-8">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Degree / Course</label>
                        <input
                          type="text"
                          value={edu.degree || ""}
                          onChange={(e) => handleUpdateStudy(edu.id, 'degree', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Institution / University</label>
                        <input
                          type="text"
                          value={edu.institution || ""}
                          onChange={(e) => handleUpdateStudy(edu.id, 'institution', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Duration</label>
                        <input
                          type="text"
                          value={edu.duration || ""}
                          onChange={(e) => handleUpdateStudy(edu.id, 'duration', e.target.value)}
                          placeholder="2020 - 2024"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">GPA / Marks</label>
                        <input
                          type="text"
                          value={edu.gpa || ""}
                          onChange={(e) => handleUpdateStudy(edu.id, 'gpa', e.target.value)}
                          placeholder="3.9 / 4.0"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Location</label>
                        <input
                          type="text"
                          value={edu.location || ""}
                          onChange={(e) => handleUpdateStudy(edu.id, 'location', e.target.value)}
                          placeholder="City, State"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Honors / Distinctions</label>
                      <input
                        type="text"
                        value={edu.honors || ""}
                        onChange={(e) => handleUpdateStudy(edu.id, 'honors', e.target.value)}
                        placeholder="Dean's List, First Class..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Coursework (comma-separated)</label>
                      <input
                        type="text"
                        value={edu.coursework ? edu.coursework.join(", ") : ""}
                        onChange={(e) => handleUpdateStudy(edu.id, 'coursework', e.target.value.split(",").map(c => c.trim()).filter(Boolean))}
                        placeholder="Algorithms, Databases, Cloud..."
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Highlights (one per line)</label>
                      <textarea
                        rows={2}
                        value={edu.highlights ? edu.highlights.join("\n") : ""}
                        onChange={(e) => handleUpdateStudy(edu.id, 'highlights', e.target.value.split("\n").filter(Boolean))}
                        placeholder="Key academic project or leadership role"
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* TECHNICAL SKILLS TAB */}
            {activeTab === "skills" && (
              <div className="space-y-6">
                {resumeData.technicalSkills.categories.map((cat, catIdx) => (
                  <div key={catIdx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wide">
                        {cat.name} ({cat.skills.length})
                      </h4>
                      <button
                        onClick={() => handleAddSkillToCategory(catIdx)}
                        className="inline-flex items-center gap-1 text-[11px] text-cyan-400 hover:text-cyan-300 font-medium cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add Skill</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {cat.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="flex items-center gap-2 p-2 bg-slate-950 rounded-lg border border-slate-850">
                          <input
                            type="text"
                            value={skill.name}
                            onChange={(e) => handleUpdateSkill(catIdx, sIdx, 'name', e.target.value)}
                            placeholder="Skill name"
                            className="flex-1 bg-transparent border-0 text-xs text-slate-200 focus:outline-none font-medium"
                          />
                          
                          <div className="flex items-center gap-2 w-36">
                            <input
                              type="range"
                              min="40"
                              max="100"
                              value={skill.level}
                              onChange={(e) => handleUpdateSkill(catIdx, sIdx, 'level', e.target.value)}
                              className="w-20 accent-cyan-400"
                            />
                            <span className="text-[11px] font-mono text-slate-400 w-8">{skill.level}%</span>
                          </div>

                          <select
                            value={skill.tag || "Proficient"}
                            onChange={(e) => handleUpdateSkill(catIdx, sIdx, 'tag', e.target.value)}
                            className="bg-slate-900 border border-slate-800 text-[10px] rounded px-1.5 py-1 text-slate-300 focus:outline-none"
                          >
                            <option value="Expert">Expert</option>
                            <option value="Advanced">Advanced</option>
                            <option value="Proficient">Proficient</option>
                          </select>

                          <button
                            onClick={() => handleDeleteSkill(catIdx, sIdx)}
                            className="text-slate-500 hover:text-rose-400 p-1 rounded"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ACHIEVEMENTS TAB */}
            {activeTab === "achievements" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Milestones & Recognitions ({resumeData.achievements.length})
                  </h4>
                  <button
                    onClick={handleAddAchievement}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Achievement</span>
                  </button>
                </div>

                {resumeData.achievements.map((ach, idx) => (
                  <div key={ach.id || idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 relative">
                    <button
                      onClick={() => handleDeleteAchievement(ach.id)}
                      className="absolute top-3 right-3 text-slate-500 hover:text-rose-400 p-1 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="pr-8">
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Title / Award</label>
                      <input
                        type="text"
                        value={ach.title || ""}
                        onChange={(e) => handleUpdateAchievement(ach.id, 'title', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Issuer / Org</label>
                        <input
                          type="text"
                          value={ach.issuer || ""}
                          onChange={(e) => handleUpdateAchievement(ach.id, 'issuer', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Year</label>
                        <input
                          type="text"
                          value={ach.year || ""}
                          onChange={(e) => handleUpdateAchievement(ach.id, 'year', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Badge Text</label>
                        <input
                          type="text"
                          value={ach.badge || ""}
                          onChange={(e) => handleUpdateAchievement(ach.id, 'badge', e.target.value)}
                          placeholder="e.g. 1st Place"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Description</label>
                      <textarea
                        rows={2}
                        value={ach.description || ""}
                        onChange={(e) => handleUpdateAchievement(ach.id, 'description', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* PROJECTS TAB */}
            {activeTab === "projects" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Projects Showcase ({resumeData.projects.length})
                  </h4>
                  <button
                    onClick={handleAddProject}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Project</span>
                  </button>
                </div>

                {resumeData.projects.map((proj, idx) => (
                  <div key={proj.id || idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 relative">
                    <button
                      onClick={() => handleDeleteProject(proj.id)}
                      className="absolute top-3 right-3 text-slate-500 hover:text-rose-400 p-1 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-8">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Project Title</label>
                        <input
                          type="text"
                          value={proj.title || ""}
                          onChange={(e) => handleUpdateProject(proj.id, 'title', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Category</label>
                        <input
                          type="text"
                          value={proj.category || ""}
                          onChange={(e) => handleUpdateProject(proj.id, 'category', e.target.value)}
                          placeholder="e.g. AI / Full Stack"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Description</label>
                      <textarea
                        rows={2}
                        value={proj.description || ""}
                        onChange={(e) => handleUpdateProject(proj.id, 'description', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">GitHub Repo URL</label>
                        <input
                          type="text"
                          value={proj.github || ""}
                          onChange={(e) => handleUpdateProject(proj.id, 'github', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Live Demo URL</label>
                        <input
                          type="text"
                          value={proj.live || ""}
                          onChange={(e) => handleUpdateProject(proj.id, 'live', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Tech Tags (comma separated)</label>
                      <input
                        type="text"
                        value={proj.tags ? proj.tags.join(", ") : ""}
                        onChange={(e) => handleUpdateProject(proj.id, 'tags', e.target.value.split(",").map(t => t.trim()).filter(Boolean))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* EXPERIENCE TAB */}
            {activeTab === "experience" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Roles & Internships ({resumeData.experience.length})
                  </h4>
                  <button
                    onClick={handleAddExperience}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Experience</span>
                  </button>
                </div>

                {resumeData.experience.map((exp, idx) => (
                  <div key={exp.id || idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 relative">
                    <button
                      onClick={() => handleDeleteExperience(exp.id)}
                      className="absolute top-3 right-3 text-slate-500 hover:text-rose-400 p-1 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-8">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Job Role</label>
                        <input
                          type="text"
                          value={exp.role || ""}
                          onChange={(e) => handleUpdateExperience(exp.id, 'role', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Company</label>
                        <input
                          type="text"
                          value={exp.company || ""}
                          onChange={(e) => handleUpdateExperience(exp.id, 'company', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Duration</label>
                        <input
                          type="text"
                          value={exp.duration || ""}
                          onChange={(e) => handleUpdateExperience(exp.id, 'duration', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Location</label>
                        <input
                          type="text"
                          value={exp.location || ""}
                          onChange={(e) => handleUpdateExperience(exp.id, 'location', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Type</label>
                        <input
                          type="text"
                          value={exp.type || ""}
                          onChange={(e) => handleUpdateExperience(exp.id, 'type', e.target.value)}
                          placeholder="Internship / Full-Time"
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Impact Bullets (one per line)</label>
                      <textarea
                        rows={3}
                        value={exp.bullets ? exp.bullets.join("\n") : ""}
                        onChange={(e) => handleUpdateExperience(exp.id, 'bullets', e.target.value.split("\n").filter(Boolean))}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* CERTIFICATIONS TAB */}
            {activeTab === "certifications" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Certifications & Licenses ({resumeData.certifications.length})
                  </h4>
                  <button
                    onClick={handleAddCertification}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Certificate</span>
                  </button>
                </div>

                {resumeData.certifications.map((cert, idx) => (
                  <div key={cert.id || idx} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3 relative">
                    <button
                      onClick={() => handleDeleteCertification(cert.id)}
                      className="absolute top-3 right-3 text-slate-500 hover:text-rose-400 p-1 rounded transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="pr-8">
                      <label className="block text-[11px] font-medium text-slate-400 mb-1">Credential Name</label>
                      <input
                        type="text"
                        value={cert.name || ""}
                        onChange={(e) => handleUpdateCertification(cert.id, 'name', e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Issuer / Organization</label>
                        <input
                          type="text"
                          value={cert.issuer || ""}
                          onChange={(e) => handleUpdateCertification(cert.id, 'issuer', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Issue Date</label>
                        <input
                          type="text"
                          value={cert.date || ""}
                          onChange={(e) => handleUpdateCertification(cert.id, 'date', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Credential ID</label>
                        <input
                          type="text"
                          value={cert.credentialId || ""}
                          onChange={(e) => handleUpdateCertification(cert.id, 'credentialId', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-slate-400 mb-1">Verification URL</label>
                        <input
                          type="text"
                          value={cert.verifyUrl || ""}
                          onChange={(e) => handleUpdateCertification(cert.id, 'verifyUrl', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* BACKUP & SYNC TAB */}
            {activeTab === "backup" && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Export & Backup Resume
                  </h4>
                  <p className="text-xs text-slate-400">
                    Download your entire customized resume as a JSON file. You can load this backup anytime or share it across devices.
                  </p>
                  <button
                    onClick={onExportJson}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold shadow-md transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download JSON Backup</span>
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Import & Restore Resume
                  </h4>
                  <p className="text-xs text-slate-400">
                    Restore your resume data from a previously saved JSON file.
                  </p>
                  <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Select JSON File</span>
                    <input
                      type="file"
                      accept=".json"
                      className="hidden"
                      onChange={onImportJson}
                    />
                  </label>
                </div>

                <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-300">
                    Reset to Default Data
                  </h4>
                  <p className="text-xs text-rose-400/80">
                    Want to start over? This resets your profile, studies, skills, and projects back to the default showcase template.
                  </p>
                  <button
                    onClick={onResetData}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset All Data</span>
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-800/80 bg-slate-900/60 backdrop-blur-md flex items-center justify-between">
            <span className="text-xs text-slate-400">
              Changes auto-saved to browser
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              Done & Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
