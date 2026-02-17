import { useState } from 'react';
import './ReviewModal.css';

export default function ReviewModal({ decision, onSave, onClose }) {
  const [actualOutcome, setActualOutcome] = useState(decision.actualOutcome || '');
  const [resultStatus, setResultStatus] = useState(decision.resultStatus || 'correct');
  const [reflection, setReflection] = useState(decision.reflection || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ actualOutcome, resultStatus, reflection });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal review-modal" onClick={(e) => e.stopPropagation()}>
        <h2>Record Outcome</h2>
        <p className="review-decision-title">{decision.title}</p>
        {decision.expectedOutcome && (
          <p className="review-expected">
            Expected: {decision.expectedOutcome} ({decision.confidence}% confidence)
          </p>
        )}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Actual Outcome</label>
            <textarea
              value={actualOutcome}
              onChange={(e) => setActualOutcome(e.target.value)}
              placeholder="What actually happened?"
              rows={3}
            />
          </div>
          <div className="form-group">
            <label>Result</label>
            <select value={resultStatus} onChange={(e) => setResultStatus(e.target.value)}>
              <option value="correct">Correct</option>
              <option value="incorrect">Incorrect</option>
              <option value="partial">Partial</option>
            </select>
          </div>
          <div className="form-group">
            <label>Reflection</label>
            <textarea
              value={reflection}
              onChange={(e) => setReflection(e.target.value)}
              placeholder="What did you learn?"
              rows={3}
            />
          </div>
          <div className="form-actions">
            <button type="button" className="btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Outcome
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
