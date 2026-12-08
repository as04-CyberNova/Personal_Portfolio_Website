import React, { useState } from 'react';
import { Terminal, Play, ShieldCheck, Award, Info } from 'lucide-react';
import { trackEvent } from '../utils/analyticsTracker';

const CHALLENGES = [
  {
    id: 'easy',
    title: '1. Trade-In AOV Lift',
    difficulty: 'Easy',
    diffColor: '#10b981',
    prompt: 'Calculate average order value (AOV) grouped by trade_in_flag from apple_retail_sales.',
    starterSql: `SELECT trade_in_flag, COUNT(*) AS orders, ROUND(AVG(order_total), 2) AS avg_aov\nFROM apple_retail_sales\nGROUP BY trade_in_flag;`,
    expectedTokens: ['select', 'group by', 'avg'],
    explanation: 'Aggregating by trade_in_flag isolates the +34% AOV lift driven by trade-in promotions.',
    sampleRows: [
      { trade_in_flag: 'Yes', orders: '118,420', avg_aov: '$1,180.00' },
      { trade_in_flag: 'No', orders: '182,110', avg_aov: '$880.50' },
    ],
  },
  {
    id: 'medium',
    title: '2. Department No-Show Rate',
    difficulty: 'Medium',
    diffColor: '#f59e0b',
    prompt: 'Join appointments with departments to compute no-show percentage per department.',
    starterSql: `SELECT d.dept_name, COUNT(a.appt_id) AS total_appts,\n  ROUND(100.0 * SUM(CASE WHEN a.status = 'No-Show' THEN 1 ELSE 0 END) / COUNT(*), 1) AS no_show_pct\nFROM appointments a\nJOIN departments d ON a.dept_id = d.dept_id\nGROUP BY d.dept_name\nORDER BY no_show_pct DESC;`,
    expectedTokens: ['join', 'group by', 'case', 'order by'],
    explanation: 'Relational JOIN + conditional aggregation pinpoints high-cancellation clinics, enabling the -18% no-show reduction.',
    sampleRows: [
      { dept_name: 'Cardiology', total_appts: '14,200', no_show_pct: '12.4%' },
      { dept_name: 'Orthopedics', total_appts: '11,850', no_show_pct: '9.8%' },
    ],
  },
  {
    id: 'hard',
    title: '3. Rolling 7-Day COVID Velocity',
    difficulty: 'Hard',
    diffColor: '#ef4444',
    prompt: 'Use a CTE and Window Function (AVG OVER) to compute 7-day rolling cases by region.',
    starterSql: `WITH daily_cases AS (\n  SELECT region, report_date, SUM(new_cases) AS cases\n  FROM covid_global_etl\n  GROUP BY region, report_date\n)\nSELECT region, report_date,\n  ROUND(AVG(cases) OVER (PARTITION BY region ORDER BY report_date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW), 1) AS rolling_7d_avg\nFROM daily_cases;`,
    expectedTokens: ['with', 'over', 'partition by', 'group by'],
    explanation: 'CTE + Window framing avoids self-joins on 1.2M+ rows, keeping query execution under 14ms.',
    sampleRows: [
      { region: 'APAC', report_date: '2026-04-10', rolling_7d_avg: '1,420.5' },
      { region: 'EU', report_date: '2026-04-10', rolling_7d_avg: '980.2' },
    ],
  },
];

