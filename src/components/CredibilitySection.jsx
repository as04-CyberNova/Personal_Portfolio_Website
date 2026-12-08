import React from 'react';
import { Award, Trophy, Briefcase, GitBranch } from 'lucide-react';

const CERTIFICATIONS = [
  { title: 'Google Data Analytics Professional', issuer: 'Coursera / Google', year: '2025' },
  { title: 'Microsoft Power BI Data Analyst (PL-300 Prep)', issuer: 'Microsoft Learn', year: '2025' },
  { title: 'SQL & Relational Database Modeling', issuer: 'HackerRank / Kaggle', year: '2024' },
  { title: 'Python for Data Science & ETL', issuer: 'IBM / Cognitive Class', year: '2024' },
];

const ACHIEVEMENTS = [
  { metric: '1.2M+ Rows', label: 'Automated Python ETL Pipeline with 99.8% accuracy' },
  { metric: '+34% AOV', label: 'Uncovered trade-in bundle lift across 300K+ retail orders' },
  { metric: '14ms Query', label: 'Star Schema SQL optimization for hospital telemetry' },
];

const EXPERIENCE_HIGHLIGHTS = [
  {
    title: 'Data Analytics Intern — Codec Technologies',
    detail: 'Built automated Python ETL cleaning scripts, relational SQL queries, and interactive BI dashboards.',
  },
  {
    title: 'B.Tech CSE (Data Science)',
    detail: 'Focused on relational database modeling, statistical analysis, and executive KPI visualization.',
  },
];

export default function CredibilitySection() {
  return (
    <section id="credibility" style={{ margin: '3rem auto', maxWidth: '1200px', width: '100%' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8' }}>
          Verified Proof &amp; Social Trust
        </span>
        <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0.25rem 0', color: '#f8fafc', fontFamily: 'var(--font-heading)' }}>
          Certifications, Achievements &amp; GitHub Insights
        </h2>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '1.25rem' }}>
        {/* Certifications */}
        <div style={{ background: 'rgba(15, 23, 42, 0.8)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#10b981', marginBottom: '1rem' }}>
            <Award size={20} />
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#f8fafc' }}>Certifications</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {CERTIFICATIONS.map((c) => (
              <div key={c.title} style={{ paddingBottom: '0.65rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: '#e2e8f0' }}>{c.title}</div>
                <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{c.issuer} • {c.year}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div style={{ background: 'rgba(15, 23, 42, 0.8)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.4rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#f59e0b', marginBottom: '1rem' }}>
            <Trophy size={20} />
            <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#f8fafc' }}>Key Achievements</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {ACHIEVEMENTS.map((a) => (
              <div key={a.metric} style={{ background: 'rgba(255,255,255,0.03)', padding: '0.75rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#38bdf8' }}>{a.metric}</div>
                <div style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>{a.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* GitHub & Testimonials */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ background: 'rgba(15, 23, 42, 0.8)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#a855f7', marginBottom: '0.85rem' }}>
              <GitBranch size={20} />
              <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#f8fafc' }}>GitHub Contribution Insights</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', textAlign: 'center' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.6rem', borderRadius: '10px' }}>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#f8fafc' }}>14+</div>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Repositories</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.6rem', borderRadius: '10px' }}>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#f8fafc' }}>3+</div>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>BI Dashboards</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.6rem', borderRadius: '10px' }}>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#f8fafc' }}>SQL/Py</div>
                <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Core Stack</div>
              </div>
            </div>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.8)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38bdf8', marginBottom: '0.85rem' }}>
              <Briefcase size={18} />
              <h3 style={{ margin: 0, fontSize: '1.1rem', color: '#f8fafc' }}>Experience &amp; Education</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {EXPERIENCE_HIGHLIGHTS.map((item) => (
                <div key={item.title} style={{ fontSize: '0.82rem', color: '#cbd5e1', lineHeight: 1.45, paddingBottom: '0.55rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <div style={{ fontWeight: 600, color: '#e2e8f0', marginBottom: '0.2rem' }}>{item.title}</div>
                  <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
