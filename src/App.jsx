import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from '@phosphor-icons/react/dist/csr/ArrowUpRight';
import { ArrowRight } from '@phosphor-icons/react/dist/csr/ArrowRight';
import { ArrowLeft } from '@phosphor-icons/react/dist/csr/ArrowLeft';
import { CaretRight } from '@phosphor-icons/react/dist/csr/CaretRight';
import { Sun } from '@phosphor-icons/react/dist/csr/Sun';
import { Moon } from '@phosphor-icons/react/dist/csr/Moon';
import { List } from '@phosphor-icons/react/dist/csr/List';
import { X } from '@phosphor-icons/react/dist/csr/X';
import { Cursor } from '@phosphor-icons/react/dist/csr/Cursor';
import { GithubLogo } from '@phosphor-icons/react/dist/csr/GithubLogo';
import { LinkedinLogo } from '@phosphor-icons/react/dist/csr/LinkedinLogo';
import { Code } from '@phosphor-icons/react/dist/csr/Code';
import { Stack } from '@phosphor-icons/react/dist/csr/Stack';
import { DeviceMobile } from '@phosphor-icons/react/dist/csr/DeviceMobile';
import { Cube } from '@phosphor-icons/react/dist/csr/Cube';
import { Copy } from '@phosphor-icons/react/dist/csr/Copy';
import { Check } from '@phosphor-icons/react/dist/csr/Check';
import { projects, projectFilters, expertise, links } from './content';
import { Cockatiel } from './Cockatiel';

gsap.registerPlugin(ScrollTrigger);

function Signature() {
  return <span className="signature">Mohcine.</span>;
}

function Modal({ open, onClose, className, label, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return <dialog ref={ref} className={className} aria-label={label}
    onCancel={e => { e.preventDefault(); onClose(); }}
    onClick={e => { if (e.target === ref.current) onClose(); }}>
    <div className="dialog-inner">{children}</div>
  </dialog>;
}

function ContactModal({ open, onClose, initialEmail }) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('');
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch { setStatus(`Vous pouvez copier cette adresse : ${links.email}`); }
  }
  function submit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const subject = `Parlons de votre projet — ${form.get('name')}`;
    const body = `Bonjour Mohcine,\n\n${form.get('message')}\n\n${form.get('name')}\n${form.get('email')}`;
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus('Votre message est prêt dans votre messagerie. Il vous reste à l’envoyer. Vous pouvez aussi utiliser l’adresse ci-dessus.');
  }
  return <Modal open={open} onClose={onClose} className="contact-dialog" label="Parlons de votre projet">
    <button className="icon-button dialog-close" onClick={onClose} aria-label="Fermer le formulaire"><X size={22} /></button>
    <p className="mono section-label">LE DÉBUT DE QUELQUE CHOSE DE BIEN</p>
    <h2>Une idée en tête ?<br />Parlons-en.</h2>
    <div className="email-copy"><a href={`mailto:${links.email}`}>{links.email}</a><button className="icon-button" onClick={copyEmail} aria-label="Copier l’adresse email">{copied ? <Check size={20} /> : <Copy size={20} />}</button></div>
    <form className="contact-form" onSubmit={submit}>
      <label>Votre nom<input name="name" autoComplete="name" required placeholder="Comment vous appelez-vous ?" /></label>
      <label>Votre email<input key={initialEmail} name="email" type="email" autoComplete="email" required defaultValue={initialEmail} placeholder="vous@exemple.com" /></label>
      <label>Votre projet<textarea name="message" required rows={4} placeholder="Racontez-moi ce que vous aimeriez créer…" /></label>
      <button className="button button-blue" type="submit">PRÉPARER MON MESSAGE <ArrowUpRight size={18} /></button>
      <p className="form-note" aria-live="polite">{status || 'Ce formulaire ouvre votre application de messagerie.'}</p>
    </form>
  </Modal>;
}

