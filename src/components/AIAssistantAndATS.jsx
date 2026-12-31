import React, { useState } from 'react';
import { Bot, Sparkles, CheckCircle2, AlertTriangle, Send, Target } from 'lucide-react';
import { trackEvent } from '../utils/analyticsTracker';

const CANDIDATE_SKILLS = [
  'sql', 'python', 'power bi', 'tableau', 'excel', 'dax', 'power query',
  'pandas', 'numpy', 'etl', 'star schema', 'data modeling', 'kpi',
  'data visualization', 'data cleaning', 'business intelligence', 'a/b testing',
  'postgresql', 'mysql', 'statistics', 'dashboard', 'storytelling',
];

const ROLE_PRESETS = {
  'Data Analyst': 'Looking for a Data Analyst proficient in SQL, Python (Pandas, NumPy), Excel, Power BI, Tableau, data cleaning, ETL pipelines, and KPI reporting.',
  'Business Analyst': 'Seeking a Business Analyst with strong SQL, Excel, Tableau/Power BI dashboarding, stakeholder communication, KPI definition, and A/B testing.',
  'BI Analyst': 'BI Analyst role requiring Star Schema data modeling, Power BI, DAX, Power Query, SQL, and executive dashboard storytelling.',
  'SQL Analyst': 'SQL Analyst needed for complex relational queries, CTEs, window functions, PostgreSQL/MySQL optimization, and data quality auditing.',
  'Power BI Developer': 'Power BI Developer with expertise in DAX, Power Query, Star Schema, ETL automation, SQL, and row-level security.',
};

const QUICK_PROMPTS = [
  'Why hire Abhyudaya?',
  'Explain Apple Retail +34% AOV impact',
  'What is his SQL & Star Schema experience?',
  'Is he available for internships/full-time?',
];

function generateAIResponse(query) {
  const q = query.toLowerCase();
  if (q.includes('why hire')) {
    return 'Abhyudaya bridges raw data engineering (Python ETL + relational SQL Star Schemas) with executive BI storytelling (Power BI & Tableau)—proven across 1.5M+ rows to deliver measurable outcomes like +34% AOV lift, -18% patient no-shows, and 99.8% data accuracy.';
  }
  if (q.includes('power bi')) {
    return 'Abhyudaya built the COVID-19 Analytics Dashboard in Power BI (paired with automated Python ETL scripts over 1.2M+ records and dynamic spatial maps) and applies DAX, Power Query, and Star Schema modeling for fast executive reporting.';
  }
  if (q.includes('apple') || q.includes('aov') || q.includes('retail')) {
    return 'In the Apple Retail Analytics Case Study (300K+ transactions), Abhyudaya used Power Query & Tableau to isolate trade-in cohorts, uncovering a +34% AOV lift and 1.8x accessory attachment rate—directly informing bundle & inventory strategy.';
  }
  if (q.includes('sql') || q.includes('schema') || q.includes('hospital')) {
    return 'In the Hospital Patient Record project, Abhyudaya designed a dimensional Star Schema in SQL, moving heavy aggregations upstream. This cut report load times to 14ms, reduced patient no-shows by 18%, and boosted staff utilization by 22%.';
  }
  if (q.includes('covid') || q.includes('python') || q.includes('etl')) {
    return 'For the COVID-19 Global Pipeline (1.2M+ rows), Abhyudaya built automated Python (Pandas/NumPy) ETL scripts that achieved 99.8% data accuracy and an 80% faster refresh cycle in Power BI.';
  }
  if (q.includes('available') || q.includes('hire') || q.includes('internship')) {
    return 'Abhyudaya is a B.Tech CSE (Data Science) student immediately available for Data Analyst, Business Analyst, BI Analyst, and Power BI Developer internships or entry-level roles (Remote or India).';
  }
  return 'Abhyudaya Sinha combines strong SQL & Python ETL engineering with executive-ready Power BI & Tableau storytelling—delivering measurable outcomes like +34% AOV lift, -18% no-shows, and 99.8% data accuracy across 1.5M+ records.';
}

