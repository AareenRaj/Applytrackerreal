import Application from '../models/Application.js';
import { STATUSES } from '../constants/statuses.js';

// Only these fields may be set by the client.
const FIELDS = ['company', 'role', 'status', 'appliedOn', 'notes'];
const pick = (body = {}) =>
  Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

const notFound = (res) => res.status(404).json({ error: 'Application not found' });

export async function list(req, res) {
  const filter = STATUSES.includes(req.query.status) ? { status: req.query.status } : {};
  res.json(await Application.find(filter).sort({ appliedOn: -1, createdAt: -1 }));
}

export async function create(req, res) {
  res.status(201).json(await Application.create(pick(req.body)));
}

export async function update(req, res) {
  const doc = await Application.findById(req.params.id);
  if (!doc) return notFound(res);
  doc.set(pick(req.body));
  res.json(await doc.save()); // save() runs all schema validators
}

export async function remove(req, res) {
  const doc = await Application.findByIdAndDelete(req.params.id);
  if (!doc) return notFound(res);
  res.status(204).end();
}
