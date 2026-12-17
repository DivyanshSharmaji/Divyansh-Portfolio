import React, { useEffect, useMemo, useState } from 'react';
import {
  profile as fallbackProfile,
  projects as fallbackProjects,
  skillGroups,
  education,
  achievements,
  certifications,
  codingProfiles
} from './data/portfolioData.js';

const categories = ['All', 'Machine Learning', 'Computer Vision', 'NLP', 'Full-Stack Foundations'];

function Arrow({ diagonal = false }) {
  return <svg className="icon-arrow" viewBox="0 0 20 20" aria-hidden="true"><path d={diagonal ? 'M5 15 15 5M6 5h9v9' : 'M3 10h13M11 5l5 5-5 5'} /></svg>;
}

function SparkIcon() {
  return <svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 2.5 20.8 13l10.7 4-10.7 3.8L17 31.5l-3.8-10.7L2.5 17l10.7-4L17 2.5Z"/><path d="m27 2 1.4 4 4.1 1.4-4.1 1.5L27 13l-1.5-4.1-4-1.5 4-1.4L27 2Z"/></svg>;
}

function ProjectArtwork({ type, accent }) {
  return (
    <div className={`project-art art-${type} art-${accent}`} aria-hidden="true">
      {type === 'watermark' && <>
        <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
        <div className="art-stamp"><span>MM</span><small>SECURE / TRACE</small></div>
        <div className="art-watermark-tag">HIDDEN TEXT <b>↗</b></div>
        <div className="art-side-note">IMAGE<br/>SIGNATURE</div>
      </>}
      {type === 'recommend' && <>
        <div className="rec-search"><span>⌕</span> learn machine learning <i>↵</i></div>
        <div className="rec-result result-a"><b>01</b><span>Python for Data Science</span><em>0.94</em></div>
        <div className="rec-result result-b"><b>02</b><span>ML Foundations</span><em>0.87</em></div>
        <div className="rec-result result-c"><b>03</b><span>Intro to AI</span><em>0.82</em></div>
        <div className="rec-label">SIMILARITY RANKING</div>
      </>}
      {type === 'medical' && <>
        <div className="scan scan-one"><span/></div><div className="scan scan-two"><span/></div><div className="scan scan-three"><span/></div>
        <div className="scan-cross">+</div><div className="scan-caption">CT / SEGMENTATION</div>
      </>}
      {type === 'translation' && <>
        <div className="translation-line"><small>ENGLISH</small><strong>Knowledge opens doors.</strong></div>
        <div className="translation-arrow">↓</div>
        <div className="translation-line assamese"><small>ASSAMESE</small><strong>জ্ঞানেই দুৱাৰ মুকলি কৰে।</strong></div>
        <div className="translation-chip">IndicTrans2 <span>+ LoRA</span></div>
      </>}
      {type === 'manuscript' && <>
        <div className="leaf-sheet"><div className="leaf-hole"/><div className="leaf-writing">ᱟ ᱵ ᱟ ᱛ ᱟ<br/>ᱟ ᱛ ᱟ ᱵ ᱟ<br/>ᱵ ᱟ ᱟ ᱛ ᱟ</div></div>
        <div className="roi-box"><span>TEXT ROI</span></div>
        <div className="leaf-corner">DOCUMENT<br/>VISION</div>
      </>}
      {type === 'quickaid' && <>
        <div className="aid-window"><div className="aid-top"><span/><span/><span/></div><div className="aid-cross">+</div><div className="aid-copy"><b>HELP, WHEN IT<br/>MATTERS.</b><small>FIRST AID · GUIDES · SUPPORT</small></div></div>
        <div className="aid-pin">⌖</div>
      </>}
    </div>
  );
}

