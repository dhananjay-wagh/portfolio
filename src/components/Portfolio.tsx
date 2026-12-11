"use client";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import { Check, Code2, Copy, ExternalLink, Mail, MapPin, Menu, Moon, Sun, X } from "lucide-react";
import { GithubIcon, LinkedinIcon, XIcon } from "./BrandIcons";
import { projects, site, stack, type Project } from "@/data/site";
function ProjectArt({ id }: {
    id: string;
}) {
    if (id === "focus")
        return <div className="project-art focus-art" aria-hidden="true"><div className="art-caption">LESS NOISE.<br /><em>More focus.</em><span>A little room for what matters.</span></div><div className="focus-window"><div className="window-bar"><span>◉ focus</span><span>Workspace <i>✳</i></span></div><div className="workspace"><div className="workspace-title">Make room<br />for good work.</div><div className="timer">24<span>:</span>59</div><div className="timer-controls"><span>Deep work</span><b>Pause session</b></div><div className="task"><span>✓</span> One thing at a time <i>Today</i></div><div className="task"><span>○</span> Make something meaningful</div></div></div></div>;
    if (id === "fragment")
        return <div className="project-art fragment-art" aria-hidden="true"><div className="fragment-word">fragment<span>Objects for the interface.</span></div><div className="sample-button">Push a little <span>✳</span></div><div className="sticker">made<br /><em>to feel.</em></div><div className="tiny-card"><div className="orb"/><span>Small details,<br /><b>big feeling.</b></span></div><div className="sample-switch"><i /><span>Play mode</span></div><div className="spark">✳</div></div>;
    return <div className="project-art atlas-art" aria-hidden="true"><div className="atlas-caption">A place for<br /><em>your thinking.</em><span>Collect. Connect. Come back.</span></div><div className="notes-window"><div className="notes-sidebar"><b>✳ atlas</b><span>⌕ Search anything</span><span>All notes</span><span>Bookmarks</span><span>Connections</span><small>YOUR SPACES</small><span>◌ Personal</span><span>◌ Inspiration</span></div><div className="note-page"><span>Personal / A thought</span><b>Good ideas need<br />a little space.</b><p>A small collection of things<br />worth remembering.</p><div className="note-line"/><div className="note-line short"/><div className="note-label">✧ A work in progress</div></div></div></div>;
}
export default function Portfolio() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [projectFilter, setProjectFilter] = useState("All");
    const [stackFilter, setStackFilter] = useState("All");
    const [activeTech, setActiveTech] = useState("A few tools for turning ideas into things.");
    const [selected, setSelected] = useState<Project | null>(null);
    const [copied, setCopied] = useState(false);
    const [soundOn, setSoundOn] = useState(false);
    const projectDialog = useRef<HTMLDialogElement>(null);
    const contactDialog = useRef<HTMLDialogElement>(null);
    const audio = useRef<AudioContext | null>(null);
    const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const themeTransitionPending = useRef(false);
    useEffect(() => () => { if (copyTimer.current)
        clearTimeout(copyTimer.current); void audio.current?.close(); }, []);
    async function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
        // Keep repeated taps from starting overlapping snapshot animations.
        if (themeTransitionPending.current) return;
        const root = document.documentElement;
        const next = root.dataset.theme === "dark" ? "light" : "dark";
        const applyTheme = () => {
            root.dataset.theme = next;
            try {
                localStorage.setItem("portfolio-theme", next);
            } catch { /* Storage is optional. */ }
        };

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            typeof document.startViewTransition !== "function") {
            applyTheme();
            return;
        }

        // Keyboard activation uses the button centre instead of (0, 0).
        const bounds = event.currentTarget.getBoundingClientRect();
        const x = event.detail ? event.clientX : bounds.left + bounds.width / 2;
        const y = event.detail ? event.clientY : bounds.top + bounds.height / 2;
        const radius = Math.ceil(Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y),
        ));
        root.style.setProperty("--theme-reveal-x", `${x}px`);
        root.style.setProperty("--theme-reveal-y", `${y}px`);
        root.style.setProperty("--theme-reveal-radius", `${radius}px`);
        root.dataset.themeTransition = "active";
        themeTransitionPending.current = true;

        try {
            await document.startViewTransition(applyTheme).finished;
        } catch {
            // A skipped or unsupported transition must never block the toggle.
            applyTheme();
        } finally {
            delete root.dataset.themeTransition;
            root.style.removeProperty("--theme-reveal-x");
            root.style.removeProperty("--theme-reveal-y");
            root.style.removeProperty("--theme-reveal-radius");
            themeTransitionPending.current = false;
        }
    }
    function playTech(index: number, name: string, note: string) {
        setActiveTech(`${name} · ${note}`);
        if (!soundOn)
            return;
        try {
            audio.current ??= new AudioContext();
            const ctx = audio.current;
            void ctx.resume();
            const oscillator = ctx.createOscillator();
            const gain = ctx.createGain();
            oscillator.type = "sine";
            oscillator.frequency.value = 261.63 * Math.pow(2, [0, 2, 4, 7, 9, 12, 14, 16, 19, 21][index] / 12);
            gain.gain.setValueAtTime(0, ctx.currentTime);
            gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
            oscillator.connect(gain);
            gain.connect(ctx.destination);
            oscillator.start();
            oscillator.stop(ctx.currentTime + 0.5);
        }
        catch {
            setSoundOn(false);
        }
    }
    async function copyEmail() { if (!site.email)
        return; try {
        await navigator.clipboard.writeText(site.email);
        setCopied(true);
        if (copyTimer.current)
            clearTimeout(copyTimer.current);
        copyTimer.current = setTimeout(() => setCopied(false), 2500);
    }
    catch {
        setCopied(false);
    } }
    function openProject(project: Project) { setSelected(project); projectDialog.current?.showModal(); }
    function socialLink(url: string, label: string, icon: React.ReactNode) { return url ? <a href={url} target="_blank" rel="noreferrer" aria-label={label}>{icon}<span>{label}</span></a> : <button onClick={() => contactDialog.current?.showModal()} aria-label={`${label} — details coming soon`}>{icon}<span>{label}</span></button>; }
    return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="page-shell" id="top">
      <header className="site-header"><a href="#top" className="wordmark">{site.shortName}<span>.</span></a><div className="header-actions"><span className="header-note">a little corner of the internet</span><button className="icon-button theme-toggle" aria-label="Toggle color theme" onClick={toggleTheme}><Sun className="sun" size={18}/><Moon className="moon" size={18}/></button><span className="header-divider"/><button className="icon-button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button></div>{menuOpen && <nav id="main-navigation" className="navigation" aria-label="Main navigation">{["About", "Projects", "Toolkit", "Contact"].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}<span>{item === "Contact" ? "Say hello" : "Take a look"}</span></a>)}</nav>}</header>
      <main id="main">
        <div className="banner-wrap"><Image className="landscape" src="/valley.webp" alt="An illustrated emerald valley with misty mountains, a quiet river, and cascading waterfalls" width={2172} height={724} priority/><div className="banner-bottom"><span>PAUSE. TAKE A BREATH.</span><span>A NEW PERSPECTIVE.</span></div></div>
        <section className="identity" aria-labelledby="name"><div className="avatar" aria-hidden="true"><span>{site.initials}</span><i>✳</i></div><div className="identity-copy"><div className="hello">HELLO, I&apos;M</div><h1 id="name">{site.name}</h1><p className="role">{site.role}<span className="cursor"/></p><p className="location"><MapPin size={12}/>{site.location}</p></div><span className="preview-badge">Portfolio preview</span></section>
        <section id="about" className="section-block"><div className="section-heading"><h2>About</h2><span>A little introduction</span></div><div className="about-copy">{site.about.map((text, index) => <p key={text}><span className="bullet">{index === 0 ? "✳" : "·"}</span>{text}</p>)}</div><div className="about-foot"><span className="handwritten">Always a work in progress.</span><span className="small-flower" aria-hidden="true">✳</span></div></section>
        <section aria-label="Find me online" className="social-strip">{socialLink(site.github, "GitHub", <GithubIcon size={20}/>)}{socialLink(site.linkedin, "LinkedIn", <LinkedinIcon size={20}/>)}{socialLink(site.twitter, "X / Twitter", <XIcon size={18}/>)}{socialLink(site.email ? `mailto:${site.email}` : "", "Email", <Mail size={20}/>)}</section>
        <section id="projects" className="section-block projects-section"><div className="section-heading"><h2>Selected work<span className="heading-dot">.</span></h2><span>Ideas, brought to life</span></div><div className="section-intro"><p>Some things I&apos;d love to put into the world.</p><span className="concept-label">ILLUSTRATIVE PROJECTS</span></div><div className="filter-row" aria-label="Filter projects">{["All", "Web apps", "Components"].map(filter => <button key={filter} aria-pressed={projectFilter === filter} className={projectFilter === filter ? "filter active" : "filter"} onClick={() => setProjectFilter(filter)}>{filter}</button>)}</div><div className="project-list">{projects.filter(project => projectFilter === "All" || project.category === projectFilter).map(project => <article className="project" key={project.id}><button className="project-preview" aria-label={`Explore ${project.name} concept`} onClick={() => openProject(project)}><ProjectArt id={project.id}/><span className="preview-overlay">Explore concept <ExternalLink size={15}/></span></button><div className="project-title-row"><h3><button onClick={() => openProject(project)}>{project.name}</button></h3><span className="project-state">Concept project</span></div><p className="project-subtitle">{project.subtitle}</p><p className="project-description">{project.description}</p><div className="project-bottom"><div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><button className="icon-button project-detail" aria-label={`Read about ${project.name}`} onClick={() => openProject(project)}><Code2 size={18}/></button></div></article>)}</div></section>
        <section id="toolkit" className="section-block toolkit"><div className="section-heading"><h2>The toolkit</h2><button className="sound-button" aria-pressed={soundOn} onClick={() => setSoundOn(!soundOn)}>{soundOn ? "♫ Sound on" : "♫ Sound off"}</button></div><p className="muted section-description">A sample stack. Click around, make a little music.</p><div className="filter-row" aria-label="Filter toolkit">{["All", "Frontend", "Backend", "Design", "Tools"].map(filter => <button key={filter} className={stackFilter === filter ? "filter active" : "filter"} aria-pressed={stackFilter === filter} onClick={() => setStackFilter(filter)}>{filter}</button>)}</div><div className="tech-grid">{stack.map((tech, index) => (stackFilter === "All" || tech.category === stackFilter) && <button className="tech" key={tech.name} onClick={() => playTech(index, tech.name, tech.note)}><span className="tech-mark" style={{ color: tech.color }}>{tech.mark}</span><span>{tech.name}</span></button>)}</div><p className="tech-note" aria-live="polite">{activeTech}</p></section>
        <section id="contact" className="contact-section"><span className="contact-flower" aria-hidden="true">✳</span><p className="eyebrow">GOOD THINGS START WITH A CONVERSATION</p><h2>Have something<br /><em>in mind?</em></h2><p>An idea, an opportunity, or just a hello.<br />There&apos;s always room for a good conversation.</p><button className="contact-button" onClick={() => contactDialog.current?.showModal()}><Mail size={17}/> Let&apos;s talk</button><div className="contact-rule"><span>Here&apos;s to making good things.</span></div></section>
      </main><footer className="site-footer"><span>Made with care & a little curiosity.</span><a href="#top">Back to top</a><span>© {new Date().getFullYear()} {site.shortName}</span></footer>
    </div>
    <dialog ref={projectDialog} className="detail-dialog" onClick={event => { if (event.target === event.currentTarget)
        projectDialog.current?.close(); }} aria-labelledby="project-dialog-title"><div className="dialog-inner"><button className="dialog-close icon-button" aria-label="Close project details" onClick={() => projectDialog.current?.close()}><X size={20}/></button>{selected && <><span className="eyebrow">ILLUSTRATIVE PROJECT</span><h2 id="project-dialog-title">{selected.name}</h2><p className="dialog-subtitle">{selected.subtitle}</p><ProjectArt id={selected.id}/>{selected.details.map(detail => <p key={detail}>{detail}</p>)}<div className="tags">{selected.tags.map(tag => <span key={tag}>{tag}</span>)}</div></>}</div></dialog>
    <dialog ref={contactDialog} className="detail-dialog contact-dialog" onClick={event => { if (event.target === event.currentTarget)
        contactDialog.current?.close(); }} aria-labelledby="contact-dialog-title"><div className="dialog-inner"><button className="dialog-close icon-button" aria-label="Close contact details" onClick={() => contactDialog.current?.close()}><X size={20}/></button><span className="dialog-flower" aria-hidden="true">✳</span><h2 id="contact-dialog-title">Hello, there.</h2>{site.email ? <><p>Have an idea or an opportunity? Get in touch.</p><a className="email-link" href={`mailto:${site.email}`}>{site.email}</a><button className="contact-button" onClick={copyEmail}>{copied ? <Check size={16}/> : <Copy size={16}/>}{copied ? "Email copied" : "Copy email"}</button></> : <><p>This little corner is still taking shape.</p><p>Contact and social details will be added soon. For now, enjoy a look around.</p><button className="contact-button" onClick={() => contactDialog.current?.close()}>Keep exploring</button></>}</div></dialog>
  </>;
}
