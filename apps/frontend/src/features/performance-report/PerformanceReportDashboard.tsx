import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  Clock,
  Target,
  TrendingUp,
  CalendarPlus,
  Check,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import type { DimensionInsight, DimensionStatus, MasteryItem, PerformanceReportData } from './types';
import './performance-report.css';

interface PerformanceReportDashboardProps {
  data: PerformanceReportData;
  mode: 'single' | 'cumulative';
  onModeChange?: (mode: 'single' | 'cumulative') => void;
  onAddToCalendar?: (taskId: string) => Promise<void> | void;
}

const STATUS_PILL: Record<DimensionStatus, { cls: string; dotColor: string; label: string }> = {
  strong: { cls: 'pr-pill-green', dotColor: '#1E7A4C', label: 'Strong' },
  caution: { cls: 'pr-pill-amber', dotColor: '#F2B84B', label: 'Watch' },
  critical: { cls: 'pr-pill-red', dotColor: '#DC2626', label: 'Focus' },
};

function MasteryBar({ item }: { item: MasteryItem }) {
  const pct = Math.max(0, Math.min(100, item.accuracy_pct));
  const barColor = pct >= 70 ? '#1E7A4C' : pct >= 45 ? '#F2B84B' : '#DC2626';
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
        <span style={{ fontWeight: 600 }}>{item.label}</span>
        <span className="pr-mono" style={{ color: '#5B6E7B' }}>
          {pct.toFixed(0)}% {item.total > 0 ? `(${item.correct}/${item.total})` : ''}
        </span>
      </div>
      <div className="pr-bar-track">
        <div className="pr-bar-fill" style={{ width: `${pct}%`, background: barColor }} />
      </div>
    </div>
  );
}

function DimensionCard({ dim }: { dim: DimensionInsight }) {
  const st = STATUS_PILL[dim.status];
  return (
    <div className="pr-card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: st.dotColor, flexShrink: 0 }} />
          <h4 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>{dim.title}</h4>
        </div>
        <span className={`pr-pill ${st.cls}`} style={{ padding: '3px 10px', fontSize: 11 }}>
          {dim.metricBadge ? dim.metricBadge : st.label}
        </span>
      </div>
      <p style={{ margin: 0, fontSize: 12, lineHeight: 1.55, color: '#5B6E7B' }}>{dim.insight}</p>
    </div>
  );
}

