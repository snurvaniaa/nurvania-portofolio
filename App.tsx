
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import ProjectsSection from './components/ProjectsSection';
import InvestorDashboard from './components/InvestorDashboard';
import AIAssistant from './components/AIAssistant';
import Footer from './components/Footer';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import { PortfolioData } from './types';
import { DEFAULT_SYSTEM_INSTRUCTION } from './services/geminiService';
import { loadPortfolioData } from './services/supabase';

const initialData: PortfolioData = {
  journey: [
    {
      id: 'j1',
      title: "Environmental Engineering Student",
      org: "Institut Teknologi Bandung (ITB)",
      desc: "Analyzing water quality, waste management, and sustainable energy solutions. Learning to build a greener world through engineering.",
      tag: "Academic",
      color: "bg-blue-500",
    },
    {
      id: 'j2',
      title: "Stock Market Investor",
      org: "Independent",
      desc: "Managing a diversified portfolio with focus on value investing and technical swing trading. Turning data into financial freedom.",
      tag: "Finance",
      color: "bg-emerald-500",
    },
    {
      id: 'j3',
      title: "Boarding School Alumnus",
      org: "SMAIT As-Syifa Boarding School",
      desc: "Developed strong self-discipline, leadership, and moral foundation. A journey of memorizing values and building character.",
      tag: "Foundation",
      color: "bg-amber-500",
    }
  ],
  projects: [
    {
      id: 'p1',
      title: 'Water Filtration System Analysis',
      description: 'A study on cost-effective bio-filtration methods for rural areas using local materials.',
      techStack: ['AutoCAD', 'Lab Testing', 'Environmental Impact Assessment'],
      link: '#',
      category: 'Environmental'
    },
    {
      id: 'p2',
      title: 'Portfolio Tracking Dashboard',
      description: 'Custom spreadsheet and script-based tool to track dividend yield and CAGR across multiple brokers.',
      techStack: ['Excel', 'Google Apps Script', 'Financial Modeling'],
      link: '#',
      category: 'Finance'
    }
  ],
  investment: {
    growth: "+18.4%",
    targetLabel: "Annual Growth Target",
    allocation: "Portfolio allocation: 60% Equity, 30% Fixed Income, 10% Cash",
    pillars: [
      {
        id: 'inv1',
        title: 'Fundamental Analysis',
        description: 'Evaluating companies with a focus on ESG (Environmental, Social, and Governance) scores.'
      },
      {
        id: 'inv2',
        title: 'Trend Following',
        description: 'Utilizing quantitative methods to identify momentum and market sentiment.'
      }
    ],
    chartData: [
      { name: 'Jan', value: 4000 },
      { name: 'Feb', value: 3000 },
      { name: 'Mar', value: 5000 },
      { name: 'Apr', value: 4780 },
      { name: 'May', value: 5890 },
      { name: 'Jun', value: 6390 },
      { name: 'Jul', value: 7490 },
    ]
  },
  aiInstruction: DEFAULT_SYSTEM_INSTRUCTION
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [showLogin, setShowLogin] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(initialData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const data = await loadPortfolioData();
      if (data) {
        setPortfolioData(data as PortfolioData);
      }
      setIsLoading(false);
    };
    fetchData();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'investing', 'ai'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= -100 && rect.top <= 300;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-emerald-400 font-bold animate-pulse">Loading Portfolio...</div>
      </div>
    );
  }

  if (isAdmin) {
    return (
      <AdminDashboard 
        data={portfolioData} 
        onUpdate={setPortfolioData} 
        onClose={() => setIsAdmin(false)} 
      />
    );
  }

  return (
    <div className="min-h-screen">
      {showLogin && (
        <Login 
          onLogin={() => {
            setIsAdmin(true);
            setShowLogin(false);
          }}
          onCancel={() => setShowLogin(false)}
        />
      )}
      
      <Navbar 
        activeSection={activeSection} 
        isAdmin={isAdmin} 
        onAdminClick={() => setShowLogin(true)} 
      />
      
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="about" className="py-20 px-6">
          <About data={portfolioData.journey} />
        </section>
        <section id="projects" className="py-20 px-6 bg-slate-900/30">
          <ProjectsSection projects={portfolioData.projects} />
        </section>
        <section id="investing" className="py-20 px-6">
          <InvestorDashboard stats={portfolioData.investment} />
        </section>
        <section id="ai" className="py-20 px-6">
          <AIAssistant customInstruction={portfolioData.aiInstruction} />
        </section>
      </main>
      
      <Footer onAdminLogin={() => setShowLogin(true)} />
    </div>
  );
};

export default App;
