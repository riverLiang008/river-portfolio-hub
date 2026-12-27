import './styles.css';
import { ArrowUpRight, createElement, Mail, UserRound, type IconNode } from 'lucide';
import aboutMarkdown from '../assets/ABOUT.md?raw';
import homeStreetSketch from './assets/home-street-sketch.png';
import { expertise } from './data/expertise';
import { writing } from './data/writing';
import { profile, links } from './data/projects';

import { work } from './data/work';

const pages = ['home', 'work', 'about', 'writing'] as const;
type Page = typeof pages[number];
const labels: Record<Page, string> = { home: 'Home', work: 'Studio', about: 'About', writing: writing.title };
const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

function categoryTags(metadata: string): string {
  return metadata.split('·').map(part => {
    const label = part.trim();
    // Publication years in the writing archive are not categories.
    return /^\d{4}$/.test(label) ? escape(label) : `<span class="category-tag">${escape(label)}</span>`;
  }).join(' ');
}

function iconLink(link: { label: string; url?: string; icon: IconNode }): string {
  const label = escape(link.label);
  if (!link.url) return label;

  const href = escape(link.url);
  const icon = createElement(link.icon, { 'aria-hidden': 'true', width: 17, height: 17 });
  const arrow = link.url.startsWith('mailto:') ? ''
    : createElement(ArrowUpRight, { 'aria-hidden': 'true', width: 13, height: 13, class: 'resource-arrow' }).outerHTML;
  return `<a href="${href}">${icon.outerHTML}<span>${label}</span>${arrow}</a>`;
}

function workPage(projectId?: string): string {
  const selected = work.works.some(project => project.id === projectId) ? projectId : work.works[0].id;
  return `<section class="work-page" lang="en" aria-labelledby="work-heading">
    <header class="studio-hero">
      <div class="studio-notice">
        <button class="studio-notice-toggle" type="button" aria-label="Intellectual Property" aria-expanded="false" aria-controls="studio-ip"><span aria-hidden="true">!</span></button>
        <section class="studio-notice-panel" id="studio-ip" aria-labelledby="studio-ip-heading" hidden>
          <h2 id="studio-ip-heading">Intellectual Property</h2>
          <p>River Studio is an independent creative and research initiative founded by River.</p>
          <p>Unless otherwise stated, the original works presented on this website remain the intellectual property of their respective creators and rights holders.</p>
          <p>Public access to these works does not imply permission for reproduction, redistribution, adaptation, or commercial use, except as permitted by applicable law or an expressly granted license.</p>
          <p>For licensing, collaboration, or other inquiries, please contact the creator.</p>
        </section>
      </div>
      <div class="studio-title">
        <p class="eyebrow">INDEPENDENT STUDIO</p>
        <h1 id="work-heading"><span>River’s Studio</span></h1>
        <div class="studio-positioning">
          <p><em>Serious thinking. Free exploration. Playful expression.</em></p>
          <p lang="zh-CN">严肃的思想，自由的探索，轻盈的表达。</p>
        </div>
      </div>
      <div class="studio-mark" aria-hidden="true"></div>
      <div class="studio-intro">
        <p class="intro copy-accent">I’m River Liang. At my independent studio, I start with a question and explore it through engineering, design, writing, and film.</p>
        <a href="#work/projects">Explore studio projects <span aria-hidden="true">↓</span></a>
      </div>
    </header>
    <section class="work-album" id="projects" aria-label="Selected works">
      <div class="work-spreads">
      ${work.works.map(project => `<article class="work-spread" id="${project.id}" aria-labelledby="work-${project.id}" ${project.id === selected ? 'data-current' : 'inert'}>
        <figure class="work-art"><img src="${import.meta.env.BASE_URL}${escape(project.image)}" alt="" decoding="async"></figure>
        <div class="work-copy">
          <p class="work-category">${categoryTags(project.category)}</p>
          <h2 id="work-${project.id}"><span>${escape(project.title)}</span></h2>
          ${project.subtitle ? `<p class="work-subtitle"><em>${escape(project.subtitle)}</em></p>` : ''}
          <div class="copy-accent">${project.paragraphs.map(paragraph => `<p>${escape(paragraph)}</p>`).join('')}</div>
          <div class="work-links work-links--resources">
            <h3>Links</h3>
            <ul class="evidence">${project.links.map(link => `<li>${iconLink(link)}</li>`).join('')}</ul>
          </div>
        </div>
      </article>`).join('')}
      </div>
      <nav class="work-controls" aria-label="Browse selected works">
        <button type="button" data-step="-1"><span aria-hidden="true">←</span> Previous</button>
        <div class="work-index">${work.works.map(project => `<button type="button" data-project="${project.id}" aria-current="${project.id === selected}">${escape(project.title)}</button>`).join('')}</div>
        <button type="button" data-step="1">Next <span aria-hidden="true">→</span></button>
      </nav>
      <p class="work-announcement" role="status"></p>
    </section>
  </section>`;
}


