import React, { useState, useEffect } from 'react';
import { initialResumeData } from './data/initialData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StudiesSection from './components/StudiesSection';
import SkillsSection from './components/SkillsSection';
import AchievementsSection from './components/AchievementsSection';
import ProjectsSection from './components/ProjectsSection';
import ExperienceSection from './components/ExperienceSection';
import CertificationsSection from './components/CertificationsSection';
import PersonalDetailsSection from './components/PersonalDetailsSection';
import ContactSection from './components/ContactSection';
import LiveEditorDrawer from './components/LiveEditorDrawer';
import AtsPrintView from './components/AtsPrintView';
import { Sparkles, Edit3, ArrowUp, Printer } from 'lucide-react';

const STORAGE_KEY = "karan_manjhi_live_resume_v3";

export default function App() {
  const [resumeData, setResumeData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to parse saved resume data from localStorage", e);
    }
    return initialResumeData;
  });

  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState("personal");
  const [atsMode, setAtsMode] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
    } catch (e) {
      console.error("Failed to save to localStorage", e);
    }
  }, [resumeData]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleOpenEditor = (tab = "personal") => {
    setEditorTab(tab);
    setIsEditorOpen(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleResetData = () => {
    if (window.confirm("Are you sure you want to reset your resume data to default? Any custom changes will be overwritten.")) {
      setResumeData(initialResumeData);
      showToast("Resume data reset to default successfully!");
    }
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(resumeData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    const fileName = `${(resumeData.personal.fullName || "resume").toLowerCase().replace(/\s+/g, '-')}-resume-backup.json`;
    downloadAnchor.setAttribute("download", fileName);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    showToast("Resume data exported as JSON!");
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.personal && parsed.studies && parsed.technicalSkills) {
          setResumeData(parsed);
          showToast("Resume imported successfully!");
        } else {
          alert("Invalid resume JSON format. Must contain personal, studies, and technicalSkills objects.");
        }
      } catch (err) {
        alert("Failed to parse JSON file. Please ensure it is valid JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen ${atsMode ? 'bg-slate-100 text-slate-900 py-6 sm:py-10' : 'bg-[#0b0f19] text-slate-100'}`}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-cyan-500/50 text-cyan-300 text-xs px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 no-print">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Navbar */}
      <Navbar
        resumeData={resumeData}
        onOpenEditor={() => handleOpenEditor("personal")}
        onPrint={handlePrint}
        atsMode={atsMode}
        setAtsMode={setAtsMode}
        onResetData={handleResetData}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
      />

      {/* ATS Paper Mode View (Visible on toggle OR when printing) */}
      <div className={`${atsMode ? 'block' : 'hidden print:block'}`}>
        <AtsPrintView resumeData={resumeData} />
      </div>

      {/* Modern Interactive Tech Glow Showcase (Hidden in ATS mode or during print) */}
      <div className={`${atsMode ? 'hidden' : 'block print:hidden'}`}>
        <main>
          <Hero
            resumeData={resumeData}
            onOpenEditor={() => handleOpenEditor("personal")}
            onPrint={handlePrint}
          />

          <StudiesSection
            studies={resumeData.studies}
            onOpenEditor={() => handleOpenEditor("studies")}
          />

          <SkillsSection
            technicalSkills={resumeData.technicalSkills}
            onOpenEditor={() => handleOpenEditor("skills")}
          />

          <AchievementsSection
            achievements={resumeData.achievements}
            onOpenEditor={() => handleOpenEditor("achievements")}
          />

          <ProjectsSection
            projects={resumeData.projects}
            onOpenEditor={() => handleOpenEditor("projects")}
          />

          <ExperienceSection
            experience={resumeData.experience}
            onOpenEditor={() => handleOpenEditor("experience")}
          />

          <CertificationsSection
            certifications={resumeData.certifications}
            onOpenEditor={() => handleOpenEditor("certifications")}
          />

          <PersonalDetailsSection
            personal={resumeData.personal}
          />

          <ContactSection
            personal={resumeData.personal}
            onPrint={handlePrint}
          />
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-800/80 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 no-print">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-400">{resumeData.personal.fullName}</span>
            <span>• Live Interactive Resume Software</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => handleOpenEditor("personal")}
              className="hover:text-cyan-400 transition-colors"
            >
              Open Editor
            </button>
            <button
              onClick={handlePrint}
              className="hover:text-cyan-400 transition-colors"
            >
              Print / PDF
            </button>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
              title="Scroll to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </footer>
      </div>

      {/* Floating Action Button for Live Editor on Mobile/Desktop */}
      <div className="fixed bottom-6 left-6 z-40 no-print">
        <button
          onClick={() => handleOpenEditor("personal")}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white font-semibold text-xs shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/50 hover:scale-105 transition-all cursor-pointer border border-cyan-300/30"
          title="Open Live Resume Customizer"
        >
          <Edit3 className="w-4 h-4" />
          <span className="font-bold">Edit Details</span>
        </button>
      </div>

      {/* Live Editor Slide-Over Modal */}
      <LiveEditorDrawer
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        resumeData={resumeData}
        setResumeData={setResumeData}
        initialTab={editorTab}
        onResetData={handleResetData}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
      />

    </div>
  );
}
