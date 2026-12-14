"""Render the local portfolio from a small, editable profile. Standard library only."""
import json
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PROFILE = json.loads((ROOT / "content/profile.json").read_text())


def e(value):
    return escape(str(value), quote=True)


def icon(name):
    paths = {
        "code": '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 16"/>',
        "server": '<rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6"/>',
        "database": '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
        "workflow": '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h9v9M6 9v9h9"/>',
        "cloud": '<path d="M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13-1 5.5 5.5 0 0 1 0 11H6Z"/>',
        "tools": '<path d="m4 20 9-9m-6-8 3 3-3 3-3-3a6 6 0 0 0 7 7l7 7 3-3-7-7a6 6 0 0 0-7-7Z"/>',
        "github": '<path d="M9 19c-4 1-4-2-6-2m12 5v-4a4 4 0 0 0-1-3c4-.5 7-2 7-6a5 5 0 0 0-1-4 5 5 0 0 0 0-4s-2 0-4 2a15 15 0 0 0-8 0C6 1 4 1 4 1a5 5 0 0 0 0 4 5 5 0 0 0-1 4c0 4 3 5.5 7 6a4 4 0 0 0-1 3v4"/>',
        "linkedin": '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 10v7m0-10h.01M11 17v-7m0 3c0-4 6-4 6 0v4"/>',
        "book": '<path d="M4 4h6a3 3 0 0 1 2 1 3 3 0 0 1 2-1h6v15h-6a3 3 0 0 0-2 1 3 3 0 0 0-2-1H4V4Zm8 1v15"/>',
    }
    return f'<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{paths[name]}</svg>'


def pills(items):
    return ''.join(f'<span class="tag">{e(item)}</span>' for item in items)


def section_heading(section, title):
    return f'<h2 id="{e(section)}-title">{e(title)}<span class="accent" aria-hidden="true">.</span></h2>'


p = PROFILE
nav = ''.join(f'<a href="#{key}">{label}</a>' for key, label in [
    ('experience', 'Experience'), ('projects', 'Projects'), ('skills', 'Skills'), ('education', 'Education'), ('contact', 'Contact')])
skills = ''.join(f'''<article class="skill-card">
  <div class="card-heading"><span class="icon-badge">{icon(group['icon'])}</span><h3>{e(group['name'])}</h3></div>
  <ul class="skill-list" aria-label="{e(group['name'])} skills">{''.join(f'<li>{e(item)}</li>' for item in group['items'])}</ul>
</article>''' for group in p['skills'])

experience = ''
for i, job in enumerate(p['experience']):
    experience += f'''<article class="experience-card">
  <p class="job-dates">{e(job['dates'])}</p>
  <div class="experience-content"><div class="job-topline"><h3>{e(job['company'])}</h3>{'<span class="status">Current</span>' if job['current'] else ''}</div>
    <p class="job-role">{e(job['role'])} <span>· {e(job['area'])}</span></p>
    <p class="job-intro">{e(job['intro'])}</p>
    <details {'open' if i == 0 else ''}><summary>Selected contributions <span class="disclosure-mark" aria-hidden="true"></span></summary><ul class="highlights">{''.join(f'<li>{e(point)}</li>' for point in job['highlights'])}</ul></details>
    <div class="tags">{pills(job['tags'])}</div>
  </div>
</article>'''

project = p['project']
education = p['education']
name_prefix, _, name_end = p['name'].rpartition(' ')
html = f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#0b0b0b"><meta name="color-scheme" content="dark">
  <title>{e(p['name'])} — {e(p['title'])}</title>
  <meta name="description" content="Raja Roy is a backend software engineer in Bengaluru, building APIs, asynchronous workflows, and reliable fintech systems with Python, Go, and TypeScript.">
  <link rel="icon" href="/assets/monogram.svg" type="image/svg+xml">
  <link rel="preload" href="/assets/fonts/barlow-condensed-latin-800-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css"><script src="/assets/app.js" defer></script>
