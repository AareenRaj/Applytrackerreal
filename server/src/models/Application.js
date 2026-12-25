import mongoose from 'mongoose';

import { STATUSES } from '../constants/statuses.js';

const applicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: [true, 'Company is required'], trim: true, maxlength: [80, 'Company is too long'] },
    role: { type: String, required: [true, 'Role is required'], trim: true, maxlength: [80, 'Role is too long'] },
    status: { type: String, enum: { values: STATUSES, message: 'Invalid status' }, default: 'Applied' },
    appliedOn: { type: Date, default: Date.now, required: [true, 'Applied date is required'] },
    notes: { type: String, trim: true, maxlength: [500, 'Notes are too long'], default: '' },
  },
  { timestamps: true },
);

export default mongoose.model('Application', applicationSchema);
