import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle2 } from 'lucide-react';

export default function InterviewModal({ isOpen, onClose }) {
  const [slot, setSlot] = useState('Tomorrow • 11:00 AM IST (15-min Intro)');
  const [role, setRole] = useState('Data Analyst');
  const [recruiterEmail, setRecruiterEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const slots = [
    'Tomorrow • 11:00 AM IST (15-min Intro)',
    'Tomorrow • 4:00 PM IST (30-min Technical)',
    'This Week • Flexible Remote Slot',
  ];

  const handleConfirm = (e) => {
    e.preventDefault();
    setSubmitted(true);
    const subject = encodeURIComponent(`Interview Invite: ${role} — Abhyudaya Sinha`);
    const body = encodeURIComponent(
      `Hi Abhyudaya,\n\nWe would like to schedule a ${slot} for the ${role} role.\nRecruiter Email: ${recruiterEmail}\n\nBest regards,`
    );
    setTimeout(() => {
      window.location.href = `mailto:abhyudayasinha04@gmail.com?subject=${subject}&body=${body}`;
    }, 600);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Schedule Interview"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'rgba(2, 6, 23, 0.8)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1rem',
      }}
    >
      <div style={{
        width: '100%',
        maxWidth: '460px',
        background: '#0f172a',
        border: '1px solid rgba(99, 102, 241, 0.35)',
        borderRadius: '20px',
        padding: '1.75rem',
        color: '#f8fafc',
        position: 'relative',
      }}>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            background: 'rgba(255,255,255,0.06)',
            border: 'none',
            borderRadius: '8px',
            color: '#94a3b8',
            padding: '0.4rem',
            cursor: 'pointer',
          }}
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <CheckCircle2 size={44} color="#10b981" style={{ margin: '0 auto 0.75rem' }} />
            <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem' }}>Interview Request Ready</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: '1rem' }}>
              Opening your email client with pre-filled details for <strong>{slot}</strong>.
            </p>
            <button type="button" onClick={() => { setSubmitted(false); onClose(); }} className="btn-primary">
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleConfirm} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#38bdf8' }}>
              <Calendar size={20} />
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Schedule an Interview</h3>
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: '#94a3b8' }}>
              Pick a preferred slot. Instant calendar/email confirmation.
            </p>

            <div>
              <label htmlFor="interview-role" style={{ display: 'block', fontSize: '0.8rem', color: '#cbd5e1', marginBottom: '0.35rem' }}>
                Target Role
              </label>
              <select
                id="interview-role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', background: '#020617', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}
              >
                <option>Data Analyst</option>
                <option>Business Analyst</option>
                <option>BI Analyst</option>
                <option>SQL Analyst</option>
                <option>Power BI Developer</option>
              </select>
            </div>

            <div>
              <span style={{ display: 'block', fontSize: '0.8rem', color: '#cbd5e1', marginBottom: '0.35rem' }}>
                Preferred Slot
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {slots.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSlot(s)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.6rem 0.8rem',
                      borderRadius: '10px',
                      border: slot === s ? '1px solid #6366f1' : '1px solid rgba(255,255,255,0.08)',
                      background: slot === s ? 'rgba(99, 102, 241, 0.16)' : 'rgba(255,255,255,0.02)',
                      color: '#e2e8f0',
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                      textAlign: 'left',
                    }}
                  >
                    <Clock size={14} color="#38bdf8" /> {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="recruiter-email" style={{ display: 'block', fontSize: '0.8rem', color: '#cbd5e1', marginBottom: '0.35rem' }}>
                Your Work Email
              </label>
              <input
                id="recruiter-email"
                type="email"
                required
                placeholder="recruiter@company.com"
                value={recruiterEmail}
                onChange={(e) => setRecruiterEmail(e.target.value)}
                style={{ width: '100%', padding: '0.65rem', borderRadius: '10px', background: '#020617', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '0.25rem', cursor: 'pointer' }}>
              Confirm &amp; Send Invite
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