</head>
<body id="top">
<a class="skip-link" href="#main-content">Skip to content</a>
<header class="site-header"><div class="header-inner"><a class="brand" href="#top"><span class="brand-mark">{e(p['initials'])}</span><span>{e(p['name'])}</span></a><nav aria-label="Primary">{nav}</nav></div></header>
<main id="main-content" class="container">
  <section id="home" class="hero-section" aria-labelledby="hero-title">
    <img class="hero-photo" src="/assets/alley.webp" width="1536" height="1024" alt="" fetchpriority="high">
    <div class="hero">
      <p class="eyebrow hero-role">{e(p['title'])}</p>
      <h1 id="hero-title">{e(name_prefix)} <span class="hero-outline">{e(name_end)}</span><span class="accent" aria-hidden="true">.</span></h1>
      <p class="hero-summary">{e(p['summary'])}</p>
      <p class="eyebrow hero-meta">{e(p['location'])} <span aria-hidden="true">/</span> Python · Go · TypeScript</p>
      <div class="hero-actions"><a class="button primary" href="#projects">View my work</a><a class="button" href="{e(p['resume'])}" target="_blank" rel="noopener">View résumé</a></div>
    </div>
  </section>

  <aside class="focus-note" aria-label="How I build"><p>{e(p['focus'])}</p><span>{e(p['focus_description'])}</span></aside>

  <section id="experience" class="portfolio-section" aria-labelledby="experience-title">
    {section_heading('experience', 'Experience')}
    <div class="experience-list">{experience}</div>
  </section>

  <section id="projects" class="portfolio-section" aria-labelledby="projects-title">
    {section_heading('projects', 'Projects')}
    <article class="project-card">
      <div class="project-heading"><p class="eyebrow">{e(project['label'])}</p><h3>{e(project['name'])}</h3>
        <div class="project-actions"><a class="button primary" href="{e(project['url'])}" target="_blank" rel="noopener noreferrer">View project</a><a class="button" href="{e(project['github'])}" target="_blank" rel="noopener noreferrer">Source on GitHub</a></div>
      </div>
      <div class="project-details"><p>{e(project['description'])}</p><ul class="highlights">{''.join(f'<li>{e(point)}</li>' for point in project['highlights'])}</ul><div class="tags">{pills(project['tags'])}</div></div>
    </article>
  </section>

  <section id="skills" class="portfolio-section" aria-labelledby="skills-title">
    {section_heading('skills', 'Technical skills')}
    <div class="skills-grid">{skills}</div>
    <div class="toolbox"><p>Working knowledge</p><div class="tags">{pills(p['familiarity'])}</div></div>
  </section>

  <section id="education" class="portfolio-section" aria-labelledby="education-title">
    {section_heading('education', 'Education')}
    <article class="education-card"><span class="icon-badge">{icon('book')}</span><div><h3>{e(education['degree'])}</h3><p>{e(education['institution'])}</p></div><p class="job-dates">{e(education['dates'])}</p></article>
  </section>

  <section id="contact" class="portfolio-section contact-section" aria-labelledby="contact-title">
    <div class="contact-intro">
      {section_heading('contact', 'Let’s talk')}
      <p class="section-intro">Reach out about backend engineering roles or a project you’d like to discuss.</p>
      <p class="eyebrow contact-location">{e(p['location'])} <span aria-hidden="true">/</span> UTC+5:30</p>
    </div>
    <div class="contact-card">
      <p class="eyebrow">Email</p>
      <div class="email-row"><a class="email-link" href="mailto:{e(p['email'])}">{e(p['email'])}</a><button class="copy-button" type="button" aria-label="Copy email address" data-email="{e(p['email'])}">Copy</button></div>
      <a class="button primary" href="mailto:{e(p['email'])}?subject=Hello%20Raja">Send an email</a>
      <div class="contact-socials"><a href="{e(p['github'])}" target="_blank" rel="noopener noreferrer">{icon('github')}GitHub</a><a href="{e(p['linkedin'])}" target="_blank" rel="noopener noreferrer">{icon('linkedin')}LinkedIn</a><a href="{e(p['resume'])}" target="_blank" rel="noopener">Résumé</a></div>
    </div>
  </section>
</main>
<footer class="container site-footer"><p>{e(p['name'])}<span aria-hidden="true"> · </span>{e(p['title'])}</p><div><span>© 2026</span><button type="button" aria-label="Back to top">Back to top</button></div></footer>
<div class="toast" role="status" aria-live="polite" aria-atomic="true"></div>
</body></html>
'''
(ROOT / 'dist/index.html').write_text(html)
# Do not leave the reference author's writing at a discoverable local route.
(ROOT / 'dist/notes/index.html').write_text('''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Raja Roy — Portfolio</title><meta http-equiv="refresh" content="0;url=/"><link rel="canonical" href="/"></head><body><p>The portfolio has moved to <a href="/">Raja Roy’s home page</a>.</p></body></html>''')
print('Built Raja Roy portfolio from content/profile.json')
