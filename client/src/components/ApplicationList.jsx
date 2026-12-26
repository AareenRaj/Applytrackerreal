import ApplicationItem from './ApplicationItem.jsx';

export default function ApplicationList({ applications, onStatusChange, onSave, onDelete }) {
  if (!applications.length) return <p>No applications here yet.</p>;

  return (
    <ul>
      {applications.map((application) => (
        <ApplicationItem
          key={application._id}
          application={application}
          onStatusChange={onStatusChange}
          onSave={onSave}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
