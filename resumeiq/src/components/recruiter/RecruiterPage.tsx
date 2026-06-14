import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
} from 'recharts';
import { recruiterMetrics, candidatePool, hiringTrends, topSkillDemand, candidateScoreDistribution } from '../../data/mockRecruiter';
import { Card, CardHeader, CardBody } from '../ui/Card';
import { TrendingUp, TrendingDown, Users, BarChart3, Activity, Layers } from 'lucide-react';
import { cn } from '../../utils';

function MetricCard({ label, value, change, unit }: { label: string; value: number | string; change: number; unit?: string }) {
  const positive = change >= 0;

  return (
    <Card hover>
      <CardBody className="py-4">
        <p className="text-[11px] text-slate-500 mb-2">{label}</p>
        <div className="flex items-end justify-between">
          <span className="text-2xl font-bold font-mono text-white">{value}</span>
          <div className={cn('flex items-center gap-1 text-xs font-semibold', positive ? 'text-emerald-400' : 'text-red-400')}>
            {positive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {positive ? '+' : ''}{change}{typeof change === 'number' && Math.abs(change) < 20 && unit?.includes('vs') ? '%' : ''}
          </div>
        </div>
        {unit && <p className="text-[10px] text-slate-600 mt-1">{unit}</p>}
      </CardBody>
    </Card>
  );
}

function CustomBarTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 shadow-xl text-xs">
      <p className="text-slate-400 mb-1">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
          <span className="text-slate-300">{p.name}:</span>
          <span className="font-mono font-bold text-white">{p.value}</span>
        </div>
      ))}
    </div>
  );
}

export function RecruiterPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {recruiterMetrics.map((m) => (
          <MetricCard key={m.label} {...m} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-indigo-400" />
              <h3 className="text-sm font-semibold text-white">Hiring Activity</h3>
            </div>
            <span className="text-xs text-slate-500">Last 7 weeks</span>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={hiringTrends} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(30 41 59)" vertical={false} />
                <XAxis dataKey="week" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomBarTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} iconType="circle" iconSize={8} />
                <Line type="monotone" dataKey="applications" name="Applications" stroke="#6366f1" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="interviews" name="Interviews" stroke="#10b981" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="offers" name="Offers" stroke="#f59e0b" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Users size={16} className="text-purple-400" />
              <h3 className="text-sm font-semibold text-white">Candidate Funnel</h3>
            </div>
            <span className="text-xs text-slate-500">Senior Frontend role</span>
          </CardHeader>
          <CardBody className="space-y-3">
            {candidatePool.map((stage) => (
              <div key={stage.stage} className="flex items-center gap-3">
                <span className="text-xs text-slate-400 w-24 flex-shrink-0">{stage.stage}</span>
                <div className="flex-1 h-5 bg-slate-800 rounded-md overflow-hidden">
                  <div
                    className="h-full rounded-md transition-all duration-700 flex items-center px-2"
                    style={{ width: `${stage.percentage}%`, backgroundColor: stage.color, minWidth: '2rem' }}
                  >
                    <span className="text-[10px] text-white font-mono font-bold">{stage.count}</span>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-slate-500 w-8 text-right">{stage.percentage}%</span>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <BarChart3 size={16} className="text-amber-400" />
              <h3 className="text-sm font-semibold text-white">Skill Demand vs Supply</h3>
            </div>
            <span className="text-xs text-slate-500">Current market</span>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={topSkillDemand} layout="vertical" margin={{ top: 0, right: 4, bottom: 0, left: 0 }} barSize={8} barGap={2}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(30 41 59)" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#64748b', fontSize: 10 }} axisLine={false} tickLine={false} domain={[0, 100]} />
                <YAxis type="category" dataKey="skill" tick={{ fill: '#94a3b8', fontSize: 10 }} axisLine={false} tickLine={false} width={100} />
                <Tooltip content={<CustomBarTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, paddingTop: 8 }} iconType="circle" iconSize={8} />
                <Bar dataKey="demand" name="Demand" fill="#6366f1" radius={[0, 4, 4, 0]} fillOpacity={0.9} />
                <Bar dataKey="supply" name="Supply" fill="#475569" radius={[0, 4, 4, 0]} fillOpacity={0.8} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Layers size={16} className="text-emerald-400" />
              <h3 className="text-sm font-semibold text-white">ATS Score Distribution</h3>
            </div>
            <span className="text-xs text-slate-500">847 candidates this month</span>
          </CardHeader>
          <CardBody>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={candidateScoreDistribution} margin={{ top: 4, right: 4, bottom: 0, left: -20 }} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(30 41 59)" vertical={false} />
                <XAxis dataKey="range" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomBarTooltip />} />
                <Bar dataKey="count" name="Candidates" fill="#6366f1" radius={[4, 4, 0, 0]} fillOpacity={0.85} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}
