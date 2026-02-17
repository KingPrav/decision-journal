import { useState, useEffect } from 'react';
import { decisionsApi } from '../api/api';
import DecisionForm from '../components/DecisionForm';
import ReviewModal from '../components/ReviewModal';
import './Decisions.css';

const CATEGORIES = ['career', 'finance', 'personal', 'health', 'relationships', 'other'];

export default function Decisions() {
  const [decisions, setDecisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingDecision, setEditingDecision] = useState(null);
  const [reviewingDecision, setReviewingDecision] = useState(null);
  const [filter, setFilter] = useState({ category: '', resultStatus: '' });

  const fetchDecisions = async () => {
    try {
      const params = {};
      if (filter.category) params.category = filter.category;
      if (filter.resultStatus) params.resultStatus = filter.resultStatus;
      const data = await decisionsApi.getAll(params);
      setDecisions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchDecisions();
  }, [filter.category, filter.resultStatus]);

  const handleCreate = async (data) => {
    await decisionsApi.create(data);
    setShowForm(false);
    fetchDecisions();
  };

  const handleUpdate = async (id, data) => {
    await decisionsApi.update(id, data);
    setEditingDecision(null);
    fetchDecisions();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this decision?')) return;
    await decisionsApi.delete(id);
    fetchDecisions();
  };

  const handleReview = async (id, data) => {
    await decisionsApi.review(id, data);
    setReviewingDecision(null);
    fetchDecisions();
  };

  const statusColor = (status) => {
    if (status === 'correct') return 'status-correct';
    if (status === 'incorrect') return 'status-incorrect';
    if (status === 'partial') return 'status-partial';
    return 'status-pending';
  };

  return (
    <div className="decisions-page">
      <header className="page-header">
        <div>
          <h1>Decisions</h1>
          <p>Track your predictions and outcomes</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          + New Decision
        </button>
      </header>

      <div className="filters">
        <select
          value={filter.category}
          onChange={(e) => setFilter((f) => ({ ...f, category: e.target.value }))}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          value={filter.resultStatus}
          onChange={(e) => setFilter((f) => ({ ...f, resultStatus: e.target.value }))}
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="correct">Correct</option>
          <option value="incorrect">Incorrect</option>
          <option value="partial">Partial</option>
        </select>
      </div>

      {showForm && (
        <DecisionForm
          onSave={handleCreate}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingDecision && (
        <DecisionForm
          decision={editingDecision}
          onSave={(data) => handleUpdate(editingDecision._id, data)}
          onCancel={() => setEditingDecision(null)}
        />
      )}

      {reviewingDecision && (
        <ReviewModal
          decision={reviewingDecision}
          onSave={(data) => handleReview(reviewingDecision._id, data)}
          onClose={() => setReviewingDecision(null)}
        />
      )}

      {loading ? (
        <div className="page-loading">Loading decisions...</div>
      ) : decisions.length === 0 ? (
        <div className="empty-state">
          <p>No decisions yet. Create your first decision to start tracking.</p>
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            Create Decision
          </button>
        </div>
      ) : (
        <div className="decisions-grid">
          {decisions.map((d) => (
            <div key={d._id} className="decision-card">
              <div className="decision-card-header">
                <h3>{d.title}</h3>
                <span className={`badge ${statusColor(d.resultStatus)}`}>{d.resultStatus}</span>
              </div>
              {d.description && <p className="decision-desc">{d.description}</p>}
              <div className="decision-meta">
                <span>{d.category}</span>
                <span>{d.confidence}% confidence</span>
                {d.reviewDate && (
                  <span>Review: {new Date(d.reviewDate).toLocaleDateString()}</span>
                )}
              </div>
              <div className="decision-actions">
                {d.resultStatus === 'pending' && (
                  <button
                    className="btn-sm btn-accent"
                    onClick={() => setReviewingDecision(d)}
                  >
                    Add outcome
                  </button>
                )}
                <button
                  className="btn-sm btn-ghost"
                  onClick={() => setEditingDecision(d)}
                >
                  Edit
                </button>
                <button
                  className="btn-sm btn-ghost btn-danger"
                  onClick={() => handleDelete(d._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
