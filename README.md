# Divyansh Sharma — Data × AI × Engineering Portfolio

A responsive portfolio built with React, Bootstrap CSS, custom CSS media queries, JavaScript, Node.js and Express. It presents resume-backed projects and loads public GitHub profile/repository data through a small REST API.

## Stack

- **Frontend:** React 18, JavaScript, Bootstrap 5 CSS, custom CSS and responsive media queries
- **Backend:** Node.js and Express
- **REST API:** `/api/profile`, `/api/projects`, `/api/github/profile`, `/api/github/repos`, `/api/health`
- **Database:** MySQL is intentionally not included. The portfolio content is static configuration and GitHub supplies the live repository feed, so persistence is not needed.

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

- React/Vite frontend: `http://localhost:5173`
- Express API: `http://localhost:5000`

## Production build

```bash
npm run build
npm start
```

The Express server serves the production build from `dist/` and exposes the REST endpoints under `/api`.

## GitHub data

The backend reads only public GitHub profile and repository data for `DivyanshSharmaji` using the GitHub REST API. It caches responses for 10 minutes and returns a clear API error if GitHub is unavailable or rate-limited.

To use another account, set `GITHUB_USERNAME` in the environment.

## Content accuracy notes

- Academic details, projects, skills, certifications and achievements were transcribed from the supplied one-page resume.
- Four pinned public repositories previously identified are represented: E-Learning Content Recommendation System, Liver Tumor Segmentation, Palm Leaf Manuscript ROI and Quick Aid.
- MEDIA MARK and English-to-Assamese translation are included as resume projects. Their matching repository URLs were not confirmed from the available public-profile snapshot, so the site does not invent links.
- The resume reports a SacreBLEU score of `0.73`; the score scale should be confirmed against the original evaluation output before treating it as a published benchmark.
- The public GitHub repository feed is dynamic. It should display the full public repository list when the site is run with network access and the GitHub API is available.
- No medical performance metrics or unverified claims are fabricated.

## Deployment

Deploy as a Node web service with the build command `npm install && npm run build` and start command `npm start`. Set `PORT` if required by the host. No database or secrets are needed for the public GitHub API integration.
