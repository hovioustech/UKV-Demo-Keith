import React, { useEffect, useState } from 'react';
import { Domain, Chapter, PartnerType, GeneratedContent, RichCurriculum } from '../types';
import { generateChapterContent } from '../services/geminiService';
import { Loader2, ArrowLeft, Award, BookOpen, AlertCircle, Sparkles, CheckCircle2, Circle, Briefcase, FileText, TrendingUp, TrendingDown, Minus, Code, Zap, BarChart3, ChevronRight, Terminal, Database, Globe, Target } from 'lucide-react';

interface ChapterViewProps {
  domain: Domain;
  chapter: Chapter;
  partnerRole: PartnerType;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onBack: () => void;
}

const ChapterView: React.FC<ChapterViewProps> = ({ domain, chapter, partnerRole, isCompleted, onToggleComplete, onBack }) => {
  const [content, setContent] = useState<GeneratedContent | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const fetchContent = async () => {
      setLoading(true);
      const data = await generateChapterContent(domain, chapter, partnerRole);
      if (mounted) {
        setContent(data);
        setLoading(false);
      }
    };
    fetchContent();
    return () => { mounted = false; };
  }, [domain, chapter, partnerRole]);

  const renderTrend = (trend?: 'up' | 'down' | 'stable') => {
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-emerald-500" />;
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-slate-400" />;
  };

  return (
    <div className="animate-fade-in min-h-[600px] flex flex-col pb-20">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full hover:bg-white hover:shadow-sm text-vault-muted hover:text-vault-accent transition-all"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <div className="flex items-center space-x-2 text-xs text-vault-accent uppercase tracking-widest mb-1 font-semibold">
              <span>{domain.name}</span>
              <span>•</span>
              <span>{partnerRole.split(':')[0]} View</span>
            </div>
            <h2 className="text-3xl font-serif font-bold text-vault-text flex items-center">
              {chapter.title}
              {isCompleted && <CheckCircle2 className="w-6 h-6 ml-3 text-green-500" />}
            </h2>
          </div>
        </div>

        {/* Completion Toggle */}
        <button 
          onClick={onToggleComplete}
          className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all ${
            isCompleted 
            ? 'bg-green-100 text-green-700 hover:bg-green-200 border border-green-200' 
            : 'bg-white text-slate-500 hover:text-vault-accent hover:border-vault-accent border border-slate-200'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 size={18} className="mr-2" />
              Reviewed
            </>
          ) : (
            <>
              <Circle size={18} className="mr-2" />
              Mark Reviewed
            </>
          )}
        </button>
      </div>

      {loading ? (
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-vault-muted">
          <div className="relative">
            <div className="absolute inset-0 bg-vault-accent/20 rounded-full blur-xl animate-pulse"></div>
            <Loader2 className="relative w-12 h-12 animate-spin mb-4 text-vault-accent" />
          </div>
          <p className="font-medium text-vault-text">Analyzing Infrastructure Asset...</p>
          <p className="text-xs mt-2">Retrieving strategic data for {partnerRole.split(':')[1]}...</p>
        </div>
      ) : content ? (
        <div className="space-y-12">
          {/* Top Section: Overview & Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-2xl border border-vault-border shadow-sm">
                <h3 className="text-xl font-bold text-vault-text mb-4 flex items-center">
                  <Briefcase className="w-5 h-5 mr-2 text-vault-accent" />
                  Strategic Component Overview
                </h3>
                <p className="text-slate-600 leading-relaxed text-lg">
                  {content.overview || (content.richCurriculum?.curriculum[0].content)}
                </p>
              </div>

              {/* Data Points Grid */}
              {content.richCurriculum && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {content.richCurriculum.dataPoints.map((dp, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-xl border border-vault-border shadow-sm hover:border-vault-accent transition-colors group">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] uppercase tracking-wider font-bold text-vault-muted group-hover:text-vault-accent transition-colors">
                          {dp.label}
                        </span>
                        {renderTrend(dp.trend)}
                      </div>
                      <div className="text-2xl font-mono font-bold text-vault-text">
                        {dp.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-6">
              {/* Potential Indicator Gauge */}
              {content.richCurriculum && (
                <div className="bg-white p-6 rounded-2xl border border-vault-border shadow-sm relative overflow-hidden">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-vault-text flex items-center">
                      <Zap className="w-4 h-4 mr-2 text-vault-gold" />
                      Asset Potential
                    </h4>
                    <span className="text-2xl font-serif font-bold text-vault-accent">
                      {content.richCurriculum.potentialIndicator.score}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full mb-4 overflow-hidden">
                    <div 
                      className="h-full bg-vault-accent transition-all duration-1000 ease-out"
                      style={{ width: `${content.richCurriculum.potentialIndicator.score}%` }}
                    />
                  </div>
                  <div className="bg-vault-highlight p-3 rounded-lg">
                    <p className="text-xs font-bold text-vault-accent uppercase mb-1">
                      {content.richCurriculum.potentialIndicator.label}
                    </p>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {content.richCurriculum.potentialIndicator.description}
                    </p>
                  </div>
                </div>
              )}

              <div className="bg-gradient-to-br from-vault-accent to-blue-600 p-6 rounded-2xl shadow-lg text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10"><Sparkles size={60} /></div>
                <h4 className="text-sm font-bold text-blue-100 uppercase tracking-wider mb-4 relative z-10">
                  Asset Defense Thesis
                </h4>
                <div className="prose prose-invert prose-sm relative z-10">
                  <p className="italic text-white font-serif text-lg leading-relaxed">
                    "{content.roleSpecificInsight || "Standardizing this domain creates a defensible moat through institutional integration."}"
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Middle Section: Full Curriculum (Offline Version) */}
          {content.richCurriculum && (
            <div className="bg-white rounded-2xl border border-vault-border shadow-sm overflow-hidden">
              <div className="bg-slate-50 border-b border-vault-border px-8 py-4 flex items-center justify-between">
                <h3 className="text-lg font-bold text-vault-text flex items-center">
                  <BookOpen className="w-5 h-5 mr-2 text-vault-accent" />
                  Full Curriculum: {domain.name}
                </h3>
                <span className="text-xs font-mono text-vault-muted uppercase tracking-widest">
                  Offline Module v1.0
                </span>
              </div>
              <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
                <div className="lg:col-span-8 space-y-10">
                  {content.richCurriculum.curriculum.map((section, sIdx) => (
                    <div key={sIdx} className="space-y-4">
                      <h4 className="text-2xl font-serif font-bold text-vault-text border-l-4 border-vault-accent pl-4">
                        {section.title}
                      </h4>
                      <p className="text-slate-600 leading-relaxed text-lg">
                        {section.content}
                      </p>
                      {section.subsections && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                          {section.subsections.map((sub, subIdx) => (
                            <div key={subIdx} className="bg-slate-50 p-5 rounded-xl border border-slate-100">
                              <h5 className="font-bold text-vault-text mb-2 flex items-center">
                                <ChevronRight className="w-4 h-4 mr-1 text-vault-accent" />
                                {sub.title}
                              </h5>
                              <p className="text-sm text-slate-600 leading-relaxed">
                                {sub.content}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="lg:col-span-4 space-y-8">
                  <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl">
                    <div className="flex items-center mb-6">
                      <Terminal className="w-5 h-5 mr-2 text-emerald-400" />
                      <h4 className="font-bold text-sm uppercase tracking-widest">Full-Stack Lesson</h4>
                    </div>
                    <div className="space-y-6">
                      <h5 className="text-lg font-serif font-bold text-emerald-400">
                        {content.richCurriculum.fullStackLesson.title}
                      </h5>
                      {content.richCurriculum.fullStackLesson.steps.map((step, stepIdx) => (
                        <div key={stepIdx} className="space-y-3">
                          <div className="flex items-center space-x-3">
                            <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs font-bold border border-emerald-500/30">
                              {stepIdx + 1}
                            </span>
                            <span className="font-bold text-sm">{step.title}</span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed ml-9">
                            {step.description}
                          </p>
                          {step.code && (
                            <div className="ml-9 bg-black/50 p-3 rounded-lg border border-white/10 font-mono text-[10px] text-emerald-300 overflow-x-auto">
                              <code>{step.code}</code>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-vault-highlight p-6 rounded-2xl border border-vault-accent/20">
                    <h4 className="font-bold text-vault-text mb-4 flex items-center">
                      <Target className="w-5 h-5 mr-2 text-vault-accent" />
                      Learning Outcomes
                    </h4>
                    <ul className="space-y-3">
                      {content.richCurriculum.learningOutcomes?.map((outcome, idx) => (
                        <li key={idx} className="text-xs text-slate-600 flex items-start">
                          <div className="w-1.5 h-1.5 rounded-full bg-vault-accent mr-2 mt-1.5 flex-shrink-0" />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-vault-border shadow-sm">
                    <h4 className="font-bold text-vault-text mb-4 flex items-center">
                      <FileText className="w-5 h-5 mr-2 text-slate-400" />
                      Academic References
                    </h4>
                    <div className="space-y-4">
                      {content.richCurriculum.academicReferences?.map((ref, idx) => (
                        <div key={idx} className="text-[10px] leading-relaxed">
                          <p className="font-bold text-vault-text italic">"{ref.title}"</p>
                          <p className="text-vault-muted">{ref.author} ({ref.year})</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-vault-highlight p-6 rounded-2xl border border-vault-accent/20">
                    <h4 className="font-bold text-vault-text mb-4 flex items-center">
                      <Award className="w-5 h-5 mr-2 text-vault-accent" />
                      Certification Path
                    </h4>
                    <ul className="space-y-4">
                      {content.certificationCriteria.map((criteria, idx) => (
                        <li key={idx} className="flex items-start text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 mr-3 mt-0.5 text-vault-accent flex-shrink-0" />
                          <span>{criteria}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Section: Standard View (Fallback/Additional) */}
          {!content.richCurriculum && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-white p-8 rounded-2xl border border-vault-border shadow-sm">
                  <h3 className="text-xl font-bold text-vault-text mb-4 flex items-center">
                    <AlertCircle className="w-5 h-5 mr-2 text-vault-gold" />
                    Value Drivers for {partnerRole.split(':')[0]}
                  </h3>
                  <ul className="space-y-4">
                    {content.keyConcepts.map((concept, idx) => (
                      <li key={idx} className="flex items-start bg-slate-50 p-3 rounded-lg">
                        <span className="w-6 h-6 rounded-full bg-vault-accent text-white flex items-center justify-center text-xs mr-3 mt-0.5 flex-shrink-0 font-bold">
                          {idx + 1}
                        </span>
                        <span className="text-slate-700 font-medium">{concept}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className={`bg-white p-6 rounded-2xl border border-l-4 shadow-sm transition-all ${isCompleted ? 'border-green-500 border-l-green-500' : 'border-vault-border border-l-vault-gold'}`}>
                <div className="flex items-center mb-4">
                  <FileText className={`w-6 h-6 mr-2 ${isCompleted ? 'text-green-500' : 'text-vault-gold'}`} />
                  <h4 className="font-bold text-vault-text">Operational Deliverables</h4>
                </div>
                <p className="text-xs text-vault-muted mb-4">
                  Required milestones for this stage:
                </p>
                <ul className="space-y-3">
                  {content.certificationCriteria.map((criteria, idx) => (
                    <li key={idx} className="flex items-start text-sm text-slate-600">
                      <div className={`w-1.5 h-1.5 rounded-full mr-2 mt-1.5 flex-shrink-0 ${isCompleted ? 'bg-green-500' : 'bg-vault-gold'}`} />
                      <span>{criteria}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center text-red-500">Failed to load content.</div>
      )}
    </div>
  );
};

export default ChapterView;