function writingPage(): string {
  return `<section class="writing-page" lang="en" aria-labelledby="writing-heading">
    <header class="page-heading">
      <a class="writing-back" href="${import.meta.env.DEV ? '#capabilities/writing' : '#work'}">← Writing &amp; Editorial</a>
      <h1 id="writing-heading">${escape(writing.title)}</h1>
      <p class="intro">${escape(writing.intro)}</p>
    </header>
    <section aria-labelledby="selected-writing">
      <h2 class="eyebrow" id="selected-writing">${escape(writing.worksHeading)}</h2>
      ${writing.works.map(work => `<article class="writing-work">
        <h3><a href="${escape(work.url)}">${escape(work.title)} <span aria-hidden="true">↗</span></a></h3>
        <p class="writing-meta">${categoryTags(work.metadata)}</p>
        <p class="project-description">${escape(work.description)}</p>
      </article>`).join('')}
    </section>
    <div class="writing-destinations">${writing.destinations.map(link => `<a class="text-link" href="${escape(link.url)}">${escape(link.label)} <span aria-hidden="true">↗</span></a>`).join('')}</div>
  </section>`;
}

// The supplied essay uses a heading, paragraphs, bold text and inline links.
function aboutPage(): string {
  const [heading, ...paragraphs] = aboutMarkdown.trim().split(/\r?\n\s*\r?\n/);
  const title = escape(heading.replace(/^#\s+/, '').replace(/\.$/, ''));
  const story = paragraphs.map(paragraph => {
    const text = escape(paragraph)
      .replace(/\*\*([^*]+)\*\*/g, (_, bold: string) => {
        // Keep hyphenated words together in the larger closing lines.
        const words = bold.replace(/\b\w+-\w+\b/g, '<span class="keep-word">$&</span>');
        return `<strong>${words}</strong>`;
      })
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>');
    return '<p>' + text + '</p>';
  });

  // Start the second column after short films, and keep the three closing paragraphs together.
  const studioStart = 7;
  const body = story.slice(0, -3);

  return `<article class="about-page" lang="en" aria-labelledby="about-heading">
    <div class="about-year-track">
      <nav class="about-years" aria-label="About by year">
        <button type="button" aria-controls="about-heading" aria-current="location">2026</button>
      </nav>
    </div>
    <header class="about-header">
      <div class="about-meta">
        <p class="eyebrow">RIVER / ABOUT</p>
        <p><time datetime="2026-12">DECEMBER 2026</time><span aria-hidden="true">·</span>EST. 2026</p>
      </div>
      <h1 id="about-heading" tabindex="-1"><span>${title}.</span></h1>
      <p class="intro"><em>A note on how River's Studio came to be.</em></p>
    </header>
    <div class="about-story">
      <div class="about-columns">
        <section>
          <h2>01 / The Beginning</h2>
          ${body.slice(0, studioStart).join('')}
        </section>
        <section>
          <h2>02 / The Studio</h2>
          ${body.slice(studioStart).join('')}
        </section>
      </div>
      <div class="about-closing">${story.slice(-3).join('')}</div>
    </div>
    ${contactBubble()}
  </article>`;
}

function bindAboutYears() {
  document.querySelectorAll<HTMLButtonElement>('.about-years button').forEach(button => {
    button.addEventListener('click', () => {
      const heading = document.getElementById(button.getAttribute('aria-controls')!);
      if (!heading) return;
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
        block: 'start',
      });
    });
  });
}

function contactBubble(): string {
  return `<div class="floating-contact">
    <button class="contact-toggle" type="button" aria-controls="contact-body" aria-expanded="true" aria-label="Close contact">
      <span aria-hidden="true">×</span>
    </button>
    <section class="about-contact" id="contact-body" aria-labelledby="contact-heading">
      <div class="about-signoff" aria-hidden="true"><span></span></div>
      <h2 id="contact-heading">Let's connect.</h2>
      <p>For collaborations, conversations, or just to say hello.</p>
      <ul class="about-links">
        <li>${iconLink({ label: 'LinkedIn', url: links.linkedin, icon: UserRound })}</li>
        <li>${iconLink({ label: 'Email', url: 'mailto:' + links.emails[0], icon: Mail })}</li>
      </ul>
    </section>
  </div>`;
}

function bindFloatingContact() {
  const widget = document.querySelector<HTMLElement>('.floating-contact');
  const toggle = widget?.querySelector<HTMLButtonElement>('.contact-toggle');
  if (!widget || !toggle) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close contact' : 'Open contact');
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  widget.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.offsetWidth) {
      setOpen(false);
      toggle.focus({ preventScroll: true });
    }
  });
}