export const PerformanceReportDashboard: React.FC<PerformanceReportDashboardProps> = ({
  data,
  mode,
  onModeChange,
  onAddToCalendar,
}) => {
  const [activeTab, setActiveTab] = useState<'core' | 'temperament' | 'precision'>('core');
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [addedTasks, setAddedTasks] = useState<Record<string, boolean>>({});

  const cutoffDelta = data.net_score - data.cutoff_marks;
  const cleared = cutoffDelta >= 0;
  const paceDiff = data.avg_time_per_question_sec - data.expected_time_seconds;
  const paceBadge =
    paceDiff <= -5
      ? { label: 'Fast', cls: 'pr-pill-green' }
      : paceDiff <= 8
      ? { label: 'On Pace', cls: 'pr-pill-teal' }
      : { label: 'Slow', cls: 'pr-pill-amber' };

  const positivePct = Math.min(100, Math.max(0, (data.positive_marks / Math.max(1, data.total_marks)) * 100));
  const cutoffPct = Math.min(100, Math.max(0, (data.cutoff_marks / Math.max(1, data.total_marks)) * 100));
  const correctDeg = (data.correct_count / data.total_questions) * 360;
  const wrongDeg = (data.wrong_count / data.total_questions) * 360;

  const activeDimensions =
    activeTab === 'core'
      ? data.dimensions.core_mastery
      : activeTab === 'temperament'
      ? data.dimensions.temperament_speed
      : data.dimensions.precision_retention;

  const toggleStep = (taskId: string, idx: number) => {
    const key = `${taskId}:${idx}`;
    setCheckedSteps((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleAddTask = async (taskId: string) => {
    setAddedTasks((prev) => ({ ...prev, [taskId]: true }));
    if (onAddToCalendar) await onAddToCalendar(taskId);
  };

  return (
    <div className="pr-root">
      <div className="pr-container">
        {/* 1. Header & Verdict Bar */}
        <header className="pr-card pr-header">
          <div>
            <div className="pr-eyebrow">
              <span>Uttirna Performance Report</span>
              <span style={{ color: '#DCE5EA' }}>•</span>
              <span style={{ color: '#5B6E7B' }}>{data.exam_date}</span>
            </div>
            <h1 className="pr-title">{data.exam_title}</h1>
          </div>

          <div className="pr-header-actions">
            {onModeChange && (
              <div className="pr-toggle">
                <button
                  type="button"
                  onClick={() => onModeChange('single')}
                  className={`pr-toggle-btn ${mode === 'single' ? 'active' : ''}`}
                >
                  Single Attempt
                </button>
                <button
                  type="button"
                  onClick={() => onModeChange('cumulative')}
                  className={`pr-toggle-btn ${mode === 'cumulative' ? 'active' : ''}`}
                >
                  Cumulative
                </button>
              </div>
            )}

            <div className={`pr-pill ${cleared ? 'pr-pill-green' : 'pr-pill-amber'}`}>
              {cleared ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
              <span className="pr-mono">
                {cleared ? '+' : ''}
                {cutoffDelta.toFixed(1)} vs Cutoff ({data.cutoff_marks})
              </span>
            </div>
          </div>
        </header>

        {/* 2. 4-Card KPI Strip */}
        <section className="pr-kpi-grid">
          <div className="pr-card">
            <div className="pr-kpi-label">
              <span>Net Score</span>
              <Target size={16} color="#1F7F77" />
            </div>
            <div className="pr-kpi-value pr-mono">
              {data.net_score.toFixed(1)}
              <span style={{ fontSize: 14, fontWeight: 400, color: '#5B6E7B' }}>/ {data.total_marks}</span>
            </div>
            <div className="pr-kpi-sub pr-mono">
              <span style={{ color: '#1E7A4C' }}>+{data.positive_marks.toFixed(1)}</span>
              {' · '}
              <span style={{ color: '#DC2626' }}>-{data.negative_marks.toFixed(1)}</span>
            </div>
          </div>

          <div className="pr-card">
            <div className="pr-kpi-label">
              <span>Accuracy</span>
              <TrendingUp size={16} color="#1E7A4C" />
            </div>
            <div className="pr-kpi-value pr-mono">{data.accuracy_pct.toFixed(1)}%</div>
            <div className="pr-kpi-sub pr-mono">
              {data.correct_count} / {data.correct_count + data.wrong_count} attempted
            </div>
          </div>

          <div className="pr-card">
            <div className="pr-kpi-label">
              <span>Attempt Rate</span>
              <CheckCircle2 size={16} color="#1F7F77" />
            </div>
            <div className="pr-kpi-value pr-mono">{data.attempt_rate_pct.toFixed(1)}%</div>
            <div className="pr-kpi-sub pr-mono">
              {data.correct_count + data.wrong_count}/{data.total_questions} · {data.unattempted_count} skipped
            </div>
          </div>

          <div className="pr-card">
            <div className="pr-kpi-label">
              <span>Avg Pace</span>
              <Clock size={16} color="#1F7F77" />
            </div>
            <div className="pr-kpi-value pr-mono">
              {data.avg_time_per_question_sec}s
              <span className={`pr-pill ${paceBadge.cls}`} style={{ padding: '2px 8px', fontSize: 11 }}>
                {paceBadge.label}
              </span>
            </div>
            <div className="pr-kpi-sub pr-mono">Target: {data.expected_time_seconds}s / Q</div>
          </div>
        </section>

        {/* 3. Executive Summary Callout */}
        <section className="pr-summary-box">
          <Sparkles size={18} color="#1F7F77" style={{ flexShrink: 0, marginTop: 2 }} />
          <div>
            <h2 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>{data.benchmark_verdict}</h2>
            <p style={{ margin: '4px 0 0', fontSize: 13, lineHeight: 1.6, color: '#10222C' }}>
              {data.executive_summary}
            </p>
          </div>
        </section>

        {/* 4. Strengths vs Vulnerabilities */}
        <section className="pr-grid-2">
          <div className="pr-card">
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#1E7A4C', display: 'flex', alignItems: 'center', gap: 8 }}>
              <CheckCircle2 size={16} /> Tactical Strengths
            </h3>
            <ul className="pr-list">
              {data.tactical_strengths.length > 0 ? (
                data.tactical_strengths.map((item, i) => (
                  <li key={i} className="pr-list-item-green">{item}</li>
                ))
              ) : (
                <li style={{ fontSize: 12, color: '#5B6E7B' }}>Complete more questions to surface tactical strengths.</li>
              )}
            </ul>
          </div>

          <div className="pr-card">
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: '#DC2626', display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldAlert size={16} /> Critical Vulnerabilities
            </h3>
            <ul className="pr-list">
              {data.critical_vulnerabilities.length > 0 ? (
                data.critical_vulnerabilities.map((item, i) => (
                  <li key={i} className="pr-list-item-red">{item}</li>
                ))
              ) : (
                <li style={{ fontSize: 12, color: '#5B6E7B' }}>No critical vulnerabilities flagged in this attempt.</li>
              )}
            </ul>
          </div>
        </section>

        {/* 5. Visual Breakdown Row */}
        <section className="pr-grid-3">
          <div className="pr-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Marks Breakdown</h3>
              <p style={{ margin: '2px 0 0', fontSize: 12, color: '#5B6E7B' }}>Positive earned vs. negative penalty</p>
            </div>
            <div style={{ margin: '18px 0' }}>
              <div style={{ position: 'relative', height: 22, borderRadius: 8, background: '#EEF3F5', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${positivePct}%`, background: '#1E7A4C' }} />
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: `${cutoffPct}%`,
                    borderLeft: '2px dashed #10222C',
                  }}
                />
              </div>
              <div className="pr-mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginTop: 8, color: '#5B6E7B' }}>
                <span style={{ color: '#1E7A4C' }}>+{data.positive_marks.toFixed(1)}</span>
                <span>Cutoff: {data.cutoff_marks}</span>
                <span style={{ color: '#DC2626' }}>-{data.negative_marks.toFixed(1)}</span>
              </div>
            </div>
            <div style={{ fontSize: 12, color: '#5B6E7B' }}>
              Net Score: <strong className="pr-mono" style={{ color: '#10222C' }}>{data.net_score.toFixed(1)}</strong>
            </div>
          </div>

          <div className="pr-card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: '50%',
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: `conic-gradient(#1E7A4C 0deg ${correctDeg}deg, #DC2626 ${correctDeg}deg ${
                  correctDeg + wrongDeg
                }deg, #DCE5EA ${correctDeg + wrongDeg}deg 360deg)`,
              }}
            >
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#ffffff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span className="pr-mono" style={{ fontSize: 16, fontWeight: 700 }}>{data.accuracy_pct.toFixed(0)}%</span>
                <span style={{ fontSize: 10, color: '#5B6E7B' }}>Accuracy</span>
              </div>
            </div>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12 }}>
              <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Outcomes</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#5B6E7B' }}>Correct</span>
                <span className="pr-mono" style={{ fontWeight: 700, color: '#1E7A4C' }}>{data.correct_count}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#5B6E7B' }}>Incorrect</span>
                <span className="pr-mono" style={{ fontWeight: 700, color: '#DC2626' }}>{data.wrong_count}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#5B6E7B' }}>Skipped</span>
                <span className="pr-mono" style={{ fontWeight: 700, color: '#5B6E7B' }}>{data.unattempted_count}</span>
              </div>
            </div>
          </div>

          <div className="pr-card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Difficulty & Subject Mastery</h3>
            {data.difficulty_mastery.length > 0 || data.subject_mastery.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {data.difficulty_mastery.map((item) => (
                  <MasteryBar key={item.label} item={item} />
                ))}
                {data.subject_mastery.slice(0, 3).map((item) => (
                  <MasteryBar key={item.label} item={item} />
                ))}
              </div>
            ) : (
              <p style={{ margin: 0, fontSize: 12, color: '#5B6E7B' }}>
                Subject & difficulty breakdown will appear once tagged questions are attempted.
              </p>
            )}
          </div>
        </section>

        {/* 6. Pacing & Trap Cards */}
        <section className="pr-grid-2">
          <div className="pr-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Pacing & Unattempted Diagnosis</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} className="pr-mono">
              <span className="pr-pill pr-pill-muted">Strategic Skips: {data.pacing_stats.strategic_skips}</span>
              <span className="pr-pill pr-pill-amber">Hesitated: {data.pacing_stats.hesitated_overtime}</span>
              <span className="pr-pill pr-pill-red">Time-Starved: {data.pacing_stats.time_starved}</span>
            </div>
            <p style={{ margin: 0, fontSize: 12, lineHeight: 1.6, color: '#5B6E7B' }}>
              {data.pacing_and_unattempted_diagnosis}
            </p>
          </div>

          <div className="pr-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>Distractor & Trap Critique</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }} className="pr-mono">
              {data.trap_stats.fifty_fifty_accuracy_pct !== null && (
                <span className="pr-pill pr-pill-teal">
                  50:50 Accuracy: {data.trap_stats.fifty_fifty_accuracy_pct.toFixed(0)}%
                </span>
              )}
              <span className="pr-pill pr-pill-green">Helpful Switches: {data.trap_stats.answer_switches_positive}</span>
              <span className="pr-pill pr-pill-red">Regret Switches: {data.trap_stats.answer_switches_negative}</span>
            </div>
            <p style={{ margin: 0, fontSize: 12, lineHeight: 1.6, color: '#5B6E7B' }}>
              {data.distractor_trap_critique}
            </p>
          </div>
        </section>

        {/* 7. 11 Dimensions Tabbed Grid */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="pr-tabs">
            {[
              { id: 'core', label: 'Core Mastery (4)' },
              { id: 'temperament', label: 'Exam Temperament & Speed (4)' },
              { id: 'precision', label: 'Precision & Retention (3)' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`pr-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="pr-grid-4">
            {activeDimensions.map((dim) => (
              <DimensionCard key={dim.key} dim={dim} />
            ))}
          </div>
        </section>

        {/* 8. 2x2 Study Plan + Mentor Note */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Actionable Study Plan</h2>
          <div className="pr-grid-2">
            {data.study_plan_tasks.map((task) => {
              const isAdded = Boolean(addedTasks[task.id]);
              return (
                <div key={task.id} className="pr-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, fontSize: 11 }}>
                      <span
                        className={`pr-pill ${
                          task.priority === 'HIGH'
                            ? 'pr-pill-red'
                            : task.priority === 'MEDIUM'
                            ? 'pr-pill-amber'
                            : 'pr-pill-muted'
                        }`}
                        style={{ padding: '2px 8px' }}
                      >
                        {task.priority}
                      </span>
                      <span className="pr-pill pr-pill-muted" style={{ padding: '2px 8px' }}>
                        {task.activity_type.replace(/_/g, ' ')}
                      </span>
                      <span className="pr-pill pr-pill-teal pr-mono" style={{ padding: '2px 8px' }}>
                        {task.duration_minutes}m
                      </span>
                      <span style={{ marginLeft: 'auto', color: '#5B6E7B' }}>{task.due_timeframe}</span>
                    </div>

                    <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700 }}>{task.title}</h3>

                    {task.checklist.length > 0 && (
                      <ul className="pr-list" style={{ marginTop: 4 }}>
                        {task.checklist.map((step, idx) => {
                          const checked = Boolean(checkedSteps[`${task.id}:${idx}`]);
                          return (
                            <li key={idx}>
                              <button
                                type="button"
                                onClick={() => toggleStep(task.id, idx)}
                                className="pr-checklist-btn"
                              >
                                <span
                                  style={{
                                    width: 16,
                                    height: 16,
                                    borderRadius: 4,
                                    border: `1px solid ${checked ? '#1F7F77' : '#DCE5EA'}`,
                                    background: checked ? '#1F7F77' : '#ffffff',
                                    color: '#ffffff',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0,
                                    marginTop: 1,
                                  }}
                                >
                                  {checked && <Check size={11} />}
                                </span>
                                <span style={{ textDecoration: checked ? 'line-through' : 'none', color: checked ? '#5B6E7B' : '#10222C' }}>
                                  {step}
                                </span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAddTask(task.id)}
                    disabled={isAdded}
                    className={`pr-cal-btn ${isAdded ? 'added' : ''}`}
                  >
                    {isAdded ? <Check size={15} /> : <CalendarPlus size={15} />}
                    {isAdded ? 'Added to Study Calendar' : 'Add to Study Calendar'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="pr-card">
            <h3 style={{ margin: 0, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#1F7F77' }}>
              Mentor Note
            </h3>
            <p style={{ margin: '6px 0 0', fontSize: 13, lineHeight: 1.6 }}>{data.closing_mentorship_advice}</p>
          </div>
        </section>
      </div>
    </div>
  );
};
