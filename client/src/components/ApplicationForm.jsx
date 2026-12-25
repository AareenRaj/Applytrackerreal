import { useState } from 'react';

const empty = { company: '', role: '', appliedOn: '', notes: '' };

export default function ApplicationForm({ onAdd }) {
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    // An empty date is left out so the server uses today.
    const ok = await onAdd({ ...form, appliedOn: form.appliedOn || undefined });
    if (ok) setForm(empty); // keep the input if saving failed
    setSaving(false);
  }

  return (
    <form onSubmit={submit}>
      <label>Company<input name="company" value={form.company} onChange={change} required maxLength={80} /></label>
      <label>Role<input name="role" value={form.role} onChange={change} required maxLength={80} /></label>
      <label>Applied on<input type="date" name="appliedOn" value={form.appliedOn} onChange={change} /></label>
      <label className="wide">Notes<input name="notes" value={form.notes} onChange={change} maxLength={500} /></label>
      <button disabled={saving}>{saving ? 'Adding…' : 'Add application'}</button>
    </form>
  );
}
