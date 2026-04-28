import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import authRouter from './routes/auth.js';
import assessmentRouter from './routes/assessment.js';
import analysisRouter from './routes/analysis.js';
import profileRouter from './routes/profile.js';
import chatRouter from './routes/chat.js';

const app = express();

const port = process.env.PORT || 4000;
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:3000';

app.use(cors({ origin: clientOrigin, credentials: true }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'ayurveda-server', timestamp: Date.now() });
});

app.use('/auth', authRouter);
app.use('/api/assessment', assessmentRouter);
app.use('/api/analysis', analysisRouter);
app.use('/api/profile', profileRouter);
app.use('/api/chat', chatRouter);

app.use((err, _req, res, _next) => {
  // Minimal centralized error handler
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal Server Error' });
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});




