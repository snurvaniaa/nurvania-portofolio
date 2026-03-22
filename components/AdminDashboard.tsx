
import React, { useState } from 'react';
import { PortfolioData, Project, JourneyItem, InvestmentPillar } from '../types';
import { savePortfolioData } from '../services/supabase';

interface Props {
  data: PortfolioData;
  onUpdate: (newData: PortfolioData) => void;
  onClose: () => void;
}

const AdminDashboard: React.FC<Props> = ({ data, onUpdate, onClose }) => {
  const [localData, setLocalData] = useState<PortfolioData>(data);
  const [activeTab, setActiveTab] = useState<'roles' | 'works' | 'expertise' | 'ai'>('roles');

  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    setIsSaving(true);
    const success = await savePortfolioData(localData);
    setIsSaving(false);
    if (success) {
      onUpdate(localData);
      alert('Changes saved to Supabase successfully!');
    } else {
      alert('Failed to save changes. Check console for details.');
    }
  };

  // --- Roles CRUD ---
  const addJourney = () => {
    const newItem: JourneyItem = {
      id: Date.now().toString(),
      title: 'New Role',
      org: 'Organization/Institution',
      desc: 'Describe your role and impact...',
      tag: 'Academic',
      color: 'bg-blue-500'
    };
    setLocalData({ ...localData, journey: [...localData.journey, newItem] });
  };

  const deleteJourney = (id: string) => {
    setLocalData({ ...localData, journey: localData.journey.filter(j => j.id !== id) });
  };

  const updateJourney = (id: string, field: keyof JourneyItem, value: string) => {
    setLocalData({
      ...localData,
      journey: localData.journey.map(j => j.id === id ? { ...j, [field]: value } : j)
    });
  };

  // --- Works CRUD ---
  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      title: 'New Work/Project',
      description: 'Enter work description...',
      techStack: [],
      link: '#',
      category: 'Tech'
    };
    setLocalData({ ...localData, projects: [...localData.projects, newProject] });
  };

  const deleteProject = (id: string) => {
    setLocalData({ 
      ...localData, 
      projects: localData.projects.filter(p => p.id !== id) 
    });
  };

  const updateProject = (id: string, field: keyof Project, value: any) => {
    setLocalData({
      ...localData,
      projects: localData.projects.map(p => p.id === id ? { ...p, [field]: value } : p)
    });
  };

  // --- Investment Pillars CRUD ---
  const addPillar = () => {
    const newPillar: InvestmentPillar = {
      id: Date.now().toString(),
      title: 'New Pillar',
      description: 'Description of the strategy...'
    };
    setLocalData({
      ...localData,
      investment: {
        ...localData.investment,
        pillars: [...localData.investment.pillars, newPillar]
      }
    });
  };

  const deletePillar = (id: string) => {
    setLocalData({
      ...localData,
      investment: {
        ...localData.investment,
        pillars: localData.investment.pillars.filter(p => p.id !== id)
      }
    });
  };

  const updatePillar = (id: string, field: keyof InvestmentPillar, value: string) => {
    setLocalData({
      ...localData,
      investment: {
        ...localData.investment,
        pillars: localData.investment.pillars.map(p => p.id === id ? { ...p, [field]: value } : p)
      }
    });
  };

  // --- Chart Data CRUD ---
  const addChartPoint = () => {
    const newPoint = { name: 'New Month', value: 0 };
    setLocalData({
      ...localData,
      investment: {
        ...localData.investment,
        chartData: [...localData.investment.chartData, newPoint]
      }
    });
  };

  const deleteChartPoint = (index: number) => {
    const newData = [...localData.investment.chartData];
    newData.splice(index, 1);
    setLocalData({
      ...localData,
      investment: {
        ...localData.investment,
        chartData: newData
      }
    });
  };

  const updateChartPoint = (index: number, field: 'name' | 'value', value: any) => {
    const newData = [...localData.investment.chartData];
    newData[index] = { ...newData[index], [field]: field === 'value' ? Number(value) : value };
    setLocalData({
      ...localData,
      investment: {
        ...localData.investment,
        chartData: newData
      }
    });
  };

  return (
    <div className="fixed inset-0 z-[110] bg-slate-950 flex flex-col md:flex-row h-screen">
      {/* Sidebar */}
      <div className="w-full md:w-64 border-r border-white/5 p-6 flex flex-col glass overflow-y-auto">
        <div className="text-xl font-bold gradient-text mb-10 tracking-tighter">Admin Control</div>
        
        <div className="flex-1 space-y-2">
          <button 
            onClick={() => setActiveTab('roles')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'roles' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-400 hover:bg-white/5'}`}
          >
            Manage Roles
          </button>
          <button 
            onClick={() => setActiveTab('works')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'works' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-400 hover:bg-white/5'}`}
          >
            Manage Works
          </button>
          <button 
            onClick={() => setActiveTab('expertise')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'expertise' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-400 hover:bg-white/5'}`}
          >
            Manage Expertise
          </button>
          <button 
            onClick={() => setActiveTab('ai')}
            className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === 'ai' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'text-slate-400 hover:bg-white/5'}`}
          >
            AI Brain (Gemini)
          </button>
        </div>

        <div className="pt-6 border-t border-white/5 space-y-3 mt-auto">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className={`w-full bg-emerald-500 text-slate-950 font-bold py-3 rounded-xl text-sm hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 ${isSaving ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isSaving ? 'Saving...' : 'Save All Changes'}
          </button>
          <button 
            onClick={onClose}
            className="w-full glass border border-white/10 py-3 rounded-xl text-sm hover:bg-white/5 transition-all"
          >
            Exit Dashboard
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 md:p-12">
        {activeTab === 'roles' && (
          <div className="space-y-8 max-w-4xl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">Roles & Journey</h2>
              <button 
                onClick={addJourney}
                className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-500/20 transition-all"
              >
                + Add Role
              </button>
            </div>
            
            <div className="grid gap-6">
              {localData.journey.map((item) => (
                <div key={item.id} className="glass p-8 rounded-3xl border border-white/5 space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1 grid md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Title</label>
                        <input 
                          value={item.title} 
                          onChange={(e) => updateJourney(item.id, 'title', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Org</label>
                        <input 
                          value={item.org} 
                          onChange={(e) => updateJourney(item.id, 'org', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Tag & Color</label>
                        <div className="flex gap-2">
                          <input 
                            value={item.tag} 
                            onChange={(e) => updateJourney(item.id, 'tag', e.target.value)}
                            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50"
                          />
                          <select 
                            value={item.color} 
                            onChange={(e) => updateJourney(item.id, 'color', e.target.value)}
                            className="w-24 bg-slate-900 border border-white/10 rounded-xl px-2 py-3 mt-1 text-xs focus:outline-none focus:border-emerald-500/50"
                          >
                            <option value="bg-blue-500">Blue</option>
                            <option value="bg-emerald-500">Emerald</option>
                            <option value="bg-amber-500">Amber</option>
                            <option value="bg-red-500">Red</option>
                            <option value="bg-purple-500">Purple</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteJourney(item.id)}
                      className="ml-4 p-2 text-slate-500 hover:text-red-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Description</label>
                    <textarea 
                      value={item.desc} 
                      onChange={(e) => updateJourney(item.id, 'desc', e.target.value)}
                      rows={2}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50 resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'works' && (
          <div className="space-y-8 max-w-4xl">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold">Manage Works</h2>
              <button 
                onClick={addProject}
                className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-500/20 transition-all"
              >
                + Add Work
              </button>
            </div>
            
            <div className="grid gap-6">
              {localData.projects.map((project) => (
                <div key={project.id} className="glass p-8 rounded-3xl border border-white/5 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1 grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Project Title</label>
                        <input 
                          value={project.title} 
                          onChange={(e) => updateProject(project.id, 'title', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Category</label>
                        <select 
                          value={project.category} 
                          onChange={(e) => updateProject(project.id, 'category', e.target.value)}
                          className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50"
                        >
                          <option>Environmental</option>
                          <option>Finance</option>
                          <option>Tech</option>
                        </select>
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteProject(project.id)}
                      className="ml-4 p-2 text-slate-500 hover:text-red-400 transition-colors"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                  
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Description</label>
                    <textarea 
                      value={project.description} 
                      onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                      rows={2}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50 resize-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Tech Stack (comma separated)</label>
                    <input 
                      value={project.techStack.join(', ')} 
                      onChange={(e) => updateProject(project.id, 'techStack', e.target.value.split(',').map(s => s.trim()))}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50"
                      placeholder="e.g. React, Tailwind, Python"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'expertise' && (
          <div className="space-y-8 max-w-4xl">
            <h2 className="text-3xl font-bold mb-8">Expertise & Strategy Settings</h2>
            
            <div className="glass p-8 rounded-3xl space-y-6 border border-white/5">
              <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-400">Core Expertise Stats</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Growth Percentage</label>
                  <input 
                    value={localData.investment.growth} 
                    onChange={(e) => setLocalData({ ...localData, investment: { ...localData.investment, growth: e.target.value } })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Target Label</label>
                  <input 
                    value={localData.investment.targetLabel} 
                    onChange={(e) => setLocalData({ ...localData, investment: { ...localData.investment, targetLabel: e.target.value } })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50"
                  />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase">Portfolio Allocation Text</label>
                <input 
                  value={localData.investment.allocation} 
                  onChange={(e) => setLocalData({ ...localData, investment: { ...localData.investment, allocation: e.target.value } })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold uppercase tracking-widest text-blue-400">Expertise Pillars</h3>
                <button 
                  onClick={addPillar}
                  className="bg-blue-500/10 border border-blue-500/30 text-blue-400 px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-500/20 transition-all"
                >
                  + Add Pillar
                </button>
              </div>

              <div className="grid gap-6">
                {localData.investment.pillars.map((pillar) => (
                  <div key={pillar.id} className="glass p-8 rounded-3xl border border-white/5 space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">Pillar Title</label>
                        <input 
                          value={pillar.title} 
                          onChange={(e) => updatePillar(pillar.id, 'title', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                      <button 
                        onClick={() => deletePillar(pillar.id)}
                        className="ml-4 p-2 text-slate-500 hover:text-red-400 transition-colors"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-500 uppercase">Strategy Description</label>
                      <textarea 
                        value={pillar.description} 
                        onChange={(e) => updatePillar(pillar.id, 'description', e.target.value)}
                        rows={2}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 mt-1 text-sm focus:outline-none focus:border-emerald-500/50 resize-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-sm font-bold uppercase tracking-widest text-emerald-400">Growth Chart Data</h3>
                <button 
                  onClick={addChartPoint}
                  className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-500/20 transition-all"
                >
                  + Add Data Point
                </button>
              </div>

              <div className="grid gap-4">
                {localData.investment.chartData.map((point, idx) => (
                  <div key={idx} className="glass p-4 rounded-2xl border border-white/5 flex items-center gap-4">
                    <div className="flex-1 grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[8px] font-bold text-slate-500 uppercase">Label (Month)</label>
                        <input 
                          value={point.name} 
                          onChange={(e) => updateChartPoint(idx, 'name', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 mt-1 text-xs focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                      <div>
                        <label className="text-[8px] font-bold text-slate-500 uppercase">Value</label>
                        <input 
                          type="number"
                          value={point.value} 
                          onChange={(e) => updateChartPoint(idx, 'value', e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 mt-1 text-xs focus:outline-none focus:border-emerald-500/50"
                        />
                      </div>
                    </div>
                    <button 
                      onClick={() => deleteChartPoint(idx)}
                      className="p-2 text-slate-500 hover:text-red-400 transition-colors"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'ai' && (
          <div className="space-y-8 max-w-4xl">
            <h2 className="text-3xl font-bold mb-8">Gemini AI Configuration</h2>
            <div className="glass p-8 rounded-3xl space-y-4 border border-white/5">
              <p className="text-sm text-slate-400 mb-4">
                This prompt defines how the AI assistant behaves. Adjusting this will change how it represents sushitea to visitors.
              </p>
              <textarea 
                value={localData.aiInstruction} 
                onChange={(e) => setLocalData({ ...localData, aiInstruction: e.target.value })}
                rows={12}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-5 text-sm focus:outline-none focus:border-emerald-500/50 font-mono leading-relaxed"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
