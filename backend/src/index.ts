import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load variables from .env into process.env. Must run before we read
// process.env.PORT or any other config below.
dotenv.config();

const app = express();
const port = process.env.PORT ?? 4000;

// Allow the frontend (running on a different origin during development,
// e.g. localhost:5173) to call this API. In production this will be your
// Vercel domain.
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(',') ?? '*',
  }),
);

// Parses incoming JSON request bodies (e.g. POST /properties { ... })
app.use(express.json());

// A simple health check route. Render (and you, during development) can hit
// this to confirm the server is alive before wiring up real routes.
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', service: 'stagemap-backend' });
});

app.listen(port, () => {
  console.log(`StageMap backend listening on http://localhost:${port}`);
});
