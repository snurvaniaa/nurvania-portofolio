
import React from 'react';
import { Project } from '../types';

interface Props {
  projects: Project[];
}

const ProjectsSection: React.FC<Props> = ({ projects }) => {
  return (
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Works</h2>
        <p className="text-slate-400">Selected work combining technical expertise and strategic vision.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <div key={project.id} className="glass group rounded-[32px] overflow-hidden border border-white/5 hover:border-emerald-500/30 transition-all duration-500 flex flex-col">
            <div className="p-8 flex-1">
              <div className="flex justify-between items-start mb-6">
                <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] uppercase font-bold tracking-widest text-emerald-400">
                  {project.category}
                </div>
                <a href={project.link} className="text-slate-500 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
              <h3 className="text-2xl font-bold mb-4 group-hover:text-emerald-400 transition-colors">{project.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech, i) => (
                  <span key={i} className="px-2.5 py-1 bg-slate-800/50 rounded-md text-[10px] text-slate-300 font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsSection;
