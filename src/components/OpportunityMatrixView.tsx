import React, { useState, useMemo } from 'react';
import {
  Sliders,
  CheckCircle2,
  ShieldAlert,
  Sparkles,
  RotateCcw,
  Download,
} from 'lucide-react';
import { OPPORTUNITIES_15, OpportunityRecord } from '../data/eltarekIntelligence';
import {
  calculateWeightedOpportunityScore,
  DEFAULT_OPPORTUNITY_WEIGHTS,
  OpportunityWeights,
} from '../utils/valueEngine';
import { withBase } from '../utils/assetUrl';

interface OpportunityMatrixViewProps {
  lang: 'ar' | 'en';
  onLaunchDemo: () => void;
}

export const OpportunityMatrixView: React.FC<OpportunityMatrixViewProps> = ({
  lang,
  onLaunchDemo,
}) => {
  const isAr = lang === 'ar';
  const [weights, setWeights] = useState<OpportunityWeights>(DEFAULT_OPPORTUNITY_WEIGHTS);
  const [onlySurprisePass, setOnlySurprisePass] = useState<boolean>(false);
  const [selectedOppId, setSelectedOppId] = useState<string>('OPP-01');

  const scoredOpportunities = useMemo(() => {
    const list = OPPORTUNITIES_15.map((opp) => ({
      ...opp,
      weightedScore: calculateWeightedOpportunityScore(opp.scores, weights),
    })).sort((a, b) => b.weightedScore - a.weightedScore);

    return onlySurprisePass ? list.filter((o) => o.passesSurpriseTest) : list;
  }, [weights, onlySurprisePass]);

  const activeOpp = useMemo(
    () =>
      scoredOpportunities.find((o) => o.id === selectedOppId) ||
      scoredOpportunities[0],
    [scoredOpportunities, selectedOppId]
  );

  const resetWeights = () => setWeights(DEFAULT_OPPORTUNITY_WEIGHTS);

  return (
    <div className="space-y-8">
      {/* Header & Download CSV Link */}
      <div className="rounded-2xl border border-white/10 bg-[#111726] p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
            {isAr
              ? 'مصفوفة القرار الاستراتيجي · 15-OPPORTUNITY WEIGHTED DECISION MATRIX'
              : '15-OPPORTUNITY WEIGHTED DECISION MATRIX & SURPRISE TEST'}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            {isAr
              ? 'تقييم 15 فرصة عبر مجالات متنوعة بمعادلة الأوزان المعتمدة'
              : '15 Strategic Opportunities Scored via the Mandatory 8-Factor Rubric'}
          </h1>
          <p className="text-sm text-slate-300 max-w-3xl">
            {isAr
              ? 'لم نحصر البحث في حلول تقليدية (CRM أو شات بوت)، بل استكشفنا 15 فرصة عبر التسعير، الاستبدال، التأمين، التمويل، فحص التسليم، وشبكة الموزعين، مع اختبار كل فرصة أمام «اختبار المفاجأة» وتحدي الفريق الأحمر.'
              : 'Evaluates 15 diverse opportunities across pricing, trade-in, insurance brokerage (#71), multi-rail finance, 24-pt PDI, and sub-dealer governance against the Surprise Test.'}
          </p>
        </div>

        <a
          href={withBase('/deliverables/ELTAREK_Opportunity_Analysis.csv')}
          download="ELTAREK_Opportunity_Analysis.csv"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D4AF37] text-[#0B0F17] font-bold text-xs hover:bg-[#e3be42] transition"
        >
          <Download className="w-4 h-4" />
          <span>{isAr ? 'تحميل ELTAREK_Opportunity_Analysis.csv' : 'Download ELTAREK_Opportunity_Analysis.csv'}</span>
        </a>
      </div>

      {/* Interactive Rubric Weight Sliders */}
      <div className="rounded-2xl border border-white/10 bg-[#111726] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Sliders className="w-4 h-4 text-[#D4AF37]" />
            <span>
              {isAr
                ? 'معادلة الأوزان التفاعلية المعتمدة (انقر أو حرّك لاختبار حساسية ترتيب الفرص):'
                : 'Interactive Weighted Rubric Controls (Adjust Sliders to Stress-Test Ranking):'}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={onlySurprisePass}
                onChange={(e) => setOnlySurprisePass(e.target.checked)}
                className="accent-[#D4AF37] w-4 h-4"
              />
              <span>
                {isAr
                  ? 'إظهار الفرص التي تجتاز «اختبار المفاجأة» فقط (Surprise Test)'
                  : 'Filter by Passes Surprise Test Only'}
              </span>
            </label>
            <button
              type="button"
              onClick={resetWeights}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#0B0F17] border border-white/10 text-xs text-slate-300 hover:text-white"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isAr ? 'إعادة الأوزان الافتراضية (100%)' : 'Reset Default Rubric (100%)'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {[
            { key: 'businessImpact' as const, ar: 'أثر الأعمال', en: 'Business Impact', def: 20 },
            { key: 'customerImpact' as const, ar: 'أثر العميل', en: 'Customer Impact', def: 15 },
            { key: 'revenuePotential' as const, ar: 'إمكانية الإيراد', en: 'Revenue Potential', def: 15 },
            { key: 'evidenceStrength' as const, ar: 'قوة الدليل', en: 'Evidence Strength', def: 15 },
            { key: 'strategicNovelty' as const, ar: 'الجدة الاستراتيجية', en: 'Strategic Novelty', def: 15 },
            { key: 'feasibility' as const, ar: 'الجدوى التنفيذية', en: 'Feasibility', def: 10 },
            { key: 'marketingRelevance' as const, ar: 'قيادة التسويق', en: 'Marketing Role', def: 5 },
            { key: 'demoImpact' as const, ar: 'أثر العرض الحي', en: 'Demo Impact', def: 5 },
          ].map((c) => (
            <div
              key={c.key}
              className="p-3 rounded-xl bg-[#0B0F17] border border-white/10 space-y-1.5"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-300 font-medium">{isAr ? c.ar : c.en}</span>
                <span className="font-mono font-bold text-[#D4AF37] tabular-nums">
                  {weights[c.key]}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                step={5}
                aria-label={isAr ? `وزن ${c.ar}` : `${c.en} weight`}
                value={weights[c.key]}
                onChange={(e) =>
                  setWeights((prev) => ({ ...prev, [c.key]: Number(e.target.value) }))
                }
                className="w-full accent-[#D4AF37] cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Main Split: 15-Opportunity Table (Left 7 cols) + Deep-Dive Dossier Card (Right 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-[#111726] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs">
              <thead>
                <tr className="bg-[#0B0F17] border-b border-white/10 text-slate-400 font-mono">
                  <th className="py-3 px-3 text-start">#</th>
                  <th className="py-3 px-3 text-start">{isAr ? 'الفرصة والمجال' : 'Opportunity & Domain'}</th>
                  <th className="py-3 px-3 text-end">{isAr ? 'الدرجة الموزونة' : 'Weighted Score'}</th>
                  <th className="py-3 px-3 text-end">{isAr ? 'اختبار المفاجأة' : 'Surprise Test'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {scoredOpportunities.map((opp, idx) => {
                  const isSelected = activeOpp && opp.id === activeOpp.id;
                  return (
                    <tr
                      key={opp.id}
                      onClick={() => setSelectedOppId(opp.id)}
                      tabIndex={0}
                      aria-selected={!!isSelected}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedOppId(opp.id);
                        }
                      }}
                      className={`cursor-pointer transition ${
                        isSelected
                          ? 'bg-[#1A2438]'
                          : 'hover:bg-white/[0.03]'
                      }`}
                    >
                      <td className="py-3 px-3 font-mono font-bold text-[#D4AF37] tabular-nums">
                        #{idx + 1}
                      </td>
                      <td className="py-3 px-3">
                        <div className="font-bold text-white">
                          {opp.id} · {isAr ? opp.titleAr : opp.titleEn}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">
                          {isAr ? opp.domainAr : opp.domainEn} · {opp.evidenceStatusTag}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-end font-mono font-bold text-base text-emerald-400 tabular-nums">
                        {opp.weightedScore.toFixed(1)}
                      </td>
                      <td className="py-3 px-3 text-end font-mono">
                        {opp.passesSurpriseTest ? (
                          <span className="text-[#D4AF37] font-bold">
                            {isAr ? '★ يجتاز' : '★ PASS'}
                          </span>
                        ) : (
                          <span className="text-slate-500">
                            {isAr ? 'تقليدي/تأسيسي' : 'Foundational'}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Dossier Card for Selected Opportunity */}
        {activeOpp && (
          <div className="lg:col-span-5 rounded-2xl border border-[#D4AF37]/50 bg-[#111726] p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div>
                <div className="text-xs font-mono text-[#D4AF37]">
                  {activeOpp.id} · {activeOpp.confidenceLevel} Confidence
                </div>
                <h2 className="text-base font-bold text-white mt-0.5">
                  {isAr ? activeOpp.titleAr : activeOpp.titleEn}
                </h2>
              </div>
              <div className="text-end font-mono">
                <div className="text-xl font-bold text-emerald-400 tabular-nums">
                  {activeOpp.weightedScore.toFixed(1)}/100
                </div>
              </div>
            </div>

            {/* 8 Criterion Breakdown */}
            <div className="grid grid-cols-4 gap-2 text-center font-mono text-[11px]">
              <div className="p-2 rounded-lg bg-[#0B0F17]">
                <div className="text-slate-400">Biz (20%)</div>
                <div className="font-bold text-white tabular-nums">{activeOpp.scores.businessImpact}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#0B0F17]">
                <div className="text-slate-400">Cust (15%)</div>
                <div className="font-bold text-white tabular-nums">{activeOpp.scores.customerImpact}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#0B0F17]">
                <div className="text-slate-400">Rev (15%)</div>
                <div className="font-bold text-white tabular-nums">{activeOpp.scores.revenuePotential}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#0B0F17]">
                <div className="text-slate-400">Evid (15%)</div>
                <div className="font-bold text-white tabular-nums">{activeOpp.scores.evidenceStrength}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#0B0F17]">
                <div className="text-slate-400">Nov (15%)</div>
                <div className="font-bold text-white tabular-nums">{activeOpp.scores.strategicNovelty}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#0B0F17]">
                <div className="text-slate-400">Feas (10%)</div>
                <div className="font-bold text-white tabular-nums">{activeOpp.scores.feasibility}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#0B0F17]">
                <div className="text-slate-400">Mktg (5%)</div>
                <div className="font-bold text-white tabular-nums">{activeOpp.scores.marketingRelevance}</div>
              </div>
              <div className="p-2 rounded-lg bg-[#0B0F17]">
                <div className="text-slate-400">Demo (5%)</div>
                <div className="font-bold text-white tabular-nums">{activeOpp.scores.demoImpact}</div>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <div className="font-bold text-slate-200">
                  {isAr ? 'توصيف المشكلة والأدلة الداعمة:' : 'Problem Statement & Evidence:'}
                </div>
                <p className="text-slate-300 mt-1 leading-relaxed">
                  {isAr ? activeOpp.problemStatementAr : activeOpp.problemStatementEn}
                </p>
                <div className="text-[11px] font-mono text-[#D4AF37] mt-1">
                  S-IDs: {activeOpp.sourceIds.join(' · ')}
                </div>
              </div>

              <div>
                <div className="font-bold text-slate-200">
                  {isAr ? 'الافتراضات وطريقة التحقق الميداني:' : 'Core Assumptions & Validation Method:'}
                </div>
                <p className="text-slate-300 mt-0.5">
                  {isAr ? activeOpp.assumptionsAr : activeOpp.assumptionsEn}
                </p>
                <p className="text-emerald-400 mt-1">
                  {isAr ? `التحقق: ${activeOpp.validationMethodAr}` : `Validation: ${activeOpp.validationMethodEn}`}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/10">
                <div>
                  <span className="text-slate-400 block">
                    {isAr ? 'التعقيد التنفيذي:' : 'Complexity:'}
                  </span>
                  <span className="font-mono font-bold text-white">{activeOpp.complexity}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">
                    {isAr ? 'أصحاب المصلحة:' : 'Stakeholders:'}
                  </span>
                  <span className="text-white">
                    {isAr ? activeOpp.stakeholdersAr : activeOpp.stakeholdersEn}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#0B0F17] border border-white/10">
                <div className="font-bold text-amber-400">
                  {isAr ? 'تحدي الفريق الأحمر وضوابط المخاطر (Red Team Challenge):' : 'Red Team Challenge & Risk Mitigation:'}
                </div>
                <p className="text-slate-300 mt-1">
                  {isAr ? activeOpp.risksAndMitigationAr : activeOpp.risksAndMitigationEn}
                </p>
              </div>
            </div>

            {activeOpp.isPrimaryReveal && (
              <button
                type="button"
                onClick={onLaunchDemo}
                className="w-full py-2.5 rounded-xl bg-[#D4AF37] text-[#0B0F17] font-bold text-xs hover:bg-[#e3be42] transition"
              >
                {isAr
                  ? 'تجربة النموذج الحي للفرصة الفائزة (TARIQ PASS) الآن ←'
                  : 'Launch Interactive TARIQ PASS Live Demo Now →'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