function content(page: Page, projectId?: string): string {
  if (page === 'writing') return writingPage();
  if (import.meta.env.DEV && page === 'home') return `<div class="editorial-top" lang="en"><section class="hero"><p class="eyebrow">INDEPENDENT WORK / PRACTICE</p><h1>One thing leads to another.</h1><p class="intro">Exploring ideas through engineering, research, writing, and film.<br>A collection of projects, working methods, and experiments.</p></section><figure class="home-street-sketch"><img src="${homeStreetSketch}" alt="River's hand-drawn sketch of buildings and a city street"></figure><section class="expertise-intro" aria-labelledby="expertise-heading"><p class="eyebrow">EXPERTISE / CAPABILITIES & PRACTICE</p><h2 id="expertise-heading">What I do.</h2><p>Approach, practical experience, and selected evidence across five fields.</p><nav class="jump-links" aria-label="Expertise fields">${expertise.map((e,i)=>`<a href="#home/${e.id}">0${i+1} ${escape(e.short)}</a>`).join('')}</nav></section></div><section class="expertise-list" lang="en" aria-label="Capabilities and practice">${expertise.map((e,i)=>`<article class="expertise-card${e.id === 'writing' ? ' expertise-card--linked' : ''}" id="${e.id}"><div class="field-heading"><p class="eyebrow">0${i+1} / FIELD</p><h3>${e.id === 'writing' ? `<a class="expertise-card-link" href="#writing">${escape(e.title)} <span aria-hidden="true">→</span></a>` : escape(e.title)}</h3><p>${escape(e.subtitle)}</p><div class="field-image field-image--${e.id}"><img src="${import.meta.env.BASE_URL}${escape(e.image)}" alt="${escape(e.imageAlt)}" loading="lazy" decoding="async"></div></div><div class="field-body"><div><h4>APPROACH</h4><p>${escape(e.approach)}</p></div><div><h4>PRACTICE</h4>${e.practice.split('\n\n').map(paragraph => `<p>${escape(paragraph).replace(/\*([^*]+)\*/g, '<em>$1</em>')}</p>`).join('')}</div><div><h4>EVIDENCE</h4><p class="evidence">${i===0 ? `<a href="${escape(links.linkedin)}">LinkedIn ↗</a><a href="${escape(links.odysseyDemo)}">Odyssey Demo ↗</a><a href="${escape(links.odyssey)}">Odyssey Docs ↗</a>` : i===1 ? `<a href="${escape(links.odysseyMark)}">Odyssey Mark ↗</a><a href="${escape(links.figma)}">Odyssey UI · Figma ↗</a><a href="${escape(links.portfolioDesign)}">Portfolio · Design Walkthrough ↗</a>` : i===4 ? `<a href="${escape(links.preface)}">Preface | Short Film &#8599;</a><a href="${escape(links.costOfAttention)}">The Cost of Attention | Animation &#8599;</a><a href="${escape(links.films)}">YouTube Channel ↗</a>` : i===2 ? `<a href="${escape(links.research)}">Research ↗</a><a href="${escape(links.sstm)}">SSTM ↗</a><a href="${escape(links.ad)}">AD ↗</a>` : i===3 ? `<a href="${escape(links.medium)}">Medium ↗</a><a href="${escape(links.river)}">River — Writing Archive ↗</a>` : `<a href="${escape(links.odyssey)}">Odyssey Docs ↗</a><a href="${escape(links.odysseyDemo)}">Demo ↗</a>`}</p></div></div></article>`).join('')}</section>`;
  if (page === 'work') return workPage(projectId);
  return aboutPage();
}

function bindStudioNotice() {
  const notice = document.querySelector<HTMLElement>('.studio-notice')!;
  const button = notice.querySelector<HTMLButtonElement>('button')!;
  const panel = notice.querySelector<HTMLElement>('.studio-notice-panel')!;
  let pinned = false;

  const setOpen = (open: boolean) => {
    panel.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };
  notice.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') setOpen(true);
  });
  notice.addEventListener('pointerleave', () => {
    if (!pinned) setOpen(false);
  });
  button.addEventListener('click', () => {
    pinned = !pinned;
    setOpen(pinned);
  });
  notice.addEventListener('studio-notice-dismiss', () => {
    pinned = false;
    setOpen(false);
  });
}

