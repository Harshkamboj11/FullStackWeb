// This code is pasted from the chatgpt to learn about middlewares in advance

const express = require('express');
const app = express();

// 1) Built-in middleware (body parser) — must be before routes that need body
app.use(express.json());

// 2) Simple logger middleware (app-level)
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next(); // important!
});

// 3) Route-level middleware (auth example)
const auth = (req, res, next) => {
  const apiKey = req.header('x-api-key');
  if (apiKey !== 'secret') return res.status(401).json({ error: 'Unauthorized' });
  next();
};

app.get('/public', (req, res) => {
  res.json({ msg: 'public data' });
});

app.get('/private', auth, (req, res) => {
  res.json({ msg: 'private data' });
});

// 4) Async route example & wrapper to catch errors
const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

app.get('/async', wrap(async (req, res) => {
  // simulate async error
  const x = await Promise.reject(new Error('boom'));
  res.json({ x });
}));

// 5) Error-handling middleware (must be after routes)
app.use((err, req, res, next) => {
  console.error('ERROR-MW:', err.message);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(3000, () => console.log('Listening on 3000'));
