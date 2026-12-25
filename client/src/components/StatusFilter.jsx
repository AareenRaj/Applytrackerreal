import { STATUSES } from '../constants.js';

export default function StatusFilter({ applications, selected, onSelect }) {
  const countFor = (status) =>
    status === 'All' ? applications.length : applications.filter((a) => a.status === status).length;

  return (
    <nav>
      {['All', ...STATUSES].map((status) => (
        <button key={status} aria-pressed={selected === status} onClick={() => onSelect(status)}>
          {status} ({countFor(status)})
        </button>
      ))}
    </nav>
  );
}
