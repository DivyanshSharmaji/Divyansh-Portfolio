import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { profile, projects } from '../src/data/portfolioData.js';

const app = express();
const PORT = Number(process.env.PORT || 5000);
const GITHUB_USERNAME = process.env.GITHUB_USERNAME || profile.githubHandle;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');

app.disable('x-powered-by');
app.use(express.json({ limit: '32kb' }));

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'divyansh-portfolio-api', timestamp: new Date().toISOString() });
});

app.get('/api/profile', (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.json(profile);
});

app.get('/api/projects', (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.json(projects);
});

const githubCache = new Map();
const CACHE_TTL_MS = 10 * 60 * 1000;

async function fetchGithub(endpoint) {
  const cached = githubCache.get(endpoint);
  if (cached && Date.now() - cached.savedAt < CACHE_TTL_MS) return cached.data;

  const response = await fetch(`https://api.github.com${endpoint}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'divyansh-sharma-portfolio'
    },
    signal: AbortSignal.timeout(10000)
  });

  if (!response.ok) {
    const error = new Error(`GitHub API returned ${response.status}`);
    error.status = response.status;
    throw error;
  }

  const data = await response.json();
  githubCache.set(endpoint, { data, savedAt: Date.now() });
  return data;
}

app.get('/api/github/profile', async (_req, res) => {
  try {
    const data = await fetchGithub(`/users/${encodeURIComponent(GITHUB_USERNAME)}`);
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({
      login: data.login,
      name: data.name,
      avatar_url: data.avatar_url,
      html_url: data.html_url,
      public_repos: data.public_repos,
      followers: data.followers,
      following: data.following,
      created_at: data.created_at
    });
  } catch (error) {
    res.status(502).json({ error: 'GitHub profile data is temporarily unavailable.', detail: error.message });
  }
});

app.get('/api/github/repos', async (req, res) => {
  const perPage = Math.min(Math.max(Number(req.query.per_page) || 100, 1), 100);
  try {
    const data = await fetchGithub(`/users/${encodeURIComponent(GITHUB_USERNAME)}/repos?per_page=${perPage}&sort=updated&type=owner`);
    const repositories = data
      .filter(repo => repo.visibility === 'public' || repo.private === false)
      .map(repo => ({
        id: repo.id,
        name: repo.name,
        full_name: repo.full_name,
        html_url: repo.html_url,
        description: repo.description,
        language: repo.language,
        stargazers_count: repo.stargazers_count,
        forks_count: repo.forks_count,
        updated_at: repo.updated_at,
        topics: repo.topics || [],
        homepage: repo.homepage,
        fork: repo.fork
      }));
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({ username: GITHUB_USERNAME, count: repositories.length, repositories });
  } catch (error) {
    res.status(502).json({ error: 'GitHub repositories are temporarily unavailable.', detail: error.message });
  }
});

// Serve the built React app in production. Vite handles the frontend in development.
app.use(express.static(distDir, { index: false, maxAge: '1h' }));
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) return next();
  res.sendFile(path.join(distDir, 'index.html'), error => {
    if (error) next(error);
  });
});

app.use((error, _req, res, _next) => {
  console.error('[portfolio-api]', error.message);
  res.status(500).json({ error: 'An unexpected server error occurred.' });
});

app.listen(PORT, () => {
  console.log(`Portfolio API running at http://localhost:${PORT}`);
});
