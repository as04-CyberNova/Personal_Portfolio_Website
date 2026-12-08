const STORAGE_KEY = 'as_portfolio_analytics_v2';

const DEFAULT_STATE = {
  pageViews: 1,
  resumeDownloads: 0,
  interviewClicks: 0,
  sqlQueriesRun: 0,
  atsScansRun: 0,
  projectViews: {
    apple: 0,
    hospital: 0,
    covid: 0,
  },
  recentEvents: [],
};

export function getAnalyticsState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_STATE));
      return DEFAULT_STATE;
    }
    return JSON.parse(raw);
  } catch {
    return DEFAULT_STATE;
  }
}

export function trackEvent(type, detail = '', projectId = null) {
  try {
    const state = getAnalyticsState();
    if (type === 'Resume Download') state.resumeDownloads += 1;
    if (type === 'Interview CTA') state.interviewClicks += 1;
    if (type === 'SQL Challenge') state.sqlQueriesRun += 1;
    if (type === 'ATS Matcher') state.atsScansRun += 1;
    if (projectId && state.projectViews[projectId] !== undefined) {
      state.projectViews[projectId] += 1;
    }

    const newEvent = {
      id: Date.now(),
      type,
      detail: detail || type,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    state.recentEvents = [newEvent, ...(state.recentEvents || [])].slice(0, 8);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    window.dispatchEvent(new CustomEvent('portfolio-analytics-updated', { detail: state }));
    return state;
  } catch {
    return DEFAULT_STATE;
  }
}