function bindWorkAlbum() {
  const album = document.querySelector<HTMLElement>('.work-album')!;
  const spreads = Array.from(album.querySelectorAll<HTMLElement>('.work-spread'));
  const markers = Array.from(album.querySelectorAll<HTMLButtonElement>('[data-project]'));
  const announcement = album.querySelector<HTMLElement>('[role="status"]')!;
  let index = spreads.findIndex(spread => spread.hasAttribute('data-current'));
  const animations = new Set<Animation>();

  function select(next: number, direction: number) {
    if (next === index) return;
    for (const animation of animations) animation.cancel();
    animations.clear();
    const outgoing = spreads[index];
    const incoming = spreads[next];
    outgoing.removeAttribute('data-current');
    outgoing.inert = true;
    incoming.setAttribute('data-current', '');
    incoming.inert = false;
    markers[index].setAttribute('aria-current', 'false');
    markers[next].setAttribute('aria-current', 'true');
    index = next;
    announcement.textContent = `${work.works[index].title}, ${index + 1} of ${spreads.length}`;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const resting = { opacity: 1, transform: 'none', visibility: 'visible' };
    for (const [spread, sign] of [[outgoing, -direction], [incoming, direction]] as const) {
      const offset = { opacity: 0, transform: `translateX(${sign * 24}px) rotateY(${sign * -3}deg)`, visibility: 'visible' };
      const animation = spread.animate(spread === incoming ? [offset, resting] : [resting, offset],
        { duration: 420, easing: 'cubic-bezier(.22,.7,.26,1)' });
      animations.add(animation);
      animation.onfinish = () => { animations.delete(animation); };
    }
  }

  for (const button of album.querySelectorAll<HTMLButtonElement>('[data-step]')) {
    button.addEventListener('click', () => {
      const step = Number(button.dataset.step);
      select((index + step + spreads.length) % spreads.length, step);
    });
  }
  markers.forEach((button, next) => {
    button.addEventListener('click', () => select(next, Math.sign(next - index)));
  });
  album.querySelector('.work-controls')!.addEventListener('keydown', event => {
    const key = (event as KeyboardEvent).key;
    if (key !== 'ArrowLeft' && key !== 'ArrowRight') return;
    event.preventDefault();
    const step = key === 'ArrowLeft' ? -1 : 1;
    select((index + step + spreads.length) % spreads.length, step);
  });
}

function render(focus = false) {
  const [hash, sectionId] = location.hash.slice(1).split('/');
  const page: Page = hash === 'capabilities' && import.meta.env.DEV ? 'home'
    : hash === 'contact' ? 'about'
    : hash === 'about' || hash === 'writing' ? hash
    : 'work';
  const projectId = page === 'work' && sectionId === 'medium' ? 'the-cost-of-connection' : sectionId;
  document.title = `${page === 'work' ? 'River’s Studio' : labels[page]} — ${profile.name}`;
  document.querySelector<HTMLDivElement>('#app')!.innerHTML = `<div class="shell ${page === 'home' ? 'is-home' : page === 'work' ? 'is-studio' : ''}"><header class="site-header"><a class="wordmark" href="#work"><span class="avatar"><img src="${import.meta.env.BASE_URL}avatar.jpg" alt="" width="44" height="44" decoding="async"></span><span>${escape(profile.name)}</span></a><nav aria-label="Main navigation">${pages.filter(p => p !== 'home' && p !== 'writing').map(p => `<a href="#${p}" ${p === page ? 'aria-current="page"' : ''}>${labels[p]}</a>`).join('')}<span aria-hidden="true">↗</span></nav></header><main id="main" tabindex="-1">${content(page, projectId)}</main><footer lang="en">${page === 'work' ? '<p class="studio-copyright">&copy; 2026 River. All rights reserved.<br>River Studio is an independent creative and research initiative.</p>' : ''}<span>${escape(profile.name)} / <a href="#about">ABOUT ↗</a></span></footer></div>`;
  bindFloatingContact();
  if (page === 'about') bindAboutYears();
  if (page === 'work') {
    bindStudioNotice();
    bindWorkAlbum();
  }
  if (focus) {
    document.querySelector<HTMLElement>('#main')!.focus({ preventScroll: true });
    const target = (page === 'work' || page === 'home') && projectId ? document.getElementById(projectId) : null;
    if (target) {
      target.tabIndex = -1;
      target.focus();
      target.scrollIntoView({ block: 'start' });
    } else window.scrollTo(0, 0);
  }
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    document.querySelector('.studio-notice')?.dispatchEvent(new Event('studio-notice-dismiss'));
  }
});
document.addEventListener('click', event => {
  const notice = document.querySelector('.studio-notice');
  if (notice && !notice.contains(event.target as Node)) {
    notice.dispatchEvent(new Event('studio-notice-dismiss'));
  }
});
window.addEventListener('hashchange', () => {
  // Skip-link targets must keep their native focus behavior.
  if (location.hash !== '#main') render(true);
});
render(Boolean(location.hash));
