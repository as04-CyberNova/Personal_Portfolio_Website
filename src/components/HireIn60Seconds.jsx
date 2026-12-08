import React from 'react';
import { Briefcase, Database, BarChart2, Award, TrendingUp, Calendar, FileDown, Mail } from 'lucide-react';
import { trackEvent } from '../utils/analyticsTracker';

const KPI_CARDS = [
  {
    icon: Briefcase,
    value: '3+ End-to-End',
    label: 'Projects Completed',
    sub: 'Retail, Healthcare & Global ETL',
    color: '#6366f1',
  },
  {
    icon: Database,
    value: 'Star Schema & CTEs',
    label: 'SQL Expertise',
    sub: 'Window Functions, Joins, Indexing',
    color: '#06b6d4',
  },
  {
    icon: BarChart2,
    value: '3+ Executive BI',
    label: 'Dashboards Built',
    sub: 'Power BI & Tableau Production',
    color: '#a855f7',
  },
  {
    icon: Award,
    value: 'B.Tech CSE (DS)',
    label: 'Education',
    sub: 'Data Science & Analytics Focus',
    color: '#10b981',
  },
  {
    icon: TrendingUp,
    value: '1.5M+ Rows',
    label: 'Data Processed',
    sub: '300K+ Retail • 1.2M+ COVID ETL',
    color: '#f59e0b',
  },
];

export default function HireIn60Seconds({ onScheduleClick }) {
  return (
    <section
      id="hire-60s"
      aria-label="Hire Me In 60 Seconds"
      style={{
        margin: '1.5rem auto 2.5rem',
        maxWidth: '1200px',
        width: '100%',
        padding: '1.75rem',
        borderRadius: '20px',
        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.92), rgba(10, 15, 30, 0.96))',
        border: '1px solid rgba(99, 102, 241, 0.28)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.35)',
        backdropFilter: 'blur(16px)',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.75rem',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#38bdf8',
            background: 'rgba(56, 189, 248, 0.1)',
            padding: '0.3rem 0.75rem',
            borderRadius: '999px',
            border: '1px solid rgba(56, 189, 248, 0.25)',
            marginBottom: '0.5rem',
          }}>
            ⚡ Recruiter Fast-Track
          </span>
          <h2 style={{ fontSize: '1.55rem', fontWeight: 800, margin: 0, color: '#f8fafc', fontFamily: 'var(--font-heading)' }}>
            Hire Me In 60 Seconds
          </h2>
          <p style={{ margin: '0.35rem 0 0', color: '#94a3b8', fontSize: '0.92rem' }}>
            Immediate value for <strong style={{ color: '#e2e8f0' }}>Data Analyst, Business Analyst, BI &amp; Power BI Developer</strong> roles — proven 1.5M+ row ETL &amp; executive KPI delivery.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
          <a
            href="AbhyudayaSinha Resume.pdf"
            download="Abhyudaya_Sinha_Resume.pdf"
            onClick={() => trackEvent('Resume Download', 'Hire-60s Resume Download')}
            className="btn-primary"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.6rem 1rem', fontSize: '0.85rem' }}
          >
            <FileDown size={16} /> Resume PDF
          </a>
          <button
            type="button"
            onClick={() => {
              trackEvent('Interview CTA', 'Opened 15-min Interview Scheduler');
              onScheduleClick();
            }}
            className="btn-secondary"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.6rem 1rem',
              fontSize: '0.85rem',
              cursor: 'pointer',
              background: 'rgba(16, 185, 129, 0.14)',
              borderColor: 'rgba(16, 185, 129, 0.4)',
              color: '#34d399',
            }}
          >
            <Calendar size={16} /> Schedule Interview
          </button>
          <a
            href="https://www.linkedin.com/in/abhyudaya-sinha-7035a8373"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            aria-label="LinkedIn Profile"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.6rem 0.85rem', fontSize: '0.85rem' }}
          >
            <i className="fab fa-linkedin"></i> LinkedIn
          </a>
          <a
            href="https://github.com/as04-CyberNova"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            aria-label="GitHub Profile"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.6rem 0.85rem', fontSize: '0.85rem' }}
          >
            <i className="fab fa-github"></i> GitHub
          </a>
          <a
            href="mailto:abhyudayasinha04@gmail.com?subject=Interview%20Request%20-%20Data%20Analyst%20Role"
            className="btn-secondary"
            aria-label="Email Abhyudaya"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.6rem 0.85rem', fontSize: '0.85rem' }}
          >
            <Mail size={16} /> Email
          </a>
        </div>
      </div>

      {/* 5 KPI Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
        gap: '0.9rem',
      }}>
        {KPI_CARDS.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '14px',
                padding: '1rem',
                transition: 'transform 0.2s ease, border-color 0.2s ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem', color: kpi.color }}>
                <Icon size={18} />
                <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8' }}>
                  {kpi.label}
                </span>
              </div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#f8fafc', marginBottom: '0.2rem' }}>
                {kpi.value}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                {kpi.sub}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
