
import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { InvestmentStats } from '../types';

interface Props {
  stats: InvestmentStats;
}

const InvestorDashboard: React.FC<Props> = ({ stats }) => {
  return (
    <div className="container mx-auto max-w-6xl">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Expertise & Mindset</h2>
          <p className="text-slate-400 mb-8 leading-relaxed">
            Approaching the stock market with the same analytical rigor used in Environmental Engineering. 
            Focusing on sustainability, risk management, and long-term compounding.
          </p>
          
          <div className="space-y-6">
            {stats.pillars.map((pillar, index) => (
              <div key={pillar.id} className="flex items-start space-x-4 group">
                <div className={`w-10 h-10 rounded-full glass border flex items-center justify-center flex-shrink-0 transition-all ${index % 2 === 0 ? 'border-emerald-500/30 group-hover:border-emerald-500' : 'border-blue-500/30 group-hover:border-blue-500'}`}>
                  <span className={`text-sm font-bold ${index % 2 === 0 ? 'text-emerald-400' : 'text-blue-400'}`}>{index + 1}</span>
                </div>
                <div>
                  <h4 className="font-bold mb-1 group-hover:text-white transition-colors">{pillar.title}</h4>
                  <p className="text-sm text-slate-500">{pillar.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-8 rounded-[40px] shadow-2xl relative overflow-hidden h-[400px]">
          <div className="absolute top-0 right-0 p-6">
            <div className="text-right">
              <div className="text-emerald-400 text-2xl font-bold">{stats.growth}</div>
              <div className="text-slate-500 text-xs">{stats.targetLabel}</div>
            </div>
          </div>
          
          <h4 className="text-lg font-bold mb-8">Portfolio Growth <span className="text-slate-500 font-normal">(Sample)</span></h4>
          
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '12px', fontSize: '12px' }}
                  itemStyle={{ color: '#10b981' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#10b981" 
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                  strokeWidth={3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-4 flex justify-between items-center text-xs text-slate-500">
            <span>{stats.allocation}</span>
            <div className="flex space-x-1">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <div className="w-2 h-2 rounded-full bg-blue-500"></div>
              <div className="w-2 h-2 rounded-full bg-slate-700"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestorDashboard;
