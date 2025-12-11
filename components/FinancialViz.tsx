import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { SimulationDataPoint } from '../types';

const data: SimulationDataPoint[] = [
  { year: '2024', survivalRate: 100, fundValue: 2.5 },
  { year: '2025', survivalRate: 99.8, fundValue: 2.8 },
  { year: '2026', survivalRate: 99.5, fundValue: 3.2 },
  { year: '2027', survivalRate: 98.9, fundValue: 3.8 },
  { year: '2028', survivalRate: 98.4, fundValue: 4.5 },
  { year: '2029', survivalRate: 97.9, fundValue: 5.1 },
  { year: '2030', survivalRate: 97.2, fundValue: 5.9 },
  { year: '2031', survivalRate: 97.2, fundValue: 6.8 },
  { year: '2032', survivalRate: 97.2, fundValue: 7.5 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-700 p-3 rounded shadow-xl">
        <p className="text-slate-300 text-xs mb-1 font-mono">{label}</p>
        <p className="text-linkz-success text-sm font-bold">
          Survival: {payload[0].value}%
        </p>
        <p className="text-linkz-neon text-sm font-bold">
          Fund Value: ${payload[1].value}M
        </p>
      </div>
    );
  }
  return null;
};

const FinancialViz: React.FC = () => {
  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h3 className="text-white font-bold text-lg">Monte Carlo Simulation</h3>
          <p className="text-slate-400 text-xs">Protocol Solvency Projection (2024-2032)</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-linkz-success">97.2%</div>
          <div className="text-[10px] text-slate-500 uppercase tracking-widest">Survival Probability</div>
        </div>
      </div>
      
      <div className="flex-1 min-h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorSurvival" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorFund" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.3} vertical={false} />
            <XAxis 
              dataKey="year" 
              tick={{fill: '#64748b', fontSize: 10}} 
              axisLine={false} 
              tickLine={false} 
            />
            <YAxis 
              yAxisId="left" 
              orientation="left" 
              stroke="#10b981" 
              tick={{fill: '#10b981', fontSize: 10}}
              domain={[90, 100]}
              hide
            />
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              stroke="#06b6d4" 
              tick={{fill: '#06b6d4', fontSize: 10}}
              hide
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              yAxisId="left"
              type="monotone" 
              dataKey="survivalRate" 
              stroke="#10b981" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorSurvival)" 
            />
             <Area 
              yAxisId="right"
              type="monotone" 
              dataKey="fundValue" 
              stroke="#06b6d4" 
              strokeWidth={2}
              strokeDasharray="4 4"
              fillOpacity={1} 
              fill="url(#colorFund)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FinancialViz;
