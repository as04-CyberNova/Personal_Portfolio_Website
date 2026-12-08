import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, FileDown, Eye, Terminal } from 'lucide-react';
import { getAnalyticsState } from '../utils/analyticsTracker';

export default function VisitorAnalytics() {
  const [stats, setStats] = useState(() => getAnalyticsState());

  useEffect(() => {
    const handler = (e) => setStats(e.detail);
    window.addEventListener('portfolio-analytics-updated', handler);
    return () => window.removeEventListener('portfolio-analytics-updated', handler);
  }, []);

  const popularityData = [
    { name: 'Apple Retail', views: stats.projectViews.apple },
    { name: 'Hospital SQL', views: stats.projectViews.hospital },
    { name: 'COVID-19 ETL', views: stats.projectViews.covid },
  ];

  return (
    <section id="visitor-analytics" style={{ margin: '3rem auto', maxWidth: '1200px', width: '100%' }}>
      <div style={{ marginBottom: '1.25rem' }}>
        <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#38bdf8' }}>
          Live Telemetry
        </span>
        <h2 style={{ fontSize: '1.85rem', fontWeight: 800, margin: '0.25rem 0', color: '#f8fafc', fontFamily: 'var(--font-heading)' }}>
          Recruiter &amp; Visitor Journey Analytics
        </h2>
      </div>

      <div style={{
        background: 'rgba(15, 23, 42, 0.8)',
        border: '1px solid var(--border)',
        borderRadius: '18px',
        padding: '1.5rem',
      }}>
        {/* Top Counters */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: '0.9rem', marginBottom: '1.5rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.9rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: '#94a3b8' }}>
              <FileDown size={14} color="#10b981" /> Resume Downloads
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f8fafc', marginTop: '0.25rem' }}>{stats.resumeDownloads}</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.9rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: '#94a3b8' }}>
              <Terminal size={14} color="#38bdf8" /> SQL Queries Run
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f8fafc', marginTop: '0.25rem' }}>{stats.sqlQueriesRun}</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.9rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: '#94a3b8' }}>
              <Activity size={14} color="#a855f7" /> ATS Scans Run
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f8fafc', marginTop: '0.25rem' }}>{stats.atsScansRun}</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '0.9rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: '#94a3b8' }}>
              <Eye size={14} color="#f59e0b" /> Interview Clicks
            </div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#f8fafc', marginTop: '0.25rem' }}>{stats.interviewClicks}</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
          {/* Project Popularity Chart */}
          <div style={{ background: '#020617', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 style={{ margin: '0 0 0.75rem', fontSize: '0.95rem', color: '#e2e8f0' }}>Project Case Study Popularity</h3>
            <div style={{ width: '100%', height: 180 }}>
              <ResponsiveContainer>
                <BarChart data={popularityData}>
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }} />
                  <Bar dataKey="views" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Live Recruiter Event Feed */}
          <div style={{ background: '#020617', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <h3 style={{ margin: '0 0 0.75rem', fontSize: '0.95rem', color: '#e2e8f0' }}>Recent Recruiter Interactions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {stats.recentEvents.length === 0 ? (
                <div style={{ fontSize: '0.82rem', color: '#64748b', padding: '1rem 0' }}>
                  No interactions recorded in this session yet. Click Resume, run a SQL query, or scan a JD above to see live telemetry.
                </div>
              ) : (
                stats.recentEvents.slice(0, 5).map((ev) => (
                  <div key={ev.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', paddingBottom: '0.45rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <div>
                      <span style={{ color: '#38bdf8', fontWeight: 600 }}>{ev.type}:</span>{' '}
                      <span style={{ color: '#cbd5e1' }}>{ev.detail}</span>
                    </div>
                    <span style={{ color: '#64748b', fontSize: '0.72rem' }}>{ev.time}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