function ProjectModal({ project, onClose }) {
  return <Modal open={!!project} onClose={onClose} className="project-dialog" label={project ? `Projet ${project.title}` : 'Projet'}>
    {project ? <>
      <button className="icon-button dialog-close" onClick={onClose} aria-label="Fermer le projet"><X size={22} /></button>
      <div className={`project-dialog-cover ${project.color}`}>
        {project.image ? <img src={project.image} alt={project.alt} /> : <project.icon size={112} weight="light" />}
        <span className="project-dialog-title">{project.title}</span>
      </div>
      <div className="project-dialog-body">
        <p className="mono section-label">{project.category}</p><h2>{project.tagline}</h2>
        <p className="project-description">{project.description}</p>
        <div className="technology-list">{project.stack.map(tech => <span className="mono" key={tech}>{tech}</span>)}</div>
        <h3>Dans ce projet</h3><ul className="feature-list">{project.features.map(feature => <li key={feature}><CaretRight size={16} />{feature}</li>)}</ul>
        <a className="button button-blue" href={project.url} target="_blank" rel="noreferrer">EXPLORER LE CODE <GithubLogo size={19} /></a>
      </div>
    </> : null}
  </Modal>;
}

export function App() {
  const shell = useRef(null);
  const track = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('Tous');
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('mohcine-theme-v1') || 'dark'; } catch { return 'dark'; }
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('mohcine-theme-v1', theme); } catch { /* Storage can be disabled. */ }
  }, [theme]);
  useEffect(() => {
    const previous = document.body.style.overflow;
    if (menuOpen || contactOpen || selectedProject) document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [menuOpen, contactOpen, selectedProject]);
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.hero-line > span', { yPercent: 112, stagger: .14, duration: 1.15, ease: 'power4.out', delay: .12 });
        gsap.from('.hero-intro, .hero-stack, .hero-contact', { opacity: 0, y: 20, stagger: .12, duration: .8, delay: .6, ease: 'power3.out' });
        document.querySelectorAll('[data-reveal]').forEach(element => {
          gsap.from(element, { y: 32, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 93%', once: true } });
        });
      }, shell);
      return () => ctx.revert();
    });
    return () => media.revert();
  }, []);
  function openContact() { setMenuOpen(false); setContactOpen(true); }
  async function copyEmail() {
    try { await navigator.clipboard.writeText(links.email); setCopied(true); setTimeout(() => setCopied(false), 2400); }
    catch { window.location.href = `mailto:${links.email}`; }
  }
  const visibleProjects = projects.filter(project => filter === 'Tous' || project.domains.includes(filter));
  const navItems = [['Projets', '#projets'], ['À propos', '#a-propos'], ['Expertises', '#expertises']];

  return <>
    <a className="skip-link" href="#main">Aller au contenu</a>
    <div ref={shell} className={`site-shell ${menuOpen ? 'menu-is-open' : ''}`}>
      <header className="header wrap">
        <a href="#" className="home-link" aria-label="Mohcine Khafif — Accueil">
          <Signature />
          <img className="nav-cockatiel" src="/images/calopsitte-jaune-nav.png" alt="" width="160" height="240" aria-hidden="true" decoding="async" />
        </a>
        <nav aria-label="Navigation principale" className="desktop-nav"><a href="#projets">PROJETS</a><a href="#a-propos">À PROPOS</a></nav>
        <div className="header-actions">
          <button className="button button-blue nav-contact" onClick={openContact}>CONTACT</button>
          <button className="icon-button theme-toggle" onClick={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre'}>{theme === 'dark' ? <Sun size={19} weight="fill" /> : <Moon size={19} weight="fill" />}</button>
          <button className="icon-button menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Ouvrir le menu" aria-expanded={menuOpen}><List size={21} /></button>
        </div>
      </header>
      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <h1 id="hero-title"><span className="hero-line"><span>Vos idées méritent</span></span><span className="hero-line"><span>d’aller <span className="outlined-word">plus loin<span className="collaborator" aria-hidden="true"><Cursor size={22} weight="fill" /><span className="mono">MOHCINE <img src="/images/mohcine.jpg" alt="" width="20" height="20" /></span></span></span>.</span></span></h1>
          <p className="hero-intro">Moi, c’est Mohcine Khafif. Développeur full stack & mobile.<br className="desktop-break" /> Je transforme vos idées en expériences digitales soignées,<br className="desktop-break" /> du premier pixel à la dernière ligne de code.</p>
          <div className="hero-stack mono" aria-label="Mes technologies principales">
            <span><Code className="stack-icon blue" size={23} weight="bold" />REACT & NEXT.JS</span>
            <span><Stack className="stack-icon green" size={23} weight="bold" />SPRING BOOT & .NET</span>
            <span><DeviceMobile className="stack-icon pink" size={23} weight="bold" />REACT NATIVE</span>
            <span><Cube className="stack-icon orange" size={23} weight="bold" />DOCKER & CLOUD</span>
          </div>
          <form className="hero-contact" onSubmit={e => { e.preventDefault(); setContactOpen(true); }}>
            <label className="sr-only" htmlFor="hero-email">Votre adresse email</label>
            <input id="hero-email" type="email" placeholder="VOTRE ADRESSE EMAIL" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} />
            <button className="button button-blue" type="submit">PARLONS PROJET <ArrowUpRight size={17} /></button>
          </form>
        </section>
        <section id="a-la-une" className="featured-section wrap" aria-label="Projets à la une">
          <div className="featured-grid">{projects.slice(0,2).map((project,index) => <button className={`featured-card ${project.color}`} key={project.id} onClick={() => setSelectedProject(project)} data-reveal aria-label={`Découvrir ${project.title}`}>
            <img className="featured-image" src={project.image} alt={project.alt} fetchPriority={index === 0 ? 'high' : 'auto'} />
            <span className="project-chip mono">{project.category}</span>
            <span className="featured-content"><span className="project-wordmark">{project.title}{project.id === 'flancer' ? <span className="wordmark-dot">.</span> : null}</span><span className="featured-bottom"><span className="featured-tagline">{project.tagline}</span><span className="project-open"><ArrowUpRight size={29} /><span className="mono">VOIR LE PROJET</span></span></span></span>
          </button>)}</div>
          <div className="facts" data-reveal><div><strong>19</strong><span>dépôts publics sur GitHub</span></div><div><strong>Web + Mobile</strong><span>une vision, plusieurs écrans</span></div><div><strong>Full stack</strong><span>de l’interface à l’architecture</span></div><div><strong>100 %</strong><span>passionné par ce que je construis</span></div></div>
        </section>
        <section className="project-section wrap" id="explorations" aria-labelledby="projects-title">
          <div className="section-heading" data-reveal><div><p className="mono section-label">UNE SÉLECTION DE MON GITHUB</p><h2 id="projects-title">Des idées.<br />Du code. Du concret.</h2></div><p>Des interfaces aux API,<br className="desktop-break" /> du web au mobile : une sélection<br className="desktop-break" /> de mes projets les plus aboutis.</p></div>
          <div className="project-toolbar" id="projets" data-reveal><div className="filters" aria-label="Filtrer les projets">{projectFilters.map(f => <button key={f} className={`mono filter ${f === filter ? 'active' : ''}`} onClick={() => setFilter(f)} aria-pressed={f === filter}>{f}</button>)}</div><span className="mono archive-count">{String(visibleProjects.length).padStart(2,'0')} {visibleProjects.length > 1 ? 'PROJETS' : 'PROJET'}</span></div>
          <div className="archive-grid" aria-live="polite">{visibleProjects.map(project => <button className="archive-card" key={project.id} onClick={() => setSelectedProject(project)} aria-label={`Découvrir ${project.title}`}>
            <span className={`archive-visual ${project.color}`}>{project.image ? <img src={project.image} alt={project.alt} loading="lazy" /> : <project.icon size={92} weight="light" />}<span className="archive-visual-name">{project.title}</span><span className="archive-arrow"><ArrowUpRight size={25} /></span></span>
            <span className="mono archive-category">{project.category}</span><span className="archive-title">{project.tagline}</span><span className="archive-description">{project.short}</span><span className="mono archive-stack">{project.stack.slice(0,3).join(' / ')}</span>
          </button>)}</div>
          <div className="center"><a className="button button-blue" href={links.github} target="_blank" rel="noreferrer">TOUT VOIR SUR GITHUB <ArrowUpRight size={18} /></a></div>
        </section>
        <section id="expertises" className="expertise-section">
          <div className="wrap"><div className="section-heading" data-reveal><div><p className="mono section-label">CE QUE JE FAIS</p><h2>Du beau à l’écran.<br />Du solide derrière.</h2></div><p>Une approche complète du développement,<br className="desktop-break" /> pour des produits aussi agréables à utiliser<br className="desktop-break" /> qu’à faire évoluer.</p></div>
            <div className="expertise-controls"><span className="mono">DU CONCEPT AU DÉPLOIEMENT</span><div><button className="icon-button" onClick={() => track.current?.scrollBy({left:-360,behavior:'smooth'})} aria-label="Expertise précédente"><ArrowLeft size={18} /></button><button className="icon-button" onClick={() => track.current?.scrollBy({left:360,behavior:'smooth'})} aria-label="Expertise suivante"><ArrowRight size={18} /></button></div></div>
          </div><div className="expertise-track" ref={track} tabIndex={0} aria-label="Mes domaines d’expertise">{expertise.map((item,index) => <article className={`expertise-card expertise-${index}`} key={item.title}><div className="expertise-top"><span className="mono">0{index+1} /</span><item.icon size={31} weight="light" /></div><h3>{item.title}</h3><p>{item.description}</p><span className="mono expertise-stack">{item.stack}</span></article>)}</div>
        </section>
        <section id="a-propos" className="about-section wrap" data-reveal><p className="mono section-label">DERRIÈRE LE CODE</p><div className="about-grid"><div className="about-avatar"><img src="/images/mohcine.jpg" alt="Avatar GitHub de Mohcine Khafif" loading="lazy" width="460" height="460" /><span className="mono avatar-caption">MOHCINE KHAFIF<br /><span>FULL STACK & MOBILE DEVELOPER</span></span><a href={links.github} className="avatar-link" aria-label="Mon profil GitHub" target="_blank" rel="noreferrer"><GithubLogo size={22} /></a></div><div className="about-copy"><h2>Curieux par nature.<br />Développeur par passion.</h2><p>J’aime comprendre comment les choses fonctionnent. Et encore plus les construire. Du web au mobile, je développe des applications qui relient une idée à un usage concret.</p><p>React et Next.js côté interface, Spring Boot et .NET côté serveur, React Native dans la poche. Aujourd’hui, j’explore aussi les microservices, le cloud et l’intégration de l’IA.</p><a className="text-link mono" href={links.linkedin} target="_blank" rel="noreferrer">FAISONS CONNAISSANCE <ArrowUpRight size={18} /></a></div></div></section>
        <section className="contact-section wrap" id="contact" data-reveal><p className="mono section-label">ET SI ON CRÉAIT LA SUITE ?</p><h2>Votre prochaine idée.<br /><span>Notre prochain projet.</span></h2><div className="contact-bottom"><p>Un site, une application, une idée à faire grandir.<br />Tout commence par une conversation.</p><button className="button button-blue" onClick={openContact}>PARLONS-EN <ArrowUpRight size={19} /></button></div></section>
      </main>
      <footer className="footer" id="footer"><div className="wrap footer-top"><div className="footer-email"><p className="mono section-label">UNE LIGNE SUFFIT</p><a href={`mailto:${links.email}`}>{links.email}</a><button className="text-link mono copy-email" onClick={copyEmail}>{copied ? 'ADRESSE COPIÉE' : 'COPIER L’ADRESSE'}{copied ? <Check size={15} /> : <Copy size={15} />}</button></div><div className="footer-column"><p className="mono section-label">EXPLORER</p>{navItems.map(([label,href]) => <a className="mono" key={href} href={href}>{label} <CaretRight size={15}/></a>)}</div><div className="footer-column"><p className="mono section-label">SE RETROUVER</p><a className="mono" href={links.github} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={15}/></a><a className="mono" href={links.linkedin} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={15}/></a><a className="mono" href={`mailto:${links.email}`}>EMAIL <ArrowUpRight size={15}/></a></div></div><div className="wrap footer-meta mono"><span>CONÇU AVEC CURIOSITÉ. CODÉ AVEC SOIN.</span><a href="#">RETOUR EN HAUT <ArrowUpRight size={15}/></a><span>© {new Date().getFullYear()} MOHCINE KHAFIF</span></div><div className="footer-signature"><span className="footer-wordmark" aria-hidden="true"><Signature /></span><Cockatiel /></div></footer>
    </div>
    <Modal open={menuOpen} onClose={() => setMenuOpen(false)} className="menu-dialog" label="Menu de navigation"><div className="menu-top"><Signature /><button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Fermer le menu"><X size={23}/></button></div><nav aria-label="Navigation du menu">{[...navItems,['Contact','#contact']].map(([label,href],i) => <a href={href} key={href} onClick={() => setMenuOpen(false)}><span className="mono">0{i+1}</span>{label}<ArrowUpRight size={26}/></a>)}</nav><div className="menu-bottom"><p className="mono">UNE IDÉE ? ÉCRIVEZ-MOI.</p><a href={`mailto:${links.email}`}>{links.email}</a><div><a href={links.github} aria-label="GitHub" target="_blank" rel="noreferrer"><GithubLogo size={23}/></a><a href={links.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><LinkedinLogo size={23}/></a></div></div></Modal>
    <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} initialEmail={email}/>
    <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)}/>
  </>;
}
