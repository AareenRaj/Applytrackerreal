import { useState } from 'react';
import { STATUSES } from '../constants.js';

export default function ApplicationItem({ application, onStatusChange, onSave, onDelete }) {
  const { _id, company, role, status, appliedOn, notes } = application;
  const [draft, setDraft] = useState(null); // null means "not editing"

  const change = (e) => setDraft({ ...draft, [e.target.name]: e.target.value });

  async function save(e) {
    e.preventDefault();
    if (await onSave(_id, draft)) setDraft(null);
  }

  function confirmDelete() {
    if (window.confirm(`Delete ${company}?`)) onDelete(_id);
  }

  if (draft) {
    return (
      <li className={status}>
        <form onSubmit={save} style={{ flex: 1 }}>
          <label>Company<input name="company" value={draft.company} onChange={change} required maxLength={80} /></label>
          <label>Role<input name="role" value={draft.role} onChange={change} required maxLength={80} /></label>
          <label className="wide">Notes<input name="notes" value={draft.notes} onChange={change} maxLength={500} /></label>
          <button>Save</button>
          <button type="button" className="quiet" onClick={() => setDraft(null)}>Cancel</button>
        </form>
      </li>
    );
  }

  return (
    <li className={status}>
      <div>
        <strong>{role}</strong> at {company}
        <small>Applied {new Date(appliedOn).toLocaleDateString()}</small>
        {notes && <small>{notes}</small>}
      </div>
      <select aria-label={`Status for ${company}`} value={status} onChange={(e) => onStatusChange(_id, e.target.value)}>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <button className="quiet" onClick={() => setDraft({ company, role, notes })}>Edit</button>
      <button className="quiet" onClick={confirmDelete}>Delete</button>
    </li>
  );
}
