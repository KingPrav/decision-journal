import { useState, useEffect } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { analyticsApi } from '../api/api';
import './Analytics.css';

export default function Analytics() {
  const [summary, setSummary] = useState(null);
  const [trends, setTrends] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetch() {
      try {
        const [summaryData, trendsData, categoriesData] = await Promise.all([
          analyticsApi.getSummary(),
          analyticsApi.getTrends(),
          analyticsApi.getCategories(),
        ]);
        setSummary(summaryData);
        setTrends(trendsData);
        setCategories(categoriesData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetch();
  }, []);

  if (loading) {
    return <div className="page-loading">Loading analytics...</div>;
  }

  const chartColor = '#6366f1';
  const chartColor2 = '#22c55e';

  return (
    <div className="analytics-page">
      <header className="page-header">
        <h1>Analytics</h1>
        <p>Calibration insights and accuracy trends</p>
      </header>

      {summary && (
        <div className="analytics-summary">
          <div className="summary-card">
            <span className="summary-label">Accuracy vs Confidence</span>
            <div className="comparison-bars">
              <div className="bar-group">
                <span className="bar-label">Accuracy</span>
                <div className="bar-track">
                  <div
                    className="bar-fill accuracy"
                    style={{ width: `${summary.accuracy}%` }}
                  />
                </div>
                <span className="bar-value">{summary.accuracy}%</span>
              </div>
              <div className="bar-group">
                <span className="bar-label">Avg Confidence</span>
                <div className="bar-track">
                  <div
                    className="bar-fill confidence"
                    style={{ width: `${summary.avgConfidence}%` }}
                  />
                </div>
                <span className="bar-value">{summary.avgConfidence}%</span>
              </div>
            </div>
            <p className="calibration-note">
              {summary.calibrationStatus === 'well-calibrated' && (
                <>✓ Well calibrated — your confidence matches your accuracy.</>
              )}
              {summary.calibrationStatus === 'overconfident' && (
                <>↑ Overconfident — you're more confident than your accuracy suggests.</>
              )}
              {summary.calibrationStatus === 'underconfident' && (
                <>↓ Underconfident — your accuracy exceeds your stated confidence.</>
              )}
            </p>
          </div>
        </div>
      )}

      {trends.length > 0 && (
        <section className="chart-section">
          <h2>Monthly Trends</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    background: '#222228',
                    border: '1px solid #27272a',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#f4f4f5' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="accuracy"
                  name="Accuracy %"
                  stroke={chartColor2}
                  strokeWidth={2}
                  dot={{ fill: chartColor2 }}
                />
                <Line
                  type="monotone"
                  dataKey="avgConfidence"
                  name="Avg Confidence %"
                  stroke={chartColor}
                  strokeWidth={2}
                  dot={{ fill: chartColor }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {categories.length > 0 && (
        <section className="chart-section">
          <h2>Accuracy by Category</h2>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={categories} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                <XAxis dataKey="category" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} domain={[0, 100]} />
                <Tooltip
                  contentStyle={{
                    background: '#222228',
                    border: '1px solid #27272a',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="accuracy" name="Accuracy %" fill={chartColor} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {(!summary?.totalReviewed || summary.totalReviewed === 0) && (
        <div className="empty-analytics">
          <p>Record outcomes for your decisions to see analytics and calibration insights.</p>
        </div>
      )}
    </div>
  );
}
