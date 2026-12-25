import { STATUSES } from '../constants.js';

export default function ApplicationItem({ application, onStatusChange, onDelete }) {
  const { _id, company, role, status, appliedOn, notes } = application;

  function confirmDelete() {
    if (window.confirm(`Delete ${company}?`)) onDelete(_id);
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
      <button className="quiet" onClick={confirmDelete}>Delete</button>
    </li>
  );
}
