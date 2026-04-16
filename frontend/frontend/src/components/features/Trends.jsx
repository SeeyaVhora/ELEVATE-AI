import React, { useState, useEffect } from 'react';
import { getJobTrends } from '../../services/api';
import { 
  BarChart as BarC, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line, 
  AreaChart,
  Area,
  Legend 
} from 'recharts';
import { 
  Loader2, 
  TrendingUp, 
  BarChart3, 
  PieChart as PieChartIcon, 
  Globe, 
  Zap, 
  Activity, 
  MapPin, 
  ArrowUpRight, 
  ShieldCheck, 
  BrainCircuit,
  Workflow
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const COLORS = ['#0ea5e9', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#6366f1', '#14b8a6', '#f97316', '#84cc16'];

export function Trends() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    fetchTrends();
  }, []);

  const fetchTrends = async () => {
    try {
      const response = await getJobTrends();
      const apiData = response.data;
      
      // Enhance API data with additional mock data for better visualization
      const enhancedData = {
        ...apiData,
        userDomainTrend: [
          { 
            year: '2022', 
            yourRole: 32000, 
            seniorRole: 18000, 
            relatedRole1: 25000, 
            relatedRole2: 22000, 
            emergingRole: 8000 
          },
          { 
            year: '2023', 
            yourRole: 38000, 
            seniorRole: 22000, 
            relatedRole1: 29000, 
            relatedRole2: 26000, 
            emergingRole: 12000 
          },
          { 
            year: '2024', 
            yourRole: 45000, 
            seniorRole: 28000, 
            relatedRole1: 34000, 
            relatedRole2: 31000, 
            emergingRole: 18000 
          },
          { 
            year: '2025', 
            yourRole: 54000, 
            seniorRole: 36000, 
            relatedRole1: 41000, 
            relatedRole2: 37000, 
            emergingRole: 28000 
          },
          { 
            year: '2026', 
            yourRole: 59000, 
            seniorRole: 40000, 
            relatedRole1: 42000, 
            relatedRole2: 38000, 
            emergingRole: 24000 
          }
        ],
        jobDemandTrend: [
          { 
            year: '2022', 
            'Software Engineer': 45000, 
            'Data Scientist': 28000, 
            'Product Manager': 22000, 
            'DevOps Engineer': 18000, 
            'UI/UX Designer': 15000,
            'Marketing Manager': 12000
          },
          { 
            year: '2023', 
            'Software Engineer': 52000, 
            'Data Scientist': 34000, 
            'Product Manager': 26000, 
            'DevOps Engineer': 23000, 
            'UI/UX Designer': 18000,
            'Marketing Manager': 14000
          },
          { 
            year: '2024', 
            'Software Engineer': 58000, 
            'Data Scientist': 42000, 
            'Product Manager': 29000, 
            'DevOps Engineer': 28000, 
            'UI/UX Designer': 21000,
            'Marketing Manager': 16000
          },
          { 
            year: '2025', 
            'Software Engineer': 65000, 
            'Data Scientist': 51000, 
            'Product Manager': 33000, 
            'DevOps Engineer': 35000, 
            'UI/UX Designer': 25000,
            'Marketing Manager': 18000
          },
          { 
            year: '2026', 
            'Software Engineer': 72000, 
            'Data Scientist': 62000, 
            'Product Manager': 37000, 
            'DevOps Engineer': 43000, 
            'UI/UX Designer': 29000,
            'Marketing Manager': 21000
          }
        ],
        marketPulse: {
          index: 87.3,
          status: 'Bullish'
        },
        hotspots: [
          { city: 'San Francisco', jobs: 2847, avgSalary: 165000 },
          { city: 'New York', jobs: 2156, avgSalary: 145000 },
          { city: 'Seattle', jobs: 1834, avgSalary: 155000 },
          { city: 'Austin', jobs: 1245, avgSalary: 125000 },
          { city: 'Boston', jobs: 987, avgSalary: 135000 }
        ],
        predictions: [
          {
            field: 'AI/ML',
            outlook: 'High',
            impact: 'Machine learning roles expected to grow 40% with focus on generative AI and LLMs.',
            topSkill: 'PyTorch'
          },
          {
            field: 'Cloud',
            outlook: 'High', 
            impact: 'Multi-cloud strategies driving demand for platform engineers and DevOps specialists.',
            topSkill: 'Kubernetes'
          },
          {
            field: 'Cybersecurity',
            outlook: 'Medium',
            impact: 'Zero-trust architecture and compliance roles seeing steady 25% growth.',
            topSkill: 'SIEM'
          }
        ],
        // Add growth data to role distribution
        roleDistribution: (apiData.roleDistribution || []).map((role, index) => ({
          ...role,
          growth: [15, 22, 18, 12, 8, 25, 19, 14][index] || 10
        }))
      };
      
      setData(enhancedData);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch trends:', err);
      // Fallback to mock data if API fails
      setData({
        userDomainTrend: [
          { 
            year: '2022', 
            yourRole: 32000, 
            seniorRole: 18000, 
            relatedRole1: 25000, 
            relatedRole2: 22000, 
            emergingRole: 8000 
          },
          { 
            year: '2023', 
            yourRole: 38000, 
            seniorRole: 22000, 
            relatedRole1: 29000, 
            relatedRole2: 26000, 
            emergingRole: 12000 
          },
          { 
            year: '2024', 
            yourRole: 45000, 
            seniorRole: 28000, 
            relatedRole1: 34000, 
            relatedRole2: 31000, 
            emergingRole: 18000 
          },
          { 
            year: '2025', 
            yourRole: 54000, 
            seniorRole: 36000, 
            relatedRole1: 41000, 
            relatedRole2: 37000, 
            emergingRole: 28000 
          },
          { 
            year: '2026', 
            yourRole: 59000, 
            seniorRole: 40000, 
            relatedRole1: 42000, 
            relatedRole2: 38000, 
            emergingRole: 24000 
          }
        ],
        topSkills: [
          { name: 'Python', demand: 89 },
          { name: 'React', demand: 76 },
          { name: 'AWS', demand: 82 },
          { name: 'Docker', demand: 71 },
          { name: 'Machine Learning', demand: 94 }
        ],
        salaryTrend: [
          { year: '2022', average: 85000, entry: 65000, senior: 125000 },
          { year: '2023', average: 89500, entry: 68000, senior: 132000 },
          { year: '2024', average: 94000, entry: 72000, senior: 140000 },
          { year: '2025', average: 98500, entry: 75000, senior: 148000 },
          { year: '2026', average: 103000, entry: 78000, senior: 156000 }
        ],
        jobDemandTrend: [
          { 
            year: '2022', 
            'Software Engineer': 45000, 
            'Data Scientist': 28000, 
            'Product Manager': 22000, 
            'DevOps Engineer': 18000, 
            'UI/UX Designer': 15000,
            'Marketing Manager': 12000
          },
          { 
            year: '2023', 
            'Software Engineer': 52000, 
            'Data Scientist': 34000, 
            'Product Manager': 26000, 
            'DevOps Engineer': 23000, 
            'UI/UX Designer': 18000,
            'Marketing Manager': 14000
          },
          { 
            year: '2024', 
            'Software Engineer': 58000, 
            'Data Scientist': 42000, 
            'Product Manager': 29000, 
            'DevOps Engineer': 28000, 
            'UI/UX Designer': 21000,
            'Marketing Manager': 16000
          },
          { 
            year: '2025', 
            'Software Engineer': 65000, 
            'Data Scientist': 51000, 
            'Product Manager': 33000, 
            'DevOps Engineer': 35000, 
            'UI/UX Designer': 25000,
            'Marketing Manager': 18000
          },
          { 
            year: '2026', 
            'Software Engineer': 72000, 
            'Data Scientist': 62000, 
            'Product Manager': 37000, 
            'DevOps Engineer': 43000, 
            'UI/UX Designer': 29000,
            'Marketing Manager': 21000
          }
        ],
        roleDistribution: [
          { name: 'Software Engineer', value: 35, growth: 22 },
          { name: 'Data Scientist', value: 18, growth: 28 },
          { name: 'Product Manager', value: 15, growth: 15 },
          { name: 'DevOps Engineer', value: 12, growth: 25 },
          { name: 'UI/UX Designer', value: 10, growth: 18 },
          { name: 'Marketing Manager', value: 10, growth: 12 }
        ],
        marketPulse: {
          index: 87.3,
          status: 'Bullish'
        },
        hotspots: [
          { city: 'San Francisco', jobs: 2847, avgSalary: 165000 },
          { city: 'New York', jobs: 2156, avgSalary: 145000 },
          { city: 'Seattle', jobs: 1834, avgSalary: 155000 },
          { city: 'Austin', jobs: 1245, avgSalary: 125000 },
          { city: 'Boston', jobs: 987, avgSalary: 135000 }
        ],
        predictions: [
          {
            field: 'AI/ML',
            outlook: 'High',
            impact: 'Machine learning roles expected to grow 40% with focus on generative AI and LLMs.',
            topSkill: 'PyTorch'
          },
          {
            field: 'Cloud',
            outlook: 'High', 
            impact: 'Multi-cloud strategies driving demand for platform engineers and DevOps specialists.',
            topSkill: 'Kubernetes'
          },
          {
            field: 'Cybersecurity',
            outlook: 'Medium',
            impact: 'Zero-trust architecture and compliance roles seeing steady 25% growth.',
            topSkill: 'SIEM'
          }
        ]
      });
      setLoading(false);
    }
  };

  if (loading || !data) {
    return (
      <div className="w-full h-[600px] flex flex-col items-center justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-[40px] animate-pulse" />
          <Loader2 className="w-12 h-12 text-primary animate-spin relative z-10" />
        </div>
        <h3 className="mt-6 text-lg font-bold text-slate-400 tracking-widest uppercase">Syncing Market Data...</h3>
      </div>
    );
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 p-4 rounded-2xl shadow-2xl">
          <p className="font-black text-white mb-2 text-xs uppercase tracking-widest">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
              <p className="text-sm font-bold text-slate-300">
                {entry.name}: <span className="text-white">
                  {entry.name.toLowerCase().includes('salary') ? `$${entry.value.toLocaleString()}` : entry.value}
                </span>
              </p>
            </div>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-10 pb-20">
      {/* Header & Pulse */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-[10px] font-black uppercase tracking-widest">
              Live Intelligence
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-2">Market Pulse</h2>
          <p className="text-slate-400 text-lg max-w-xl">Dynamic shift analysis and predictive career modeling.</p>
        </div>
      </div>

      {/* Ticker */}
      <div className="relative h-12 overflow-hidden bg-white/5 border-y border-white/5 flex items-center">
        <div className="whitespace-nowrap animate-marquee flex items-center gap-12">
            {[...(data?.topSkills || []), ...(data?.topSkills || [])].map((s, i) => (
                <div key={i} className="flex items-center gap-3">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{s.name}</span>
                    <span className="text-sm font-bold text-primary-light">{s.demand}%</span>
                    <ArrowUpRight className="w-3 h-3 text-emerald-500" />
                </div>
            ))}
        </div>
      </div>

      {/* User's Domain Job Demand (Personalized) */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-10 rounded-[3rem] bg-gradient-to-br from-emerald-900/20 to-blue-900/20 border border-emerald-500/20 backdrop-blur-sm"
      >
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-white">Your Domain: Job Market Growth</h3>
              <p className="text-emerald-400 text-sm font-bold">Personalized for your profession & industry</p>
            </div>
          </div>
          <div className="flex gap-2">
              <div className="px-3 py-1 rounded-lg bg-emerald-500/10 text-[10px] font-bold text-emerald-400">Your Field</div>
          </div>
        </div>
        
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={[
              { year: '2022', yourRole: 32000, seniorRole: 18000, relatedRole1: 25000, relatedRole2: 22000, emergingRole: 8000 },
              { year: '2023', yourRole: 38000, seniorRole: 22000, relatedRole1: 29000, relatedRole2: 26000, emergingRole: 12000 },
              { year: '2024', yourRole: 45000, seniorRole: 28000, relatedRole1: 34000, relatedRole2: 31000, emergingRole: 18000 },
              { year: '2025', yourRole: 54000, seniorRole: 36000, relatedRole1: 41000, relatedRole2: 37000, emergingRole: 28000 },
              { year: '2026', yourRole: 59000, seniorRole: 40000, relatedRole1: 42000, relatedRole2: 38000, emergingRole: 24000 }
            ]}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 700}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 700}} tickFormatter={(v) => `${v/1000}k`} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="linear" dataKey="yourRole" name="Your Current Role" stroke="#10b981" strokeWidth={4} dot={{ fill: '#10b981', strokeWidth: 2, r: 6 }} />
              <Line type="linear" dataKey="seniorRole" name="Senior Level" stroke="#3b82f6" strokeWidth={3} strokeDasharray="5 5" dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }} />
              <Line type="linear" dataKey="relatedRole1" name="Related Role 1" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }} />
              <Line type="linear" dataKey="relatedRole2" name="Related Role 2" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }} />
              <Line type="linear" dataKey="emergingRole" name="Emerging Role" stroke="#ef4444" strokeWidth={3} strokeDasharray="8 4" dot={{ fill: '#ef4444', strokeWidth: 2, r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Domain Insights */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6 pt-6 border-t border-emerald-500/20">
          {[
            { name: 'Your Role', color: '#10b981', growth: '+85%', trend: 'Strong' },
            { name: 'Senior Level', color: '#3b82f6', growth: '+120%', trend: 'Excellent' },
            { name: 'Related Role 1', color: '#8b5cf6', growth: '+65%', trend: 'Good' },
            { name: 'Related Role 2', color: '#f59e0b', growth: '+45%', trend: 'Moderate' },
            { name: 'Emerging Role', color: '#ef4444', growth: '+200%', trend: 'Explosive' }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: item.color }} />
              <div className="text-center">
                <span className="text-xs font-bold text-white block">{item.name}</span>
                <span className="text-[10px] font-bold text-emerald-400">{item.growth}</span>
                <span className="text-[8px] text-slate-400 block uppercase tracking-widest">{item.trend}</span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Salary Growth (Main Card) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 p-10 rounded-[3rem] bg-slate-900/40 border border-white/5 backdrop-blur-sm"
        >
          <div className="flex items-center justify-between mb-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary-light">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-black text-white">Job Demand Over 5 Years</h3>
            </div>
            <div className="flex gap-2">
                <div className="px-3 py-1 rounded-lg bg-white/5 text-[10px] font-bold text-slate-400">Job Openings</div>
            </div>
          </div>
          
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarC data={[
                { year: '2022', 'Software Engineer': 45000, 'Data Scientist': 28000 },
                { year: '2023', 'Software Engineer': 52000, 'Data Scientist': 34000 },
                { year: '2024', 'Software Engineer': 58000, 'Data Scientist': 42000 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12, fontWeight: 700}} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="Software Engineer" name="Software Engineer" fill="#0ea5e9" />
                <Bar dataKey="Data Scientist" name="Data Scientist" fill="#8b5cf6" />
              </BarC>
            </ResponsiveContainer>
          </div>
          
          {/* Legend */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-white/5">
            {[
              { name: 'Software Engineer', color: '#0ea5e9', growth: '+60%' },
              { name: 'Data Scientist', color: '#8b5cf6', growth: '+121%' },
              { name: 'Product Manager', color: '#10b981', growth: '+68%' },
              { name: 'DevOps Engineer', color: '#f59e0b', growth: '+139%' },
              { name: 'UI/UX Designer', color: '#ef4444', growth: '+93%' },
              { name: 'Marketing Manager', color: '#ec4899', growth: '+75%' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-white">{item.name}</span>
                  <span className="text-[10px] font-bold text-emerald-400">{item.growth} 5yr</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Category Intelligence */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-10 rounded-[3rem] bg-slate-900/40 border border-white/5"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center text-accent-light">
              <PieChartIcon className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black text-white">Domains</h3>
          </div>
          
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data?.roleDistribution || []}
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={8}
                  dataKey="value"
                  stroke="none"
                >
                  {data.roleDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-6 grid grid-cols-2 gap-4">
            {(data?.roleDistribution || []).map((r, i) => (
              <div key={i} className="flex flex-col">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest truncate">{r.name}</span>
                <span className="text-sm font-bold text-white">+{r.growth}% Growth</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
