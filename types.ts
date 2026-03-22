
export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface JourneyItem {
  id: string;
  title: string;
  org: string;
  desc: string;
  tag: string;
  color: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  link: string;
  category: string;
}

export interface InvestmentPillar {
  id: string;
  title: string;
  description: string;
}

export interface ChartPoint {
  name: string;
  value: number;
}

export interface InvestmentStats {
  growth: string;
  targetLabel: string;
  allocation: string;
  pillars: InvestmentPillar[];
  chartData: ChartPoint[];
}

export interface PortfolioData {
  journey: JourneyItem[];
  projects: Project[];
  investment: InvestmentStats;
  aiInstruction: string;
}
