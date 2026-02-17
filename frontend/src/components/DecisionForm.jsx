import { useState, useEffect } from 'react';
import './DecisionForm.css';

const CATEGORIES = ['career', 'finance', 'personal', 'health', 'relationships', 'other'];

export default function DecisionForm({ decision, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: '',
    description: '',
    reasoning: '',
    category: 'other',
    expectedOutcome: '',
    confidence: 50,
    reviewDate: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (decision) {
      setForm({
        title: decision.title || '',
        description: decision.description || '',
        reasoning: decision.reasoning || '',
        category: decision.category || 'other',
        expectedOutcome: decision.expectedOutcome || '',
        confidence: decision.confidence ?? 50,
        reviewDate: decision.reviewDate
          ? new Date(decision.reviewDate).toISOString().slice(0, 10)
          : '',
      });
    }
  }, [decision]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({
      ...f,
      [name]: name === 'confidence' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    if (form.confidence < 0 || form.confidence > 100) {
      setError('Confidence must be between 0 and 100');
      return;
    }
    const data = {
      ...form,
      reviewDate: form.reviewDate ? new Date(form.reviewDate) : null,
    };
    onSave(data);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal decision-form-modal" onClick={(e) => e.stopPropagation()}>
        <h2>{decision ? 'Edit Decision' : 'New Decision'}</h2>
        <form onSubmit={handleSubmit}>
          {error && <div className="form-error">{error}</div>}
          <div className="form-row">
            <div className="form-group full">
              <label>Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="What decision did you make?"
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group full">
              <label>Description / Context</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Background and context..."
                rows={2}
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group full">
              <label>Reasoning</label>
              <textarea
                name="reasoning"
                value={form.reasoning}
                onChange={handleChange}
                placeholder="Why did you make this decision?"
                rows={2}
              />
            </div>
          </div>
          <div className="form-row two-cols">
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={form.category} onChange={handleChange}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Confidence (0-100%) *</label>
              <input
                type="number"
                name="confidence"
                value={form.confidence}
                onChange={handleChange}
                min={0}
                max={100}
                required
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group full">
              <label>Expected Outcome</label>
              <input
                name="expectedOutcome"
                value={form.expectedOutcome}
                onChange={handleChange}
                placeholder="What do you expect to happen?"
              />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Review Date</label>
              <input
                type="date"
                name="reviewDate"
                value={form.reviewDate}
                onChange={handleChange}
              />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-ghost" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {decision ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
