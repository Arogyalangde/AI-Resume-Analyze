import { useState } from 'react';
import { UploadZone } from '../components/upload/UploadZone';
import { Card, CardBody } from '../components/ui/Card';
import { FileText, Briefcase, ChevronRight } from 'lucide-react';
import type { PageView } from '../types';

interface UploadPageProps {
  analysisState: 'idle' | 'uploading' | 'parsing' | 'analyzing' | 'complete' | 'error';
  uploadProgress: number;
  fileName: string | null;
  onFile: (file: File) => void;
  onNavigate: (page: PageView) => void;
}

export function UploadPage({ analysisState, uploadProgress, fileName, onFile, onNavigate }: UploadPageProps) {
  const [jobDescription, setJobDescription] = useState('');
  const isComplete = analysisState === 'complete';

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <div className="text-center pb-2">
        <h2 className="text-xl font-bold text-white mb-1">Analyze your resume</h2>
        <p className="text-sm text-slate-500">Upload your resume and optionally paste a job description for a precision match analysis.</p>
      </div>

      <UploadZone
        onFile={onFile}
        state={analysisState}
        progress={uploadProgress}
        fileName={fileName}
      />

      {isComplete && (
        <Card className="border-emerald-500/30 bg-emerald-500/5 animate-slide-up">
          <CardBody className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <FileText size={16} className="text-emerald-400" />
              <div>
                <p className="text-sm font-semibold text-emerald-300">Analysis ready</p>
                <p className="text-xs text-slate-500">{fileName}</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 px-4 py-2 rounded-lg transition-colors"
            >
              View Results
              <ChevronRight size={14} />
            </button>
          </CardBody>
        </Card>
      )}

      <Card>
        <CardBody className="space-y-3">
          <div className="flex items-center gap-2">
            <Briefcase size={15} className="text-indigo-400" />
            <h3 className="text-sm font-semibold text-white">Job Description (optional)</h3>
            <span className="text-[10px] text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 rounded">Improves match accuracy</span>
          </div>
          <p className="text-xs text-slate-500">
            Paste the full job description to get keyword gap analysis, required skills matching, and a precise ATS compatibility score for that specific role.
          </p>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste job description here..."
            rows={7}
            className="w-full text-xs text-slate-300 bg-slate-800/60 border border-slate-700 rounded-lg p-3 resize-none focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/20 placeholder:text-slate-600 transition-colors font-mono"
          />
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-600">{jobDescription.length} characters</span>
            {jobDescription.length > 50 && (
              <span className="text-[11px] text-emerald-500">Job description added ✓</span>
            )}
          </div>
        </CardBody>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Private', description: 'Your resume is never stored', icon: '🔒' },
          { label: 'Instant', description: 'Results in under 5 seconds', icon: '⚡' },
          { label: 'Actionable', description: 'Specific fixes, not vague tips', icon: '🎯' },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center text-center p-3 rounded-xl border border-slate-800 bg-slate-900/40">
            <span className="text-xl mb-1.5">{item.icon}</span>
            <p className="text-xs font-semibold text-slate-300">{item.label}</p>
            <p className="text-[10px] text-slate-600 mt-0.5 leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
