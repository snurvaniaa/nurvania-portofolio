
import React from 'react';
import { JourneyItem } from '../types';

interface Props {
  data: JourneyItem[];
}

const About: React.FC<Props> = ({ data }) => {
  const getIcon = (tag: string) => {
    switch (tag.toLowerCase()) {
      case 'academic':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        );
      case 'finance':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        );
    }
  };

  return (
    <div className="container mx-auto max-w-6xl">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">Roles & Journey</h2>
        <p className="text-slate-400">Balancing technical precision with financial wisdom and spiritual discipline.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {data.map((exp, idx) => (
          <div key={idx} className="glass p-8 rounded-3xl group hover:border-emerald-500/50 transition-all hover:-translate-y-2">
            <div className={`w-14 h-14 rounded-2xl ${exp.color} flex items-center justify-center mb-6 shadow-lg shadow-black/20`}>
              {getIcon(exp.tag)}
            </div>
            <div className="inline-block px-3 py-1 bg-white/5 rounded-lg text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-4">
              {exp.tag}
            </div>
            <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">{exp.title}</h3>
            <p className="text-sm text-slate-300 font-medium mb-4">{exp.org}</p>
            <p className="text-slate-400 leading-relaxed text-sm">
              {exp.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;