function SectionHeading({ eyebrow, title, text, number }) {
  return (
    <div className="section-heading row align-items-end gy-3">
      <div className="col-lg-8">
        <div className="eyebrow"><span>{number}</span>{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {text && <div className="col-lg-4"><p>{text}</p></div>}
    </div>
  );
}

function ProjectCard({ project, expanded, onToggle }) {
  return (
    <article className={`project-card ${expanded ? 'is-expanded' : ''}`}>
      <ProjectArtwork type={project.visual} accent={project.accent}/>
      <div className="project-content">
        <div className="project-meta"><span>{project.category}</span><span>{project.date}</span></div>
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-short">{project.short}</p>
        <div className="tag-list">{project.stack.slice(0, 5).map(tag => <span key={tag}>{tag}</span>)}{project.stack.length > 5 && <span>+{project.stack.length - 5}</span>}</div>
        {expanded && <div className="project-expanded">
          <div className="detail-label">THE PROBLEM</div><p>{project.problem}</p>
          <div className="detail-label">HOW IT WORKS</div>
          <ol>{project.approach.map((item, index) => <li key={index}>{item}</li>)}</ol>
          <div className="project-note">{project.details}</div>
          {project.metrics?.length > 0 && <div className="metric-row">{project.metrics.map(metric => <div key={metric.label}><b>{metric.value}</b><span>{metric.label}</span><small>{metric.note}</small></div>)}</div>}
        </div>}
        <div className="project-actions">
          <button className="text-button" onClick={onToggle} aria-expanded={expanded}>{expanded ? 'Show less' : 'Explore project'} <span>{expanded ? '−' : '+'}</span></button>
          <div className="external-actions">
            {project.repoUrl && <a href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} GitHub repository`}>GitHub <Arrow diagonal/></a>}
            {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">Live site <Arrow diagonal/></a>}
          </div>
        </div>
      </div>
    </article>
  );
}

function GithubRepoCard({ repo }) {
  const updated = repo.updated_at ? new Date(repo.updated_at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' }) : '';
  return (
    <a className="repo-card" href={repo.html_url} target="_blank" rel="noreferrer">
      <div className="repo-card-top"><span className="repo-icon">GH</span><span className="repo-updated">{updated ? `Updated ${updated}` : 'Public repository'}</span><Arrow diagonal/></div>
      <h3>{repo.name.replaceAll('-', ' ').replaceAll('_', ' ')}</h3>
      <p>{repo.description || 'A public repository from the GitHub profile. Open it to explore the source and project details.'}</p>
      <div className="repo-footer"><span>{repo.language || 'Code'}</span><span>★ {repo.stargazers_count ?? 0}</span><span>⑂ {repo.forks_count ?? 0}</span>{repo.fork && <span>Fork</span>}</div>
    </a>
  );
}

function App() {
  const [profile, setProfile] = useState(fallbackProfile);
  const [projects, setProjects] = useState(fallbackProjects);
  const [githubProfile, setGithubProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [githubState, setGithubState] = useState('loading');
  const [apiState, setApiState] = useState('loading');
  const [activeFilter, setActiveFilter] = useState('All');
  const [expandedProject, setExpandedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let alive = true;
    async function loadPortfolio() {
      try {
        const [profileResponse, projectResponse] = await Promise.all([fetch('/api/profile'), fetch('/api/projects')]);
        if (!profileResponse.ok || !projectResponse.ok) throw new Error('API unavailable');
        const [profileData, projectData] = await Promise.all([profileResponse.json(), projectResponse.json()]);
        if (!alive) return;
        setProfile(profileData);
        setProjects(projectData);
        setApiState('ready');
      } catch {
        if (alive) setApiState('fallback');
      }
    }
    async function loadGithub() {
      try {
        const [profileResponse, reposResponse] = await Promise.all([fetch('/api/github/profile'), fetch('/api/github/repos')]);
        if (!profileResponse.ok || !reposResponse.ok) throw new Error('GitHub unavailable');
        const [profileData, repoData] = await Promise.all([profileResponse.json(), reposResponse.json()]);
        if (!alive) return;
        setGithubProfile(profileData);
        setRepos(repoData.repositories || []);
        setGithubState('ready');
      } catch {
        if (alive) setGithubState('unavailable');
      }
    }
    loadPortfolio();
    loadGithub();
    return () => { alive = false; };
  }, []);

  const filteredProjects = useMemo(() => activeFilter === 'All' ? projects : projects.filter(project => project.category === activeFilter), [projects, activeFilter]);
  const featuredProjects = filteredProjects;
  const knownRepoUrls = useMemo(() => new Set(projects.map(project => project.repoUrl).filter(Boolean)), [projects]);
  const remainingRepos = useMemo(() => repos.filter(repo => !knownRepoUrls.has(repo.html_url)), [repos, knownRepoUrls]);

  const closeMobile = () => setMobileMenuOpen(false);
  const toggleExpanded = id => setExpandedProject(current => current === id ? null : id);

  return (
    <div className="site-shell">
      <div className="topline"><span><i/> {profile.availability}</span><span className="topline-right">PATNA, INDIA <b>·</b> IST</span></div>
      <header className="site-header">
        <nav className="container nav-wrap" aria-label="Main navigation">
          <a className="brand-mark" href="#home" onClick={closeMobile}><span>D.</span><small>DIVYANSH<br/>SHARMA</small></a>
          <button className="mobile-nav-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle navigation" aria-expanded={mobileMenuOpen}><span/><span/></button>
          <div className={`nav-links ${mobileMenuOpen ? 'nav-open' : ''}`}>
            <a href="#about" onClick={closeMobile}>About</a>
            <a href="#work" onClick={closeMobile}>Work</a>
            <a href="#skills" onClick={closeMobile}>Skills</a>
            <a href="#journey" onClick={closeMobile}>Journey</a>
            <a className="nav-contact" href="#contact" onClick={closeMobile}>Let's talk <Arrow diagonal/></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="hero-kicker"><span className="kicker-line"/> MACHINE INTELLIGENCE, HUMAN-CENTRED SOFTWARE</div>
              <h1>Building at the<br/><span>intersection</span> of<br/>data & <em>ideas.</em></h1>
              <p className="hero-intro">I'm {profile.name}, an MCA candidate at NIT Patna. I build with data, explore AI, and turn technical ideas into useful digital experiences.</p>
              <div className="hero-buttons">
                <a className="button-primary" href="#work">Explore my work <Arrow/></a>
                <a className="button-secondary" href={profile.resume} target="_blank" rel="noreferrer">View resume <Arrow diagonal/></a>
              </div>
              <div className="hero-footnote"><span className="scroll-mark">↘</span> SCROLL TO EXPLORE</div>
            </div>
            <div className="hero-art-wrap">
              <div className="hero-index">PORTFOLIO / 2026—27</div>
              <div className="hero-art">
                <div className="hero-grid-lines"/>
                <div className="hero-orb orb-large"/><div className="hero-orb orb-small"/>
                <div className="hero-cross cross-one">+</div><div className="hero-cross cross-two">+</div>
                <div className="hero-art-label label-top">DATA → SIGNAL</div>
                <div className="hero-code-card"><div className="code-card-top"><span/><span/><span/><small>thinking.py</small></div><div className="code-lines"><span><i>01</i> <b>def</b> build_ideas(data):</span><span><i>02</i> &nbsp; insights = <em>learn</em>(data)</span><span><i>03</i> &nbsp; product = <em>create</em>(insights)</span><span><i>04</i> &nbsp; <strong>return</strong> product</span></div></div>
                <div className="hero-art-label label-bottom">AI / ML / ENGINEERING</div>
                <div className="hero-stamp"><SparkIcon/><span>CURIOUS<br/>BY DESIGN</span></div>
              </div>
              <div className="hero-art-caption"><span>01 — THE APPROACH</span><span>MAKE COMPLEX THINGS CLEAR.</span></div>
            </div>
          </div>
          <div className="container hero-bottom-row"><div><strong>9.41</strong><span>CGPA / 10</span></div><div><strong>NIT</strong><span>PATNA · MCA</span></div><div><strong>AI ×</strong><span>DATA × SOFTWARE</span></div><div className="hero-bottom-note">Curiosity in. Useful things out.</div></div>
        </section>

        <section className="intro-strip"><div className="container intro-strip-inner"><span>WHAT I DO</span><p>Machine learning that makes sense. Interfaces that feel simple. Software that solves a real problem.</p><SparkIcon/></div></section>

        <section className="section-block about-section" id="about">
          <div className="container">
            <SectionHeading number="01" eyebrow="A LITTLE CONTEXT" title={<>Not just models.<br/><span>Meaningful outcomes.</span></>} text="I like the space where data, intelligent systems and product thinking meet. My work moves between research-style experiments and applications people can actually use."/>
            <div className="about-grid">
              <div className="about-main-card">
                <div className="card-eyebrow">THE SHORT VERSION</div>
                <h3>Understand the problem.<br/>Build the right thing.<br/><span>Make it easy to use.</span></h3>
                <p>My projects span recommendation systems, medical image segmentation, language translation and digital tools. I enjoy understanding how a system works, testing ideas carefully and explaining the result in simple language.</p>
                <div className="about-signature">DIVYANSH SHARMA <span>— DS / AI / DEV</span></div>
              </div>
              <div className="about-side">
                <div className="about-stat-card"><span className="stat-label">CURRENTLY</span><strong>Master of<br/>Computer Applications</strong><p>National Institute of Technology, Patna</p><div className="stat-bottom"><b>9.41 / 10.0</b><span>4th semester CGPA</span></div></div>
                <div className="about-note-card"><span className="note-mark">“</span><p>Good technology should be powerful under the hood and simple on the surface.</p><span>MY WORKING PRINCIPLE</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-block work-section" id="work">
          <div className="container">
            <SectionHeading number="02" eyebrow="SELECTED WORK" title={<>Projects with a<br/><span>clear purpose.</span></>} text="A mix of applied AI, machine learning and practical web development. Open any project to see the problem, approach and tools in plain language."/>
            <div className="filter-row" role="group" aria-label="Filter projects by category">{categories.map(category => <button key={category} className={activeFilter === category ? 'filter-active' : ''} onClick={() => setActiveFilter(category)}>{category}</button>)}</div>
            <div className="projects-grid">
              {featuredProjects.map((project, index) => <ProjectCard key={project.id} project={project} expanded={expandedProject === project.id} onToggle={() => toggleExpanded(project.id)}/>) }
              {featuredProjects.length === 0 && <div className="empty-filter">No projects in this category yet.</div>}
            </div>
            <div className="work-footnote"><span>PROJECT NOTES</span><p>Descriptions are based on the uploaded resume and public repository information. Results not stated in those sources are intentionally not invented.</p></div>
          </div>
        </section>

        <section className="github-section" id="github">
          <div className="container">
            <div className="github-heading row align-items-end gy-3">
              <div className="col-lg-8"><div className="eyebrow"><span>03</span> OPEN SOURCE / GITHUB</div><h2>More than a profile.<br/><span>A working archive.</span></h2></div>
              <div className="col-lg-4"><p>Explore the public work directly from GitHub. Repository names, descriptions, languages and activity are loaded from GitHub's API.</p><a className="inline-link" href={profile.github} target="_blank" rel="noreferrer">Open GitHub profile <Arrow diagonal/></a></div>
            </div>
            <div className="github-stats-row">
              <div className="github-stats-label"><span className="github-mark">GH</span><div><b>GITHUB SNAPSHOT</b><small>Live public profile data</small></div></div>
              <div className="github-stat"><strong>{githubProfile?.public_repos ?? '—'}</strong><span>PUBLIC REPOS</span></div>
              <div className="github-stat"><strong>{githubProfile?.followers ?? '—'}</strong><span>FOLLOWERS</span></div>
              <div className="github-stat"><strong>{githubProfile?.following ?? '—'}</strong><span>FOLLOWING</span></div>
              <div className="github-live"><i className={githubState === 'ready' ? 'live-dot' : ''}/>{githubState === 'ready' ? 'LIVE DATA' : githubState === 'loading' ? 'CONNECTING' : 'API UNAVAILABLE'}</div>
            </div>
            {githubState === 'ready' ? <>
              <div className="repo-grid">{remainingRepos.map(repo => <GithubRepoCard key={repo.id} repo={repo}/>)}</div>
              {remainingRepos.length > 8 && <div className="repo-more"><span>Showing all {remainingRepos.length} additional public repositories</span><a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">View all repositories <Arrow diagonal/></a></div>}
              {remainingRepos.length === 0 && <div className="github-empty">All repositories returned by GitHub are already represented in the featured work above. Visit the profile for the full list.</div>}
            </> : <div className="github-api-message">{githubState === 'loading' ? <><span className="loading-pulse"/> Fetching public repositories from GitHub…</> : <>Live repository data could not be loaded in this environment. The featured projects above remain available. <a href={`${profile.github}?tab=repositories`} target="_blank" rel="noreferrer">Browse all repositories <Arrow diagonal/></a></>}</div>}
            <div className="github-bottom-note">PUBLIC REPOSITORIES ONLY <span>·</span> DATA PROVIDED BY THE GITHUB REST API</div>
          </div>
        </section>

        <section className="section-block skills-section" id="skills">
          <div className="container">
            <SectionHeading number="04" eyebrow="THE TOOLKIT" title={<>A broad toolkit.<br/><span>One practical mindset.</span></>} text="These are the skills and tools listed across my resume and project work. The project pages show where specific technologies were used."/>
            <div className="skill-layout">
              <div className="skill-lead"><div className="skill-orbit"><div className="orbit-ring ring-a"/><div className="orbit-ring ring-b"/><div className="orbit-core">DS<span>×</span>AI</div><span className="orbit-dot dot-a"/><span className="orbit-dot dot-b"/><span className="orbit-dot dot-c"/></div><div className="skill-lead-copy"><span>HOW I THINK</span><h3>Learn the fundamentals.<br/>Choose the right tool.<br/><em>Keep the output useful.</em></h3></div></div>
              <div className="skill-groups">{skillGroups.map((group, index) => <div className="skill-group" key={group.title}><div className="skill-group-head"><span>0{index + 1}</span><div><h3>{group.title}</h3><p>{group.note}</p></div><b>↗</b></div><div className="skill-pills">{group.items.map(item => <span key={item}>{item}</span>)}</div></div>)}</div>
            </div>
          </div>
        </section>

        <section className="section-block journey-section" id="journey">
          <div className="container">
            <SectionHeading number="05" eyebrow="EDUCATION & RECOGNITION" title={<>The learning<br/><span>behind the work.</span></>} text="An academic foundation in computing, a strong MCA record and a few milestones along the way."/>
            <div className="journey-grid">
              <div className="journey-column"><div className="subsection-title"><span>01 / EDUCATION</span><b>Academic path</b></div><div className="timeline">{education.map((item, index) => <div className={`timeline-item ${item.current ? 'current' : ''}`} key={item.degree}><div className="timeline-dot"/><div className="timeline-date">{item.date}</div><h3>{item.degree}</h3><p>{item.school}</p><div className="timeline-result"><strong>{item.result}</strong>{item.detail && <span>{item.detail}</span>}</div></div>)}</div></div>
              <div className="journey-column recognition-column"><div className="subsection-title"><span>02 / MILESTONES</span><b>Achievements & learning</b></div><div className="achievement-stack">{achievements.map(item => <div className="achievement-card" key={item.title}><span>{item.title}</span><strong>{item.value}</strong><p>{item.detail}</p><b>↗</b></div>)}</div><div className="cert-title"><span>03 / CERTIFICATES</span><b>Courses & participation</b></div><div className="cert-list">{certifications.map(item => <div className="cert-item" key={item.title}><div><b>{item.title}</b><span>{item.issuer} · {item.result}</span></div><time>{item.date}</time></div>)}</div></div>
            </div>
          </div>
        </section>

        <section className="coding-section"><div className="container coding-inner"><div><div className="eyebrow"><span>06</span> PROBLEM SOLVING</div><h2>Keep the fundamentals<br/><em>sharp.</em></h2><p>I also practise problem solving through coding platforms.</p></div><div className="coding-platforms">{codingProfiles.map((name, index) => <div key={name}><span>0{index + 1}</span><b>{name}</b><small>Profile listed on resume</small></div>)}</div></div></section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div className="contact-top"><span>HAVE A GOOD PROBLEM?</span><span>LET'S BUILD SOMETHING USEFUL.</span></div>
            <h2>Let's make<br/><em>it work.</em></h2>
            <div className="contact-bottom"><p>For internships, entry-level roles, research conversations or interesting collaborations, feel free to reach out.</p><a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <Arrow diagonal/></a></div>
            <div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer">GitHub <Arrow diagonal/></a><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal/></a><a href={profile.resume} target="_blank" rel="noreferrer">Resume <Arrow diagonal/></a></div>
          </div>
        </section>
      </main>
      <footer className="site-footer"><div className="container footer-inner"><a className="brand-mark footer-brand" href="#home"><span>D.</span><small>DIVYANSH<br/>SHARMA</small></a><p>Built with curiosity, data and code.</p><span>© {new Date().getFullYear()} DIVYANSH SHARMA</span><a href="#home" className="back-top">BACK TO TOP ↑</a></div></footer>
      <div className={`api-status ${apiState === 'ready' ? 'api-ready' : ''}`} aria-live="polite"><span/>{apiState === 'ready' ? 'Portfolio API connected' : apiState === 'loading' ? 'Connecting portfolio API' : 'Using local portfolio data'}</div>
    </div>
  );
}

export default App;
