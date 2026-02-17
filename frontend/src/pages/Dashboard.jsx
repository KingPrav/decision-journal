import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { analyticsApi, decisionsApi } from '../api/api';
import './Dashboard.css';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [recentDecisions, setRecentDecisions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      try {
        const [summaryData, decisionsData] = await Promise.all([
          analyticsApi.getSummary(),
          decisionsApi.getAll(),
        ]);
        setSummary(summaryData);
        setRecentDecisions(decisionsData.slice(0, 5));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetch();
  }, []);

  if (loading) {
    return <div className="page-loading">Loading dashboard...</div>;
  }

  const statusColor = (status) => {
    if (status === 'correct') return 'status-correct';
    if (status === 'incorrect') return 'status-incorrect';
    if (status === 'partial') return 'status-partial';
    return 'status-pending';
  };

  return (
    <div className="dashboard">
      <header className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of your decision tracking</p>
      </header>

      {summary && (
        <div className="stats-grid">
          <div className="stat-card">
            <span className="stat-label">Total Decisions</span>
            <span className="stat-value">{summary.totalDecisions}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Reviewed</span>
            <span className="stat-value">{summary.totalReviewed}</span>
          </div>
          <div className="stat-card highlight">
            <span className="stat-label">Accuracy</span>
            <span className="stat-value">{summary.accuracy}%</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Avg Confidence</span>
            <span className="stat-value">{summary.avgConfidence}%</span>
          </div>
          <div className="stat-card calibration">
            <span className="stat-label">Calibration</span>
            <span className={`stat-value ${summary.calibrationStatus}`}>
              {summary.calibrationStatus.replace('-', ' ')}
            </span>
            <span className="stat-sublabel">
              Gap: {summary.calibrationGap > 0 ? '+' : ''}{summary.calibrationGap}%
            </span>
          </div>
        </div>
      )}

      <section className="recent-section">
        <div className="section-header">
          <h2>Recent Decisions</h2>
          <Link to="/decisions" className="link-btn">View all</Link>
        </div>
        {recentDecisions.length === 0 ? (
          <div className="empty-state">
            <p>No decisions yet. <Link to="/decisions">Create your first decision</Link></p>
          </div>
        ) : (
          <div className="decisions-list">
            {recentDecisions.map((d) => (
              <Link to={`/decisions`} key={d._id} className="decision-item">
                <div className="decision-item-main">
                  <span className="decision-title">{d.title}</span>
                  <span className={`decision-status ${statusColor(d.resultStatus)}`}>
                    {d.resultStatus}
                  </span>
                </div>
                <div className="decision-item-meta">
                  <span>{d.category}</span>
                  <span>{d.confidence}% confidence</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
