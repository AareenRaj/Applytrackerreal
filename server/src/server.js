import 'dotenv/config';
import { connectDatabase } from './config/db.js';
import app from './app.js';

const { PORT = 5000, MONGODB_URI = 'mongodb://127.0.0.1:27017/applypilot' } = process.env;

try {
  await connectDatabase(MONGODB_URI);
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
} catch (err) {
  console.error('Could not connect to MongoDB:', err.message);
  process.exit(1);
}
