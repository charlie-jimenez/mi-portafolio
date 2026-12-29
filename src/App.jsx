// src/App.jsx
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { portfolioData } from './data';
import HeroOrb from './components/hero/HeroOrb.jsx';
import './App.css';

const heroFullName = 'Andrés Jiménez';
const [heroFirstName, heroLastName] = heroFullName.toLocaleUpperCase('es').split(' ');

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('idle');
  const [selectedTag, setSelectedTag] = useState('Todos');


  const allTags = ['Todos', ...new Set(portfolioData.projects.flatMap(p => p.tags))];
  const projectRefs = useRef([]);

  // Referencias para animar la portada
  const heroRef = useRef(null);
  const heroNameRef = useRef(null);
  const heroRoleRef = useRef(null);
  const heroDescriptionRef = useRef(null);
  const heroActionsRef = useRef(null);
  const heroScrollRef = useRef(null);


  const filteredProjects = selectedTag === 'Todos' 
    ? portfolioData.projects 
    : portfolioData.projects.filter(p => p.tags.includes(selectedTag));

  useEffect(() => {
    gsap.fromTo(
      projectRefs.current.filter(Boolean),
      { y: 26, opacity: 0, scale: 0.98 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.12,
        clearProps: 'transform,opacity,scale'
      }
    );
  }, [selectedTag]);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;

    const context = gsap.context(() => {
      const heroElements = [
        heroRoleRef.current,
        heroDescriptionRef.current,
        heroActionsRef.current,
        heroScrollRef.current
      ].filter(Boolean);
      const nameLetters = hero.querySelectorAll('.hero-name-char');
      const media = gsap.matchMedia();

      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          nameLetters,
          {
            autoAlpha: 0,
            y: 22,
            z: -90,
            rotateX: -68,
            filter: 'brightness(2.1)',
            textShadow: '0 0 18px rgba(103, 232, 249, 0.65)'
          },
          {
            autoAlpha: 1,
            y: 0,
            z: 0,
            rotateX: 0,
            filter: 'brightness(1)',
            textShadow: '0 0 0 rgba(103, 232, 249, 0)',
            duration: 0.78,
            ease: 'power3.out',
            stagger: 0.055,
            clearProps: 'transform,opacity,filter,textShadow'
          }
        );

        gsap.fromTo(
          heroElements,
          { autoAlpha: 0, y: 24 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            stagger: 0.13,
            delay: 0.13,
            clearProps: 'all'
          }
        );
      });

      return () => media.revert();
    }, hero);

    return () => context.revert();
  }, []);

  const handleProjectEnter = (event) => {
    gsap.to(event.currentTarget, {
      y: -8,
      scale: 1.01,
      duration: 0.28,
      ease: 'power2.out'
    });
  };

  const handleProjectLeave = (event) => {
    gsap.to(event.currentTarget, {
      y: 0,
      scale: 1,
      duration: 0.28,
      ease: 'power2.out'
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setFormStatus('sending');
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });
    }, 1800);
  };

  // ICONO TRINITY STARTUP
  const TrinityIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="trinityGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="50%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
      <path d="M50 12 L82 68 L70 75 L50 40 L30 75 L18 68 Z" fill="url(#trinityGrad)" opacity="0.9" />
      <path d="M50 12 L62 32 L40 70 L65 70 L72 82 L28 82 L18 68 Z" fill="url(#trinityGrad)" />
      <path d="M50 40 L60 58 L72 51 L50 12 L28 51 L40 58 Z" fill="url(#trinityGrad)" />
      <path d="M50 15 C52 15 54 16 55 18 L83 66 C85 69 84 73 81 75 L71 81 C68 83 64 82 62 79 L50 58 L38 79 C36 82 32 83 29 81 L19 75 C16 73 15 69 17 66 L45 18 C46 16 48 15 50 15 Z" stroke="url(#trinityGrad)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );

  // ICONO INSTAGRAM
  const InstagramIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="instaGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="30%" stopColor="#EF4444" />
          <stop offset="60%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>
      <rect width="24" height="24" rx="7" fill="url(#instaGrad)" />
      <rect x="5" y="5" width="14" height="14" rx="4" stroke="white" strokeWidth="2" />
      <circle cx="12" cy="12" r="3" stroke="white" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1" fill="white" />
    </svg>
  );

  const FacebookIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="7" fill="#1877F2" />
      <path d="M13.5 20V13H16L16.5 9.5H13.5V7.5C13.5 6.7 13.9 6 15.2 6H16.6V2.9C16.1 2.8 15.2 2.7 14.1 2.7C11.7 2.7 10.1 4.1 10.1 7V9.5H7.4V13H10.1V20H13.5Z" fill="white" />
    </svg>
  );

  const WhatsAppIcon = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="7" fill="#25D366" />
      <path d="M17.8 15.7C17.4 16.4 16.6 16.8 15.8 16.9C15.3 16.9 14.8 16.8 14.3 16.7C13.2 16.5 12.1 16 11.2 15.2C10.4 14.4 9.8 13.4 9.4 12.3C9.3 11.8 9.2 11.3 9.2 10.8C9.2 10.1 9.6 9.3 10.2 8.9L10.6 8.6C10.9 8.4 11.3 8.4 11.6 8.6L12.6 9.4C12.9 9.6 13.1 10 13 10.4L12.8 11C12.7 11.3 12.8 11.6 13 11.9L13.6 12.7C13.9 13 14.2 13.3 14.5 13.5L15.3 14.1C15.6 14.3 16 14.2 16.2 13.9L16.9 12.9C17.1 12.6 17.5 12.5 17.8 12.7L18.8 13.3C19.1 13.5 19.2 13.9 19 14.2L18.5 15C18.3 15.4 18.1 15.6 17.8 15.7ZM12.9 5.7C11.3 5.9 9.8 6.7 8.8 8C7.8 9.1 7.2 10.5 7.1 12.1C7 13.6 7.5 15.1 8.5 16.3L8.7 16.5L8.1 19L10.7 18.4L10.9 18.5C11.8 18.9 12.9 19.1 14 19.1C15.5 19.1 17 18.6 18.2 17.6C19.4 16.5 20 15 20 13.3C20 12.1 19.7 10.9 19.1 9.8C18.5 8.7 17.6 7.8 16.5 7.2C15.4 6.6 14.2 6.3 12.9 5.7Z" fill="white" fillOpacity="0.95"/>
    </svg>
  );

  return (
    /* CAMBIO ESTRATÉGICO: duration-[2500ms] para un difuminado súper lento de 2.5 segundos */
    <div className={`min-h-screen transition-all duration-[2500ms] ease-in-out ${
      darkMode ? 'bg-[#030712] text-slate-100' : 'bg-slate-50 text-slate-900'
    } font-sans antialiased selection:bg-blue-500/30 relative overflow-x-hidden`}>
      
      {/* LUCES DE FONDO LENTAS */}
      <div className={`absolute top-0 left-1/4 w-96 h-96 rounded-full blur-[120px] pointer-events-none transition-all duration-[2500ms] ${
        darkMode ? 'bg-blue-600/10' : 'bg-blue-600/5'
      }`} />
      <div className={`absolute top-[60vh] right-1/4 w-96 h-96 rounded-full blur-[150px] pointer-events-none transition-all duration-[2500ms] ${
        darkMode ? 'bg-emerald-500/5' : 'bg-emerald-500/4'
      }`} />

      {/* NAVBAR */}
      <header className={`sticky top-0 z-40 backdrop-blur-lg border-b transition-all duration-[2500ms] ${
        darkMode ? 'bg-[#030712]/70 border-slate-800/50' : 'bg-white/70 border-slate-200'
      }`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className={`text-lg font-black tracking-widest transition-colors duration-[2500ms] ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            {portfolioData.name.toUpperCase()}<span className="text-blue-500">.</span>
          </span>
          
          <div className="flex items-center gap-6">
            <nav className="hidden md:flex gap-6 text-xs font-mono uppercase tracking-wider text-slate-400">
              <a href="#about" className="hover:text-blue-500 transition-colors">// sobre_mí</a>
              <a href="#skills" className="hover:text-blue-500 transition-colors">// skills</a>
              <a href="#projects" className="hover:text-blue-500 transition-colors">// proyectos</a>
              <a href="#digital-hub" className="hover:text-blue-500 transition-colors">// agencia</a>
            </nav>

            <div className="flex items-center gap-3 border-l border-slate-700/50 pl-4 h-5">
              <a href={portfolioData.links.agency} target="_blank" rel="noreferrer" title="Trinity Startup" className="hover:scale-110 transition-transform">
                <TrinityIcon className="w-5 h-5" />
              </a>
              <a href={portfolioData.links.instagram} target="_blank" rel="noreferrer" title="Instagram" className="hover:scale-110 transition-transform">
                <InstagramIcon className="w-4 h-4 rounded-[4px]" />
              </a>
            </div>

            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`px-3 py-1 rounded-full border text-[10px] font-mono font-bold transition-all duration-500 active:scale-95 ${
                darkMode ? 'border-slate-800 bg-slate-900/60 text-amber-400 hover:border-slate-700' : 'border-slate-300 bg-white text-indigo-950'
              }`}
            >
              {darkMode ? '☀️ Claro' : '🌙 Oscuro'}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        ref={heroRef}
        className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden border-b border-white/10 bg-[#020617] py-16 text-white sm:py-20"
      >
        <HeroOrb />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#020617]/75 via-[#020617]/36 to-[#020617]/10" />
        <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#020617]/25 via-transparent to-[#020617]/35" />

        <div className="relative z-10 mx-auto flex w-[calc(100%-3rem)] max-w-[1110px] items-center py-8 sm:w-[82%] lg:w-[69%]">
          <div className="relative z-10 max-w-2xl py-8 text-left">
            <p className="mb-6 flex items-center gap-3 font-mono text-[10px] uppercase text-cyan-200/80 sm:text-xs">
              <span className="h-px w-8 bg-cyan-300/70" />
              Portafolio / Desarrollo digital
            </p>
            <h1 ref={heroNameRef} aria-label={heroFullName} lang="es" translate="no" className="text-6xl font-black uppercase leading-[0.92] text-white sm:text-7xl lg:text-8xl">
              <span aria-hidden="true" className="block whitespace-nowrap">
                {Array.from(heroFirstName).map((letter, index) => (
                  <span key={`first-${index}`} className="hero-name-char inline-block [backface-visibility:hidden] [transform-style:preserve-3d]">
                    {letter}
                  </span>
                ))}
              </span>
              <span aria-hidden="true" className="mt-2 block bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text font-light text-transparent">
                {Array.from(heroLastName).map((letter, index, letters) => (
                  <span
                    key={`last-${index}`}
                    className="hero-name-char inline-block bg-gradient-to-r from-white via-cyan-100 to-cyan-300 bg-clip-text text-transparent [backface-visibility:hidden] [transform-style:preserve-3d]"
                    style={{
                      backgroundSize: `${letters.length * 100}% 100%`,
                      backgroundPosition: `${(index / (letters.length - 1)) * 100}% 0`
                    }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </h1>
            <p
              ref={heroRoleRef}
              className="mt-7 inline-flex max-w-full rounded-full border border-cyan-200/20 bg-slate-950/40 px-4 py-2 font-mono text-[11px] uppercase text-cyan-100/90 shadow-[0_0_30px_rgba(34,211,238,0.08)] backdrop-blur-md sm:text-xs"
            >
              Software Developer &amp; UI/UX Specialist
            </p>
            <p ref={heroDescriptionRef} className="mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
              {portfolioData.description}
            </p>

            <div ref={heroActionsRef} className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="tel:+573203180670"
                className="rounded-lg border border-cyan-200/50 bg-cyan-300 px-6 py-3 text-xs font-bold uppercase text-slate-950 transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
              >
                Contactar <span aria-hidden="true">↗</span>
              </a>
              <a
                href="/CVcarlosandresjimenezdev.pdf"
                download
                className="rounded-lg border border-white/20 bg-white/[0.06] px-6 py-3 text-xs font-semibold uppercase text-white backdrop-blur-md transition-colors hover:border-violet-300/60 hover:bg-violet-300/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-200"
              >
                Descargar CV <span aria-hidden="true">↓</span>
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] transition-colors hover:border-cyan-200/40 hover:bg-white/10">
                <FacebookIcon className="h-5 w-5" />
              </a>
              <a href="https://instagram.com/_andresjimenez._" target="_blank" rel="noreferrer" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] transition-colors hover:border-violet-200/40 hover:bg-white/10">
                <InstagramIcon className="h-5 w-5 rounded-[6px]" />
              </a>
              <a href="https://wa.me/" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] transition-colors hover:border-emerald-200/40 hover:bg-white/10">
                <WhatsAppIcon className="h-5 w-5 rounded-[6px]" />
              </a>
              <span className="ml-1 h-px w-10 bg-white/15" />
              <span className="font-mono text-[10px] uppercase text-slate-500">Conectemos</span>
            </div>
          </div>

        </div>

        <a
          ref={heroScrollRef}
          href="#skills"
          aria-label="Desplazarse a habilidades"
          className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 font-mono text-[9px] uppercase text-slate-400 transition-colors hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200"
        >
          <span className="motion-safe:animate-bounce text-cyan-200" aria-hidden="true">↓</span>
          Scroll to explore
        </a>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-900/40">
        <h2 className="text-xs font-mono tracking-[0.2em] text-blue-500 uppercase mb-12 flex items-center gap-3">
          <span>01 /</span> <span className={`font-sans font-bold text-xl normal-case tracking-normal transition-colors duration-[2500ms] ${darkMode ? 'text-white' : 'text-slate-900'}`}>Stack de Ingeniería</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {portfolioData.skills.map((skill, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-2xl border p-5 backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-[0_18px_45px_rgba(59,130,246,0.12)] ${
                darkMode
                  ? 'bg-[#0b1329]/70 border-slate-800/80 shadow-[0_0_0_1px_rgba(148,163,184,0.04)]'
                  : 'bg-white/80 border-slate-200 shadow-sm hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]'
              }`}
            >
              <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/80 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <div className="flex items-center gap-3 mb-6">
                <div className={`flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${skill.accent} text-lg font-bold text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}>
                  {skill.icon}
                </div>
                <h3 className={`text-2xl font-bold transition-colors duration-300 group-hover:text-blue-400 ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  {skill.category}
                </h3>
              </div>

              <div className="space-y-4">
                {skill.items.map((item, i) => (
                  <div key={i} className="group/item">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`text-sm transition-colors duration-300 group-hover/item:text-white ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                        {item.name}
                      </span>
                      <span className="text-xs font-mono text-slate-400">{item.level}%</span>
                    </div>
                    <div className={`h-2.5 w-full rounded-full overflow-hidden ${darkMode ? 'bg-slate-800/80' : 'bg-slate-200'}`}>
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${skill.accent} transition-all duration-500 ease-out group-hover/item:scale-x-105 group-hover/item:shadow-[0_0_12px_rgba(96,165,250,0.45)] origin-left`}
                        style={{ width: `${item.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-900/40">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <h2 className="text-xs font-mono tracking-[0.2em] text-blue-500 uppercase flex items-center gap-3">
            <span>02 /</span> <span className={`font-sans font-bold text-xl normal-case tracking-normal transition-colors duration-[2500ms] ${darkMode ? 'text-white' : 'text-slate-900'}`}>Proyectos Destacados</span>
          </h2>
          <div className={`flex flex-wrap gap-2 p-1.5 rounded-lg border transition-all duration-[2500ms] ${
            darkMode ? 'bg-slate-950 border-slate-900' : 'bg-slate-200/50 border-slate-300/60'
          }`}>
            {allTags.map((tag) => (
              <button key={tag} onClick={() => setSelectedTag(tag)} className={`text-xs font-mono px-3 py-1.5 rounded-md transition-all duration-300 ${
                selectedTag === tag ? 'bg-blue-600 text-white shadow-lg' : `${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`
              }`}>{tag}</button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const hasRealLink = project.link && project.link !== '#';
            const CardContainer = hasRealLink ? 'a' : 'div';
            const containerProps = hasRealLink 
              ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' }
              : { onClick: () => setSelectedProject(project) };

            const accentClasses = [
              'from-cyan-500/30 via-blue-500/20 to-indigo-500/10',
              'from-violet-500/30 via-purple-500/20 to-fuchsia-500/10',
              'from-emerald-500/30 via-teal-500/20 to-cyan-500/10',
              'from-amber-500/30 via-orange-500/20 to-rose-500/10',
              'from-pink-500/30 via-rose-500/20 to-red-500/10',
              'from-sky-500/30 via-indigo-500/20 to-blue-500/10'
            ];

            const previewClasses = [
              'bg-gradient-to-br from-[#082f49] via-[#0f172a] to-[#1e293b]',
              'bg-gradient-to-br from-[#312e81] via-[#1e1b4b] to-[#111827]',
              'bg-gradient-to-br from-[#022c22] via-[#0f172a] to-[#0f766e]',
              'bg-gradient-to-br from-[#431407] via-[#1f2937] to-[#7c2d12]',
              'bg-gradient-to-br from-[#4c0519] via-[#1f2937] to-[#9f1239]',
              'bg-gradient-to-br from-[#0f172a] via-[#1d4ed8] to-[#0f766e]'
            ];

            return (
              <CardContainer
                key={project.id}
                {...containerProps}
                ref={(el) => {
                  projectRefs.current[index] = el;
                }}
                onMouseEnter={handleProjectEnter}
                onMouseLeave={handleProjectLeave}
                className={`project-card group relative overflow-hidden rounded-[26px] border border-slate-800/60 bg-slate-950/40 p-0 cursor-pointer transition-all duration-300 ${
                  darkMode ? 'shadow-[0_16px_45px_rgba(15,23,42,0.45)]' : 'shadow-[0_16px_45px_rgba(15,23,42,0.08)]'
                }`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${accentClasses[index % accentClasses.length]} opacity-80`} />
                <div className="relative z-10 p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-mono">//0{project.id}</span>
                    </div>
                    {hasRealLink ? (
                      <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2 py-1 text-[9px] font-mono uppercase tracking-[0.2em] text-emerald-300">En vivo</span>
                    ) : (
                      <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-2 py-1 text-[9px] font-mono uppercase tracking-[0.2em] text-blue-300">Case</span>
                    )}
                  </div>

                  <div className={`relative mb-5 h-44 overflow-hidden rounded-2xl border border-white/10 ${previewClasses[index % previewClasses.length]}`}>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_40%)]" />
                    <div className="absolute inset-5 rounded-xl border border-white/10 bg-slate-950/20 backdrop-blur-sm" />
                    <div className="absolute left-6 top-6 h-10 w-10 rounded-full border border-white/20 bg-white/10" />
                    <div className="absolute inset-x-8 bottom-8 h-14 rounded-xl bg-slate-950/20 border border-white/10" />
                    <div className="absolute inset-x-12 bottom-12 h-4 rounded-full bg-white/10" />
                    <div className="absolute inset-x-16 bottom-16 h-2 rounded-full bg-white/20" />
                    <div className="absolute right-6 top-6 flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                    </div>
                  </div>

                  <div className="mb-4">
                    <h3 className="text-2xl font-black tracking-tight text-white">{project.title}</h3>
                  </div>

                  <p className="mb-5 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag, i) => (
                      <span key={i} className="rounded-full border border-white/10 bg-slate-900/40 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.15em] text-slate-200">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <button className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-[10px] font-mono uppercase tracking-[0.2em] text-white transition-all duration-300 hover:bg-white hover:text-slate-900">
                      {hasRealLink ? 'Ver demo' : 'Detalles'}
                    </button>
                    <span className="text-xs font-mono uppercase tracking-[0.2em] text-slate-300">
                      {hasRealLink ? '↗' : '→'}
                    </span>
                  </div>
                </div>
              </CardContainer>
            );
          })}
        </div>
      </section>

      {/* HUB DIGITAL / AGENCIA */}
      <section id="digital-hub" className="max-w-6xl mx-auto px-6 py-20 border-t border-slate-900/40">
        <h2 className="text-xs font-mono tracking-[0.2em] text-blue-500 uppercase mb-12 flex items-center gap-3">
          <span>03 /</span> <span className={`font-sans font-bold text-xl normal-case tracking-normal transition-colors duration-[2500ms] ${darkMode ? 'text-white' : 'text-slate-900'}`}>Ecosistema & Conectividad</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          <a href={portfolioData.links.agency} target="_blank" rel="noreferrer" className={`group border p-8 rounded-2xl flex flex-col justify-between transition-all duration-[2500ms] hover:-translate-y-1.5 ${
            darkMode ? 'bg-gradient-to-br from-[#090e1a] to-[#040814] border-slate-800 hover:border-blue-500/40' : 'bg-white border-slate-200 shadow-sm hover:border-blue-600/40 hover:shadow-md'
          }`}>
            <div>
              <div className="w-16 h-16 rounded-2xl bg-slate-950/40 border border-slate-800/80 flex items-center justify-center mb-6 group-hover:shadow-[0_0_20px_rgba(37,99,235,0.2)] transition-all duration-300">
                <TrinityIcon className="w-12 h-12" />
              </div>
              <h3 className={`text-2xl font-black mb-2 transition-colors duration-[2500ms] ${darkMode ? 'text-white' : 'text-slate-900'}`}>Trinity Startup</h3>
              <p className={`text-sm font-light mb-6 transition-colors duration-[2500ms] ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Mi boutique de software y marketing de rendimiento. Diseñamos soluciones web empresariales, arquitecturas escalables e integraciones automatizadas.</p>
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-blue-500 flex items-center gap-1 group-hover:underline">Visitar Sitio Corporativo ↗</span>
          </a>

          <a href={portfolioData.links.instagram} target="_blank" rel="noreferrer" className={`group border p-8 rounded-2xl flex flex-col justify-between transition-all duration-[2500ms] hover:-translate-y-1.5 ${
            darkMode ? 'bg-gradient-to-br from-[#090e1a] to-[#040814] border-slate-800 hover:border-pink-500/40' : 'bg-white border-slate-200 shadow-sm hover:border-pink-600/40 hover:shadow-md'
          }`}>
            <div>
              <div className="w-16 h-16 rounded-2xl bg-slate-950/40 border border-slate-800/80 flex items-center justify-center mb-6 group-hover:shadow-[0_0_20px_rgba(236,72,153,0.2)] transition-all duration-300">
                <InstagramIcon className="w-10 h-10 rounded-lg" />
              </div>
              <h3 className={`text-2xl font-black mb-2 transition-colors duration-[2500ms] ${darkMode ? 'text-white' : 'text-slate-900'}`}>@_andresjimenez._</h3>
              <p className={`text-sm font-light mb-6 transition-colors duration-[2500ms] ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Mi canal de marca personal. Comparto de forma directa procesos de desarrollo, optimización de interfaces UI/UX y flujos de automatización para negocios.</p>
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-pink-500 flex items-center gap-1 group-hover:underline">Conectar en Instagram ↗</span>
          </a>
        </div>
      </section>

      {/* POPUP MODAL */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-md bg-black/70 animate-fade-in">
          <div className={`w-full max-w-lg border p-8 rounded-2xl shadow-2xl relative ${darkMode ? 'bg-[#0b1329] border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'}`}>
            <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 text-slate-400 hover:text-red-400 font-mono text-xs p-2">[ CERRAR ]</button>
            <span className="text-xs font-mono text-blue-500 block mb-2">// DETALLES DEL PROYECTO INTERNO</span>
            <h3 className="text-2xl font-black mb-4">{selectedProject.title}</h3>
            <div className={`p-4 rounded-xl mb-6 text-sm font-light ${darkMode ? 'bg-slate-950/60 text-slate-300' : 'bg-slate-50 text-slate-600'}`}>{selectedProject.description}</div>
            <div className="flex flex-wrap gap-1.5 mb-6">
              {selectedProject.tags.map((tag, i) => <span key={i} className="text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2.5 py-1 rounded-md">{tag}</span>)}
            </div>
            <button onClick={() => setSelectedProject(null)} className="w-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono uppercase tracking-widest font-bold py-3.5 rounded-lg transition-colors">Volver</button>
          </div>
        </div>
      )}

      {/* CONTACT */}
      <section id="contact" className="max-w-4xl mx-auto px-6 py-20 border-t border-slate-900/40 relative">
        <div className={`max-w-xl mx-auto border p-8 rounded-2xl shadow-2xl backdrop-blur-md relative z-10 transition-all duration-[2500ms] ${
          darkMode ? 'bg-[#090e1a]/80 border-slate-800/80' : 'bg-white border-slate-200'
        }`}>
          {formStatus === 'success' ? (
            <div className="py-12 text-center">
              <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400 text-xl">✓</div>
              <h3 className="text-lg font-bold mb-2">¡Mensaje enviado con éxito!</h3>
              <button onClick={() => setFormStatus('idle')} className="mt-6 text-xs font-mono text-blue-500 hover:underline">[ Enviar otro ]</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Nombre / Empresa</label>
                <input type="text" required placeholder="Ej. Sovereign Gold Inc." name="name" value={formData.name} onChange={handleInputChange} className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all duration-[2500ms] ${darkMode ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-600' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'}`} />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Canal de Contacto (Email)</label>
                <input type="email" required placeholder="tu@correo.com" name="email" value={formData.email} onChange={handleInputChange} className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-all duration-[2500ms] ${darkMode ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-600' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'}`} />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">Especificaciones del Proyecto</label>
                <textarea rows="4" required placeholder="Detalla la solución web o integración..." name="message" value={formData.message} onChange={handleInputChange} className={`w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-500 resize-none transition-all duration-[2500ms] ${darkMode ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-600' : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400'}`}></textarea>
              </div>
              <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs uppercase tracking-widest font-bold py-4 rounded-lg transition-all duration-300">Desplegar Solicitud →</button>
            </form>
          )}
        </div>
      </section>

      <footer className="py-8 text-center text-xs font-mono text-slate-500 border-t border-slate-900/10">
        <p>© {new Date().getFullYear()} — Diseñado bajo lineamientos UI/UX Premium de Alta Fidelidad.</p>
      </footer>

    </div>
  );
}