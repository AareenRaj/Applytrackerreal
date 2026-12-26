import { useCallback, useEffect, useState } from 'react';
import { api } from '../api.js';

export function useApplications() {
  const [applications, setApplications] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => setApplications(await api.list()), []);

  useEffect(() => {
    load().catch((e) => setError(e.message)).finally(() => setLoading(false));
  }, [load]);

  // Runs a change, then reloads so the screen matches the database.
  async function run(action) {
    try {
      setError('');
      await action();
      await load();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  return {
    applications,
    error,
    loading,
    addApplication: (data) => run(() => api.create(data)),
    changeStatus: (id, status) => run(() => api.update(id, { status })),
    editApplication: (id, data) => run(() => api.update(id, data)),
    deleteApplication: (id) => run(() => api.remove(id)),
  };
}
