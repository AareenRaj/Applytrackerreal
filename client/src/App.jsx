import { useState } from 'react';
import ApplicationForm from './components/ApplicationForm.jsx';
import ApplicationList from './components/ApplicationList.jsx';
import StatusFilter from './components/StatusFilter.jsx';
import { useApplications } from './hooks/useApplications.js';

export default function App() {
  const { applications, error, loading, addApplication, changeStatus, editApplication, deleteApplication } = useApplications();
  const [filter, setFilter] = useState('All');

  const visible = filter === 'All' ? applications : applications.filter((a) => a.status === filter);

  return (
    <main>
      <h1>ApplyPilot</h1>
      <p>Keep track of every job you apply for.</p>
      <ApplicationForm onAdd={addApplication} />
      {error && <p role="alert">{error}</p>}
      <StatusFilter applications={applications} selected={filter} onSelect={setFilter} />
      {loading ? <p>Loading…</p> : (
        <ApplicationList applications={visible} onStatusChange={changeStatus} onSave={editApplication} onDelete={deleteApplication} />
      )}
    </main>
  );
}