export default function AIAssistantAndATS() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I am Abhyudaya’s AI Portfolio Assistant. Ask me about his SQL architecture, Power BI/Tableau case studies, or business impact.' },
  ]);
  const [input, setInput] = useState('');

  const [jdText, setJdText] = useState(ROLE_PRESETS['Data Analyst']);
  const [atsResult, setAtsResult] = useState(null);

  const handleSend = (textToSend) => {
    const query = (textToSend ?? input).trim();
    if (!query) return;
    const reply = generateAIResponse(query);
    setMessages((prev) => [...prev, { role: 'user', text: query }, { role: 'assistant', text: reply }]);
    if (!textToSend) setInput('');
  };

  const runATSMatch = () => {
    const lower = jdText.toLowerCase();
    const matched = CANDIDATE_SKILLS.filter((s) => lower.includes(s));
    const commonExtras = ['snowflake', 'dbt', 'airflow', 'spark', 'aws', 'looker', 'r', 'scala'];
    const missing = commonExtras
      .filter((s) => new RegExp(`\\b${s}\\b`, 'i').test(jdText))
      .map((s) => s.toUpperCase());

    const baseScore = Math.min(98, Math.max(72, 68 + matched.length * 4 - missing.length * 5));
    const readiness = Math.min(97, baseScore + 3);

    const suggestions = [
      missing.length > 0
        ? `Highlight transferable ETL/SQL skills to bridge ${missing.join(', ')} requirements.`
        : 'Strong keyword alignment — lead with your +34% AOV Lift and 1.2M-row ETL metrics.',
      'Quantify SQL query optimization (14ms Star Schema load time) in the top summary.',
      'Include direct Power BI / Tableau dashboard links in your resume header.',
    ];

    setAtsResult({
      matchPct: baseScore,
      matchedCount: matched.length,
      missing,
      readiness,
      suggestions,
    });
    trackEvent('ATS Matcher', `Scanned JD (${baseScore}% Match)`);
  };

  return (
    <section id="ai-ats" style={{ margin: '3rem auto', maxWidth: '1200px', width: '100%' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8' }}>
          AI &amp; Recruiter Intelligence
        </span>
        <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0.25rem 0', color: '#f8fafc', fontFamily: 'var(--font-heading)' }}>
          AI Portfolio Assistant &amp; ATS Matcher
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {/* AI Portfolio Assistant */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.8)',
          border: '1px solid var(--border)',
          borderRadius: '18px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38bdf8' }}>
            <Bot size={20} />
            <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#f8fafc' }}>AI Portfolio Assistant</h3>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {QUICK_PROMPTS.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handleSend(p)}
                style={{
                  fontSize: '0.75rem',
                  padding: '0.35rem 0.65rem',
                  borderRadius: '999px',
                  background: 'rgba(99, 102, 241, 0.14)',
                  border: '1px solid rgba(99, 102, 241, 0.3)',
                  color: '#c7d2fe',
                  cursor: 'pointer',
                }}
              >
                {p}
              </button>
            ))}
          </div>

          <div style={{
            flex: 1,
            minHeight: '210px',
            maxHeight: '260px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.65rem',
            padding: '0.75rem',
            background: '#020617',
            borderRadius: '12px',
            border: '1px solid rgba(255,255,255,0.06)',
          }}>
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '88%',
                  padding: '0.6rem 0.85rem',
                  borderRadius: '12px',
                  fontSize: '0.85rem',
                  lineHeight: 1.45,
                  background: m.role === 'user' ? 'var(--accent-primary)' : 'rgba(255,255,255,0.06)',
                  color: '#f8fafc',
                }}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            style={{ display: 'flex', gap: '0.5rem' }}
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about SQL, Power BI, or projects..."
              aria-label="Ask AI Portfolio Assistant"
              style={{
                flex: 1,
                padding: '0.65rem 0.85rem',
                borderRadius: '10px',
                background: '#020617',
                border: '1px solid rgba(255,255,255,0.12)',
                color: '#fff',
                fontSize: '0.85rem',
              }}
            />
            <button type="submit" className="btn-primary" aria-label="Send message" style={{ padding: '0.65rem 0.9rem', cursor: 'pointer' }}>
              <Send size={16} />
            </button>
          </form>
        </div>

        {/* Enhanced ATS Matcher */}
        <div style={{
          background: 'rgba(15, 23, 42, 0.8)',
          border: '1px solid var(--border)',
          borderRadius: '18px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.9rem',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981' }}>
              <Target size={20} />
              <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#f8fafc' }}>ATS Job Description Matcher</h3>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
            {Object.keys(ROLE_PRESETS).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setJdText(ROLE_PRESETS[role])}
                style={{
                  fontSize: '0.73rem',
                  padding: '0.3rem 0.6rem',
                  borderRadius: '8px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  color: '#cbd5e1',
                  cursor: 'pointer',
                }}
              >
                {role}
              </button>
            ))}
          </div>

          <textarea
            rows={4}
            value={jdText}
            onChange={(e) => setJdText(e.target.value)}
            aria-label="Paste Job Description"
            placeholder="Paste any Job Description here..."
            style={{
              width: '100%',
              padding: '0.75rem',
              borderRadius: '10px',
              background: '#020617',
              border: '1px solid rgba(255,255,255,0.12)',
              color: '#e2e8f0',
              fontSize: '0.84rem',
              resize: 'vertical',
            }}
          />

          <button type="button" onClick={runATSMatch} className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer' }}>
            <Sparkles size={16} /> Analyze ATS Match &amp; Interview Readiness
          </button>

          {atsResult && (
            <div style={{
              background: 'rgba(2, 6, 23, 0.85)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              borderRadius: '12px',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.65rem',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>ATS Match Score</span>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#10b981' }}>{atsResult.matchPct}%</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>Interview Readiness</span>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#38bdf8' }}>{atsResult.readiness}/100</div>
                </div>
              </div>

              <div style={{ fontSize: '0.8rem', color: atsResult.missing.length ? '#fbbf24' : '#34d399', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                {atsResult.missing.length ? <AlertTriangle size={14} /> : <CheckCircle2 size={14} />}
                {atsResult.missing.length
                  ? `Missing/Bonus Skills Detected: ${atsResult.missing.join(', ')}`
                  : 'Zero critical skill gaps detected for this role.'}
              </div>

              <ul style={{ margin: 0, paddingLeft: '1.1rem', fontSize: '0.78rem', color: '#cbd5e1', lineHeight: 1.5 }}>
                {atsResult.suggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
