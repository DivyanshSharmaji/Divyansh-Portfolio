# 💼 Divyansh Sharma | Personal Portfolio

## 📖 Overview
This repository contains a responsive personal portfolio website. It presents profile information, skills, projects, and GitHub activity. The project uses a React frontend and an Express backend, with GitHub data loaded through server-side API routes.

## 💡 Motivation
A portfolio gives visitors one place to learn about a developer's work and find links to projects. This application also demonstrates how a React interface can work with a small backend and an external API.

## ✨ Features
- Responsive portfolio layout for desktop and mobile screens.
- Sections for profile details, skills, and projects.
- Project filters for areas such as machine learning, computer vision, NLP, and full-stack development.
- Backend API routes for profile, project, GitHub profile, repository, and health data.
- GitHub API data caching for 10 minutes to reduce repeated requests.
- Production build support through Vite.
- Express serves the built frontend in production.

## 🧰 Tech Stack
- **Frontend:** React 18, React DOM, Bootstrap 5, CSS, JavaScript
- **Build tool:** Vite 5
- **Backend:** Node.js and Express 4
- **Development tools:** npm and concurrently
- **External data:** GitHub REST API

## 🏗 Architecture
```mermaid
flowchart TD
    A[Visitor browser] --> B[React and Vite frontend]
    B --> C[Express API server]
    C --> D[Portfolio data configuration]
    C --> E[GitHub REST API]
    E --> F[10-minute server cache]
    F --> C
    D --> C
    C --> B
```

## 🔬 Methodology
1. React components render the portfolio pages and project information.
2. Bootstrap and CSS make the layout responsive.
3. The frontend requests profile, project, and GitHub information from the Express API.
4. Express reads local portfolio content from `src/data/portfolioData.js` and requests GitHub information when needed.
5. GitHub responses are cached for 10 minutes.
6. Vite builds the frontend for production, and Express serves the built files.

## 📦 Installation
Requirements:
- Node.js 18 or later.
- npm.

Install project dependencies:

```bash
npm install
```

An optional `GITHUB_USERNAME` environment variable can be used to set the GitHub account used by the backend. Check the project configuration for its default value.

## ▶️ Execution
Start the development environment:

```bash
npm run dev
```

The development setup starts the Vite frontend and the Express API. The default ports described by the project are `5173` for the frontend and `5000` for the API.

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

Other available script:

```bash
npm run preview
```

## 📊 Results
The result is a working portfolio website that displays project and profile information and can show GitHub profile and repository data. The repository does not define a formal performance benchmark. Check the browser and the `/api/health` endpoint when testing a local deployment.

## 🔮 Future Improvements
- Add automated tests for API routes and React components.
- Add clearer loading, empty, and API-error states.
- Add accessibility checks for keyboard navigation and screen readers.
- Add deployment instructions and a live-site link.
- Add an API rate-limit and error-handling note.
- Add screenshots of the desktop and mobile layouts.