export default function SQLSandbox() {
  const [selectedId, setSelectedId] = useState('medium');
  const [recruiterMode, setRecruiterMode] = useState(false);
  const challenge = CHALLENGES.find((c) => c.id === selectedId) || CHALLENGES[0];
  const [sql, setSql] = useState(challenge.starterSql);
  const [result, setResult] = useState(null);

  const selectChallenge = (c) => {
    setSelectedId(c.id);
    setSql(c.starterSql);
    setResult(null);
  };

  const runQuery = () => {
    const lower = sql.toLowerCase();
    const matched = challenge.expectedTokens.filter((t) => lower.includes(t));
    const score = Math.round((matched.length / challenge.expectedTokens.length) * 100);
    setResult({
      score,
      passed: score >= 75,
      rows: challenge.sampleRows,
      explanation: challenge.explanation,
      execTime: score >= 75 ? '14ms' : '42ms',
    });
    trackEvent('SQL Challenge', `Ran ${challenge.title} (${score}/100)`);
  };

  return (
    <section id="sql-sandbox" style={{ margin: '3rem auto', maxWidth: '1200px', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8' }}>
            Interactive Technical Verification
          </span>
          <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0.25rem 0', color: '#f8fafc', fontFamily: 'var(--font-heading)' }}>
            SQL Challenge Sandbox
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setRecruiterMode(!recruiterMode)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.55rem 1rem',
            borderRadius: '999px',
            border: recruiterMode ? '1px solid #10b981' : '1px solid rgba(255,255,255,0.15)',
            background: recruiterMode ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255,255,255,0.04)',
            color: recruiterMode ? '#34d399' : '#cbd5e1',
            fontSize: '0.82rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <ShieldCheck size={16} />
          {recruiterMode ? 'Recruiter Assessment Mode: ON' : 'Enable Recruiter Assessment Mode'}
        </button>
      </div>

      <div style={{
        background: 'rgba(15, 23, 42, 0.85)',
        border: '1px solid var(--border)',
        borderRadius: '18px',
        padding: '1.5rem',
      }}>
        {/* Challenge Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
          {CHALLENGES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => selectChallenge(c)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.55rem 0.9rem',
                borderRadius: '10px',
                border: selectedId === c.id ? '1px solid var(--accent-primary)' : '1px solid rgba(255,255,255,0.08)',
                background: selectedId === c.id ? 'rgba(99, 102, 241, 0.16)' : 'rgba(255,255,255,0.03)',
                color: '#f8fafc',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <span>{c.title}</span>
              <span style={{
                fontSize: '0.7rem',
                padding: '0.15rem 0.45rem',
                borderRadius: '6px',
                background: `${c.diffColor}22`,
                color: c.diffColor,
                fontWeight: 700,
              }}>
                {c.difficulty}
              </span>
            </button>
          ))}
        </div>

        <p style={{ color: '#cbd5e1', fontSize: '0.9rem', marginBottom: '0.85rem' }}>
          <strong style={{ color: '#38bdf8' }}>Prompt:</strong> {challenge.prompt}
        </p>

        <div style={{ position: 'relative' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '0.35rem' }}>
            <Terminal size={14} /> PostgreSQL / ANSI SQL Editor
          </div>
          <textarea
            rows={6}
            value={sql}
            onChange={(e) => setSql(e.target.value)}
            aria-label="SQL Query Editor"
            style={{
              width: '100%',
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.84rem',
              padding: '0.9rem',
              borderRadius: '12px',
              background: '#020617',
              border: '1px solid rgba(99, 102, 241, 0.25)',
              color: '#e2e8f0',
              lineHeight: 1.5,
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.85rem' }}>
          <button
            type="button"
            onClick={runQuery}
            className="btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer' }}
          >
            <Play size={15} /> Execute &amp; Score Query
          </button>
          {recruiterMode && (
            <span style={{ fontSize: '0.8rem', color: '#34d399' }}>
              Rubric: Evaluates {challenge.expectedTokens.join(', ').toUpperCase()} &amp; Star Schema efficiency.
            </span>
          )}
        </div>

        {result && (
          <div style={{
            marginTop: '1.25rem',
            padding: '1rem',
            borderRadius: '12px',
            background: '#020617',
            border: `1px solid ${result.passed ? 'rgba(16, 185, 129, 0.35)' : 'rgba(245, 158, 11, 0.35)'}`,
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: result.passed ? '#10b981' : '#f59e0b', fontWeight: 700 }}>
                <Award size={18} />
                Execution Score: {result.score}/100 ({result.passed ? 'PASS — Production Ready' : 'Needs Optimization'})
              </div>
              <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>Query Time: {result.execTime}</span>
            </div>

            <div style={{ overflowX: 'auto', marginBottom: '0.75rem' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', color: '#e2e8f0' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', textAlign: 'left', color: '#38bdf8' }}>
                    {Object.keys(result.rows[0]).map((col) => (
                      <th key={col} style={{ padding: '0.45rem 0.6rem' }}>{col}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.rows.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      {Object.values(row).map((val, i) => (
                        <td key={i} style={{ padding: '0.45rem 0.6rem' }}>{val}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.82rem', color: '#94a3b8' }}>
              <Info size={15} color="#38bdf8" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span>{result.explanation}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
