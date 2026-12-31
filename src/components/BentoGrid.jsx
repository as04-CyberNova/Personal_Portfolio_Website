import React, { useState, lazy, Suspense } from 'react';
import HireIn60Seconds from './HireIn60Seconds';
import InterviewModal from './InterviewModal';
import { trackEvent } from '../utils/analyticsTracker';

const AnalyticsDashboard = lazy(() => import('./AnalyticsDashboard'));
const ContactForm = lazy(() => import('./ContactForm'));
const AIAssistantAndATS = lazy(() => import('./AIAssistantAndATS'));
const SQLSandbox = lazy(() => import('./SQLSandbox'));
const CredibilitySection = lazy(() => import('./CredibilitySection'));
const VisitorAnalytics = lazy(() => import('./VisitorAnalytics'));

export default function BentoGrid() {
  const [projectFilter, setProjectFilter] = useState('all');
  const [interviewOpen, setInterviewOpen] = useState(false);

  // Projects data matching original files
  const projects = [
    {
      id: 'apple',
      title: 'Apple Retail Analytics Dashboard',
      tech: 'Tableau & Excel',
      techClass: 'filter-tab filter-py',
      tagClass: 'tag-tab',
      iconClass: 'fa-solid fa-table-columns',
      demo: 'Dashboard storytelling & analytical interpretation',
      problem: 'Apple retail stores lacked consolidated visibility into how trade-in promotions directly influenced accessory attachment rates and high-value product sales, leading to misaligned inventory.',
      dataset: 'Simulated transactional database of 300,000+ retail records containing product lines, discount codes, customer type markers, and trade-in valuations.',
      tools: ['Tableau', 'MS Excel', 'Power Query'],
      approach: 'Cleaned transaction logs using Power Query, verified database relationship integrity, created secondary classification metrics for trade-in cohorts, and designed dynamic dual-axis charts to trace seasonal purchase spikes.',
      kpis: [
        { val: '+34%', lbl: 'AOV Increase' },
        { val: '1.8x', lbl: 'Attachment Rate' },
        { val: '+12%', lbl: 'Revenue Lift' }
      ],
      lessons: 'Handled high record counts directly in Tableau; learned that caching strategies and pre-aggregating data in Excel significantly improves dashboard load times and visual transition responsiveness.',
      repoLink: 'https://github.com/as04-CyberNova/Tableau-BI-Dashboards',
      imgSrc: '/images/Screenshot_2026-06-03_001716.webp',
      insights: 'Trade-in cohorts drove 1.8x higher accessory attachment and +34% AOV during Q3–Q4 peaks.',
      recommendations: 'Bundle AppleCare & MagSafe accessories at trade-in checkout and pre-allocate Q4 store inventory.',
      businessImpact: '+34% AOV Increase, 1.8x Attachment Rate, +12% Projected Revenue Lift across 300K+ orders.'
    },
    {
      id: 'hospital',
      title: 'Hospital Patient Record Analysis Dashboard',
      tech: 'Tableau & SQL',
      techClass: 'filter-tab',
      tagClass: 'tag-tab',
      iconClass: 'fa-solid fa-table-columns',
      demo: 'Multi-table schema relational modeling',
      problem: 'Clinic operations managers struggled to isolate patient appointment cancellations by provider and department in real-time, resulting in unoptimized doctor schedules.',
      dataset: 'Fictional patient cohort transaction records spanning 2 years of admissions, clinical diagnosis codes, discharge states, and billing fees.',
      tools: ['Tableau', 'SQL Queries', 'Star Schema modeling'],
      approach: 'Constructed an optimized dimensional star schema, established custom query measures for admission rolling averages, and developed dynamic filter matrices to track department workload variations.',
      kpis: [
        { val: '-18%', lbl: 'No-Show Rate' },
        { val: '+22%', lbl: 'Staff Utilization' },
        { val: '14s', lbl: 'Report Load Speed' }
      ],
      lessons: 'Understood standard normalizations. Realized that computing heavy column metrics upstream in relational SQL tables is far faster than relying purely on client-side visual aggregations.',
      repoLink: 'https://github.com/as04-CyberNova/Power-BI-Analytics-Dashboards',
      imgSrc: '/images/Hospital_Patient_Record_Analysis_Dashboard.webp',
      insights: 'Cardiology and Orthopedics accounted for 62% of morning slot cancellations due to unconfirmed reminders.',
      recommendations: 'Automate 24-hour SMS confirmations for high-risk cohorts and rebalance provider afternoon blocks.',
      businessImpact: '-18% Patient No-Show Rate, +22% Staff Utilization, and 14ms Star Schema query speed.'
    },
    {
      id: 'covid',
      title: 'COVID-19 Analytics Dashboard',
      tech: 'Power BI, Excel & Python',
      techClass: 'filter-pbi filter-py',
      tagClass: 'tag-pbi',
      iconClass: 'fa-solid fa-chart-line',
      demo: 'Wrangling messy raw CSV records into normalized views',
      problem: 'Legacy COVID-19 dataset streams contained misaligned region entries, missing coordinate values, and duplicate case entries, skewing global infection trends.',
      dataset: 'Johns Hopkins University global vaccine, recovery, and death records containing millions of unstructured daily data arrays.',
      tools: ['Python', 'Pandas', 'NumPy', 'Power BI'],
      approach: 'Developed automated Python ETL cleaning scripts, replaced empty cells with regional median statistics, mapped coordinate ranges, and plotted dynamic spatial maps in Power BI.',
      kpis: [
        { val: '99.8%', lbl: 'Clean Data Accuracy' },
        { val: '80%', lbl: 'ETL Speed Boost' },
        { val: '1.2M', lbl: 'Cleaned Records' }
      ],
      lessons: 'Learned the importance of automation. Scripting Python routines to automatically filter data saves hours compared to manual spreadsheet cleans.',
      repoLink: 'https://github.com/as04-CyberNova/COVID-19-Data-Visualization',
      imgSrc: '/images/Covid19_Analysis_Dashboard.webp',
      insights: 'Automated median imputation & coordinate normalization eliminated 99.8% of regional reporting skew.',
      recommendations: 'Replace manual CSV cleaning with scheduled Python ETL jobs feeding Power BI incremental refresh.',
      businessImpact: '99.8% Clean Data Accuracy, 80% ETL Speed Boost, and 1.2M+ normalized records.'
    }
  ];

  const filteredProjects = projects.filter(p => {
    if (projectFilter === 'all') return true;
    return p.techClass.includes(`filter-${projectFilter}`);
  });

  return (
    <main>
      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-card-frame">
          <div className="hero-content">
            <p className="hero-label"><i className="fa-solid fa-database"></i> DATA ANALYST | BUSINESS ANALYST</p>
            
            <h1 className="hero-main-title">
              Abhyudaya <em>Sinha</em>
            </h1>
            <p className="hero-subtitle-p">Python &bull; SQL &bull; Power BI &bull; Tableau &bull; Data Science</p>
            
            <div className="hero-meta-info">
              <span className="meta-pill"><i className="fa-solid fa-graduation-cap"></i> B.Tech CSE (Data Science) Student</span>
              <span className="meta-pill open-to-work"><span className="h-dot"></span> Seeking Data / Business Analytics Internships</span>
              <span className="meta-pill location-pill"><i className="fa-solid fa-location-dot"></i> India &middot; Open to Remote</span>
            </div>
            
            <p className="hero-description">
              Translating complex datasets into actionable business intelligence. Specialized in clean SQL query architecture, automated Python pipelines, and dynamic interactive dashboard systems (Power BI & Tableau) to drive data-driven decision making.
            </p>
            
            <div className="hero-btns-grid">
              <a href="#projects" className="btn-primary"><i className="fa-solid fa-chart-line"></i> View Projects</a>
              <a href="AbhyudayaSinha Resume.pdf" download="Abhyudaya_Sinha_Resume.pdf" className="btn-secondary"><i className="fa-solid fa-file-pdf"></i> Download Resume</a>
              <a href="#contact" className="btn-secondary"><i className="fa-solid fa-envelope"></i> Contact Me</a>
              <a href="https://github.com/as04-CyberNova" target="_blank" rel="noopener noreferrer" className="btn-secondary"><i className="fab fa-github"></i> GitHub</a>
            </div>

            <div className="h-stats">
              <div className="hst"><span className="hst-n">300K<span>+</span></span><span className="hst-l">Records Processed</span></div>
              <div className="hst"><span className="hst-n">3<span>+</span></span><span className="hst-l">BI Dashboards Built</span></div>
              <div className="hst"><span className="hst-n">99.8<span>%</span></span><span className="hst-l">Data Cleaning Accuracy</span></div>
              <div className="hst"><span className="hst-n">14<span>+</span></span><span className="hst-l">GitHub Repositories</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Hire Me In 60 Seconds */}
      <HireIn60Seconds onScheduleClick={() => setInterviewOpen(true)} />
      <InterviewModal isOpen={interviewOpen} onClose={() => setInterviewOpen(false)} />

      {/* Recruiter Snapshot */}
      <section id="recruiter-snapshot">
        <div className="section-head">
          <p><i className="fa-solid fa-bolt"></i> FAST SUMMARY</p>
          <h2>Professional Snapshot</h2>
        </div>
        <div className="snapshot-grid">
          <div className="snapshot-card bento-item">
            <div className="snapshot-icon"><i className="fa-solid fa-bullseye"></i></div>
            <div className="snapshot-info">
              <h3>Role Target</h3>
              <p>Data / Business Analytics Intern</p>
            </div>
          </div>
          <div className="snapshot-card bento-item">
            <div className="snapshot-icon"><i className="fa-solid fa-screwdriver-wrench"></i></div>
            <div className="snapshot-info">
              <h3>Core Tech Stack</h3>
              <p>Python, SQL, Power BI, Tableau, Excel</p>
            </div>
          </div>
          <div className="snapshot-card bento-item">
            <div className="snapshot-icon"><i className="fa-solid fa-chart-pie"></i></div>
            <div className="snapshot-info">
              <h3>Focus Areas</h3>
              <p>Dashboards, BI Reporting, Data Wrangling</p>
            </div>
          </div>
          <div className="snapshot-card bento-item">
            <div className="snapshot-icon"><i className="fa-solid fa-briefcase"></i></div>
            <div className="snapshot-info">
              <h3>Experience</h3>
              <p>Data Intern at Codec Tech + Industry Simulations</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about">
        <div className="section-head">
          <p><i className="fa-solid fa-user"></i> PROFESSIONAL BRIEF</p>
          <h2>About Me</h2>
        </div>
        
        <div className="about-grid-container">
          <div className="about-card bento-item">
            <div className="about-content" style={{ maxWidth: '950px', margin: '0 auto' }}>
              <p className="about-body-text" style={{ fontSize: '1.05rem', lineHeight: '1.7', textAlign: 'center', maxWidth: '800px', margin: '0 auto 2.5rem' }}>
                I am a B.Tech CSE (Data Science) student focused on translating raw data streams into actionable business intelligence. Through academic studies, industry simulations, and hands-on internship projects at Codec Technologies, I build scalable data pipelines, clean messy datasets, and design executive dashboards that isolate bottlenecks and highlight growth.
              </p>
              
              <div className="about-competencies-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
                <div className="about-comp-card">
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-primary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><i className="fa-brands fa-python"></i> Data Pipeline Automation</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>Structuring clean, reusable Python code to automate ETL tasks. Proficient in NumPy and Pandas for data wrangling, handling missing values, profiling distributions, and preprocessing data for analytical modeling.</p>
                </div>
                
                <div className="about-comp-card">
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-primary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><i className="fa-solid fa-database"></i> Relational SQL Modeling</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>Querying large databases with complex SQL. Skilled in implementing window functions (ranking, partition cohorts), recursive CTEs, subqueries, and table joins to transform transactional data into structured reports.</p>
                </div>
                
                <div className="about-comp-card">
                  <h3 style={{ fontSize: '1.1rem', color: 'var(--accent-primary)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><i className="fa-solid fa-chart-column"></i> BI & KPI Visualization</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: '1.5' }}>Translating business requirements into dynamic visual stories in Tableau and Power BI. Experienced in custom DAX modeling, parameter-driven toggles, star-schema optimization, and operational dashboards.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="different-card bento-item">
            <h3 className="different-head">What Sets My Analytics Work Apart</h3>
            <div className="different-list">
              <div className="diff-item">
                <span className="diff-icon">📈</span>
                <div>
                  <div className="diff-h">Analyst Mindset, Business Impact</div>
                  <div className="diff-p">I bridge raw data and business logic—querying and cleaning to drive actual revenue and operational metrics.</div>
                </div>
              </div>
              <div className="diff-item">
                <span className="diff-icon">🛡️</span>
                <div>
                  <div className="diff-h">Relational Database Optimization</div>
                  <div className="diff-p">Writing clean, normalized SQL query architectures (CTEs, window functions) to prevent downstream reporting lag.</div>
                </div>
              </div>
              <div className="diff-item">
                <span className="diff-icon">🎨</span>
                <div>
                  <div className="diff-h">Executive Dashboard Design</div>
                  <div className="diff-p">Building high-contrast, premium, and accessible Tableau & Power BI dashboards that communicate stats clearly.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Telemetry & BI Analytics Section */}
      <section id="analytics" style={{ padding: '3rem 0' }}>
        <div className="section-head">
          <p><i className="fa-solid fa-chart-pie"></i> INTERACTIVE TELEMETRY</p>
          <h2>Live BI & Analytics Showcase</h2>
        </div>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading BI Telemetry...</div>}>
            <AnalyticsDashboard />
          </Suspense>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" style={{ padding: '3rem 0' }}>
        <div className="section-head">
          <p><i className="fa-solid fa-layer-group"></i> TECHNICAL MATRIX</p>
          <h2>Skills & Technologies</h2>
        </div>
        <div className="skills-grid-new">
          <div className="skills-card bento-item">
            <h3><i className="fa-solid fa-code"></i> Data Programming</h3>
            <div className="skills-list-tags">
              <span className="skill-pill">Python</span>
              <span className="skill-pill">Pandas</span>
              <span className="skill-pill">NumPy</span>
            </div>
          </div>
          <div className="skills-card bento-item">
            <h3><i className="fa-solid fa-database"></i> Databases & Querying</h3>
            <div className="skills-list-tags">
              <span className="skill-pill">SQL</span>
              <span className="skill-pill">MS SQL Server</span>
              <span className="skill-pill">Star Schema</span>
              <span className="skill-pill">ETL Pipelines</span>
            </div>
          </div>
          <div className="skills-card bento-item">
            <h3><i className="fa-solid fa-chart-column"></i> BI & Visualization</h3>
            <div className="skills-list-tags">
              <span className="skill-pill">Power BI</span>
              <span className="skill-pill">Tableau</span>
              <span className="skill-pill">MS Excel</span>
              <span className="skill-pill">Power Query</span>
              <span className="skill-pill">DAX</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Web Dev & Full Stack Projects Section */}
      <section id="web-projects" style={{ padding: '3rem 0', maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <div className="section-head">
          <p><i className="fa-solid fa-code"></i> WEB &amp; FULL STACK ENGINEERING</p>
          <h2>Featured Web Dev &amp; Full Stack Projects</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: '1.5rem' }}>
          {[
            {
              title: 'AI Mock Interview',
              tech: 'Full Stack • AI',
              desc: 'Interactive AI-powered mock interview platform for practicing technical and behavioral questions with real-time feedback.',
              repo: 'https://github.com/as04-CyberNova/AI_Mock_Interview',
            },
            {
              title: 'Rate My Chances',
              tech: 'Full Stack • Web App',
              desc: 'Data-driven web application evaluating admission and career readiness chances based on user profile inputs.',
              repo: 'https://github.com/as04-CyberNova/Rate_My_Chances',
            },
            {
              title: 'Student Portal Dashboard',
              tech: 'Frontend • Dashboard',
              desc: 'Comprehensive student portal interface with course tracking, attendance overview, and academic progress modules.',
              repo: 'https://github.com/as04-CyberNova/Student_Portal_Dashboard',
            },
            {
              title: 'Student Dashboard UI',
              tech: 'UI/UX • React / Web',
              desc: 'Modern, responsive student dashboard UI featuring clean card layouts, navigation, and schedule widgets.',
              repo: 'https://github.com/as04-CyberNova/Student_Dashboard_UI',
            },
            {
              title: 'Student Feedback Form',
              tech: 'Web App • Forms',
              desc: 'Structured student feedback collection app with validation, rating controls, and clean submission flow.',
              repo: 'https://github.com/as04-CyberNova/Student_Feedback_Form',
            },
            {
              title: 'Responsive Landing Page',
              tech: 'HTML • CSS • JS',
              desc: 'Mobile-first responsive landing page built with modern layout grids, smooth transitions, and clean typography.',
              repo: 'https://github.com/as04-CyberNova/Responsive_Landing_Page',
            },
            {
              title: 'Login Form Redesigned',
              tech: 'UI/UX • Modern Auth',
              desc: 'Sleek redesigned authentication interface featuring glassmorphic styling, input states, and responsive layout.',
              repo: 'https://github.com/as04-CyberNova/Login_Form_Redesigned',
            },
            {
              title: 'Login Form',
              tech: 'HTML • CSS • Auth UI',
              desc: 'Clean, accessible login form component with structured validation and minimalist styling.',
              repo: 'https://github.com/as04-CyberNova/Login_Form',
            },
          ].map((wp) => (
            <div
              key={wp.title}
              className="project-card bento-item"
              style={{
                padding: '1.75rem',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '1.1rem',
                background: 'rgba(15, 23, 42, 0.78)',
                border: '1px solid var(--border)',
                borderTop: '2px solid var(--accent-primary)',
                borderRadius: '16px',
              }}
            >
              <div>
                <span className="tag tag-tab" style={{ fontSize: '0.72rem' }}><i className="fa-solid fa-laptop-code"></i> {wp.tech}</span>
                <h3 style={{ margin: '0.85rem 0 0.5rem', fontSize: '1.1rem', fontWeight: 700, color: '#f8fafc', textTransform: 'none', letterSpacing: '-0.01em', lineHeight: 1.35 }}>{wp.title}</h3>
                <p style={{ fontSize: '0.84rem', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>{wp.desc}</p>
              </div>
              <a
                href={wp.repo}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  alignSelf: 'flex-start',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  background: 'rgba(99, 102, 241, 0.12)',
                  border: '1px solid rgba(99, 102, 241, 0.35)',
                  color: '#c7d2fe',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                <i className="fab fa-github"></i> View Repository
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Case Studies / Projects Section */}
      <section id="projects" style={{ padding: '3rem 0' }}>
        <div className="section-head">
          <p><i className="fa-solid fa-chart-line"></i> CASE STUDY SHOWCASE</p>
          <h2>Featured Data Analytics Projects</h2>
          <div className="hud-filter-controls">
            <button className={`filter-btn ${projectFilter === 'all' ? 'active' : ''}`} onClick={() => setProjectFilter('all')}>ALL</button>
            <button className={`filter-btn ${projectFilter === 'pbi' ? 'active' : ''}`} onClick={() => setProjectFilter('pbi')}>POWER BI</button>
            <button className={`filter-btn ${projectFilter === 'tab' ? 'active' : ''}`} onClick={() => setProjectFilter('tab')}>TABLEAU</button>
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card bento-item">
              <div className="project-image-placeholder">
                <img src={project.imgSrc} alt={project.title} loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div className="proj-card-body" style={{ padding: '1.5rem' }}>
                <span className={`tag ${project.tagClass || 'tag-tab'}`}><i className={project.iconClass}></i> {project.tech}</span>
                <h3 style={{ margin: '0.8rem 0 0.4rem', fontSize: '1.25rem' }}>{project.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>{project.demo}</p>
                <details className="case-study-details" onToggle={(e) => { if (e.currentTarget.open) trackEvent('Case Study', `Viewed ${project.title}`, project.id); }}>
                  <summary className="case-study-trigger" style={{ cursor: 'pointer', outline: 'none', color: 'var(--accent-primary)', fontSize: '0.85rem', fontWeight: 'bold' }}>
                    VIEW BUSINESS CASE STUDY
                  </summary>
                  <div className="case-study-content" style={{ marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    <p style={{ fontSize: '0.84rem', lineHeight: '1.5', margin: 0 }}><strong>Problem:</strong> {project.problem}</p>
                    <p style={{ fontSize: '0.84rem', lineHeight: '1.5', margin: 0 }}><strong>Dataset:</strong> {project.dataset}</p>
                    <p style={{ fontSize: '0.84rem', lineHeight: '1.5', margin: 0 }}><strong>Analysis Process:</strong> {project.approach}</p>
                    <p style={{ fontSize: '0.84rem', lineHeight: '1.5', margin: 0 }}><strong>Insights:</strong> {project.insights}</p>
                    <p style={{ fontSize: '0.84rem', lineHeight: '1.5', margin: 0 }}><strong>Recommendations:</strong> {project.recommendations}</p>
                    <p style={{ fontSize: '0.84rem', lineHeight: '1.5', margin: 0, color: '#34d399' }}><strong>Business Impact:</strong> {project.businessImpact}</p>
                    <div className="kpi-cards-grid" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                      {project.kpis.map((kpi, idx) => (
                        <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.6rem', flex: 1, textAlign: 'center' }}>
                          <span style={{ display: 'block', fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{kpi.val}</span>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{kpi.lbl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </details>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive SQL Sandbox, AI Assistant & ATS Matcher, Credibility, Visitor Analytics */}
      <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading Interactive Modules...</div>}>
        <SQLSandbox />
        <AIAssistantAndATS />
        <CredibilitySection />
        <VisitorAnalytics />
      </Suspense>

      {/* Contact Section */}
      <section id="contact" style={{ padding: '4rem 0' }}>
        <div className="section-head">
          <p><i className="fa-solid fa-envelope"></i> GET IN TOUCH</p>
          <h2>Initiate Collaboration</h2>
        </div>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <Suspense fallback={<div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading Contact Form...</div>}>
            <ContactForm />
          </Suspense>
        </div>
      </section>
    </main>
  );
}

