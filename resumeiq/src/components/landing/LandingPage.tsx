import { Brain, ArrowRight, ShieldCheck, Target, TrendingUp, Users, Star } from 'lucide-react';
import type { PageView } from '../../types';
import { useAnimatedCounter } from '../../hooks/useAnimatedCounter';

interface LandingPageProps {
  onNavigate: (page: PageView) => void;
}

const features = [
  {
    icon: ShieldCheck,
    color: 'text-indigo-400',
    bg: 'bg-indigo-500/10 border-indigo-500/20',
    title: 'ATS Compatibility Analysis',
    description: 'Simulate how 50+ ATS platforms parse your resume. Catch formatting issues before they filter you out.',
  },
  {
    icon: Target,
    color: 'text-amber-400',
    bg: 'bg-amber-500/10 border-amber-500/20',
    title: 'Job Description Matching',
    description: 'Paste any job description and get a precise keyword gap analysis with actionable rewrites.',
  },
  {
    icon: TrendingUp,
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10 border-emerald-500/20',
    title: 'Career Roadmap AI',
    description: 'Personalized 90-day skill-building plans based on your gaps versus your target role market.',
  },
  {
    icon: Users,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10 border-purple-500/20',
    title: 'Recruiter Analytics',
    description: 'See your resume through a recruiter\'s lens. Hiring funnel metrics, candidate benchmarking, and demand signals.',
  },
];

function StatCounter({ target, suffix, label }: { target: number; suffix: string; label: string }) {
  const value = useAnimatedCounter(target, 1600, 400);
  return (
    <div className="text-center">
      <div className="text-3xl font-bold text-white font-mono">{value}{suffix}</div>
      <div className="text-xs text-slate-500 mt-1">{label}</div>
    </div>
  );
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  return (
    <div className="min-h-full text-white">
      <section className="relative px-6 py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/50 via-transparent to-purple-950/30 pointer-events-none" />
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-[0.07] pointer-events-none blur-3xl"
          style={{ background: 'radial-gradient(circle, #6366f1, transparent)' }}
        />

        <div className="relative max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-xs text-indigo-400 font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            AI-powered • No signup required • Instant results
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-6">
            Your resume is losing<br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              jobs before you apply
            </span>
          </h1>

          <p className="text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto mb-10">
            75% of resumes are rejected by ATS systems before a human ever reads them.
            ResumeIQ finds exactly what's holding your resume back — and shows you how to fix it.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => onNavigate('upload')}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all duration-150 hover:shadow-lg hover:shadow-indigo-500/25 active:scale-95"
            >
              Analyze my resume
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-700 hover:border-slate-600 bg-slate-800/60 hover:bg-slate-800 text-slate-300 font-semibold text-sm transition-all duration-150"
            >
              View demo dashboard
            </button>
          </div>
        </div>
      </section>

      <section className="px-6 py-10 border-y border-slate-800">
        <div className="max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8">
          <StatCounter target={94} suffix="%" label="ATS pass rate improvement" />
          <StatCounter target={3} suffix="x" label="More interview callbacks" />
          <StatCounter target={18} suffix="k+" label="Resumes optimized" />
          <StatCounter target={89} suffix="%" label="Users land interviews faster" />
        </div>
      </section>

      <section className="px-6 py-16 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-white mb-3">Everything your resume needs</h2>
          <p className="text-slate-500 text-sm">Four analysis modules. One dashboard. Fully actionable.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="p-5 rounded-xl border border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60 transition-all duration-150 group"
              >
                <div className={`w-9 h-9 rounded-lg border flex items-center justify-center mb-3 ${f.bg}`}>
                  <Icon size={17} className={f.color} />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5 group-hover:text-indigo-300 transition-colors">
                  {f.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-6 pb-16 max-w-3xl mx-auto">
        <div className="relative rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950/60 to-purple-950/40 p-10 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/5 to-purple-600/5 pointer-events-none" />
          <div className="relative">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
              ))}
            </div>
            <p className="text-sm text-slate-300 italic mb-4 leading-relaxed max-w-lg mx-auto">
              "ResumeIQ identified 6 critical ATS issues my resume had been hiding for months. Two weeks after fixing them, I had three senior engineer interviews."
            </p>
            <p className="text-xs text-slate-500">— Priya S., Senior Software Engineer at Stripe</p>

            <button
              onClick={() => onNavigate('upload')}
              className="mt-8 flex items-center gap-2 mx-auto px-6 py-3 rounded-xl bg-white text-slate-900 font-semibold text-sm hover:bg-slate-100 transition-colors"
            >
              <Brain size={16} />
              Analyze my resume — it's free
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
