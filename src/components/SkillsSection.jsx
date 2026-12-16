import React, { useState, useMemo } from 'react';
import { Cpu, Search, Sparkles, Plus, Code, Layers, Server, ShieldCheck } from 'lucide-react';

export default function SkillsSection({ technicalSkills, onOpenEditor }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    return technicalSkills?.categories || [];
  }, [technicalSkills]);

  // Flattened skills with category context for searching
  const allSkillsList = useMemo(() => {
    const list = [];
    categories.forEach(cat => {
      cat.skills.forEach(skill => {
        list.push({ ...skill, category: cat.name });
      });
    });
    return list;
  }, [categories]);

  // Filtered skills based on active tab and search query
  const filteredSkills = useMemo(() => {
    return allSkillsList.filter(item => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.tag?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [allSkillsList, activeCategory, searchQuery]);

  const getTierColor = (level) => {
    if (level >= 90) return {
      bar: "from-cyan-400 to-blue-500",
      text: "text-cyan-400",
      badge: "bg-cyan-500/10 text-cyan-300 border-cyan-500/30"
    };
    if (level >= 80) return {
      bar: "from-indigo-400 to-purple-500",
      text: "text-purple-400",
      badge: "bg-purple-500/10 text-purple-300 border-purple-500/30"
    };
    return {
      bar: "from-emerald-400 to-teal-500",
      text: "text-emerald-400",
      badge: "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
    };
  };

  const getCategoryIcon = (name) => {
    if (name.toLowerCase().includes("lang")) return <Code className="w-3.5 h-3.5" />;
    if (name.toLowerCase().includes("front")) return <Layers className="w-3.5 h-3.5" />;
    if (name.toLowerCase().includes("back")) return <Server className="w-3.5 h-3.5" />;
    return <ShieldCheck className="w-3.5 h-3.5" />;
  };

  return (
    <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-slate-800/80">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-2">
            <Cpu className="w-4 h-4" />
            <span>Tech Arsenal</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical Skills & Expertise
          </h2>
          <p className="text-slate-400 text-sm mt-1 max-w-xl">
            Proficiencies across programming languages, modern frameworks, cloud architectures, and developer tooling.
          </p>
        </div>

        <button
          onClick={() => onOpenEditor('skills')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-cyan-400 bg-cyan-950/40 border border-cyan-800/40 hover:bg-cyan-900/40 hover:border-cyan-700 transition-all self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add / Edit Skills</span>
        </button>
      </div>

      {/* Search and Category Filter Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-8 p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md">
        
        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveCategory("All")}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
              activeCategory === "All"
                ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/25"
                : "bg-slate-800/80 text-slate-300 hover:bg-slate-700/80"
            }`}
          >
            All ({allSkillsList.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                activeCategory === cat.name
                  ? "bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/25"
                  : "bg-slate-800/80 text-slate-300 hover:bg-slate-700/80"
              }`}
            >
              {getCategoryIcon(cat.name)}
              <span>{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Live Search Input */}
        <div className="relative min-w-[240px] max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search skill (e.g. React, Python)..."
            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/80 transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 text-xs"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* Skills Grid */}
      {filteredSkills.length === 0 ? (
        <div className="text-center py-12 rounded-2xl border border-dashed border-slate-800 bg-slate-900/30">
          <p className="text-slate-400 text-sm">No skills found matching "{searchQuery}"</p>
          <button
            onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}
            className="mt-2 text-cyan-400 text-xs hover:underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill, idx) => {
            const styling = getTierColor(skill.level || 85);
            return (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 hover:border-cyan-500/40 backdrop-blur-md transition-all group shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-sm text-slate-200 group-hover:text-cyan-300 transition-colors">
                    {skill.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${styling.badge}`}>
                      {skill.tag || "Proficient"}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {skill.level}%
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${styling.bar} transition-all duration-700 ease-out`}
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                {activeCategory === "All" && (
                  <div className="mt-2 text-[10px] text-slate-500 flex items-center gap-1">
                    <span>Domain:</span>
                    <span className="text-slate-400">{skill.category}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Summary Chips */}
      <div className="mt-8 p-4 rounded-xl bg-gradient-to-r from-cyan-950/20 via-slate-900/40 to-indigo-950/20 border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span>Continuous Learner: Actively exploring Generative AI Agents, Rust, and WebAssembly systems.</span>
        </div>
        <div className="font-mono text-slate-300">
          Showing <span className="text-cyan-400 font-bold">{filteredSkills.length}</span> of {allSkillsList.length} total skills
        </div>
      </div>

    </section>
  );
}
