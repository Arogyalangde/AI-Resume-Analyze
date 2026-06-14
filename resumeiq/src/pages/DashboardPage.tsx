import type { AnalysisResult } from '../types';
import { ScoreCards } from '../components/dashboard/ScoreCards';
import { ImprovementsPanel } from '../components/dashboard/ImprovementsPanel';
import { SectionsPanel } from '../components/dashboard/SectionsPanel';
import { SkillsPanel } from '../components/dashboard/SkillsPanel';
import { JobMatchPanel } from '../components/dashboard/JobMatchPanel';
import { ATSTrendChart } from '../components/charts/ATSTrendChart';
import { SectionBreakdownChart } from '../components/charts/SectionBreakdownChart';
import { SkillsRadarChart } from '../components/charts/SkillsRadarChart';
import { KeywordMatchChart } from '../components/charts/KeywordMatchChart';

interface DashboardPageProps {
  result: AnalysisResult;
}

export function DashboardPage({ result }: DashboardPageProps) {
  return (
    <div className="space-y-5 animate-fade-in">
      <ScoreCards result={result} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ATSTrendChart data={result.atsTrend} />
        <SectionBreakdownChart data={result.sectionBreakdown} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SkillsRadarChart skills={result.skills} />
        <KeywordMatchChart keywords={result.keywords} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <ImprovementsPanel improvements={result.improvements} />
        <SectionsPanel sections={result.sections} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <JobMatchPanel matches={result.jobMatches} />
        </div>
        <SkillsPanel skills={result.skills} />
      </div>
    </div>
  );
}
