'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

// Path helper for direct root static export
const getImg = (path) => path;

const CASE_STUDY_PASSWORD = 'HCreview';
const AUTH_KEY = 'hc_case_studies_unlocked';

const CASE_STUDIES = [
  {
    href: '/case-studies/project-one',
    title: 'DeltaV Enterprise Explorer',
    meta: 'Lead Product Designer · Enterprise Control Systems',
    summary:
      'Transforming multi-site data complexity into effortless visual comparison',
    image: '/images/slide-1-hero.jpg',
    imageAlt: 'DeltaV Enterprise Explorer preview',
  },
  {
    href: '/case-studies/project-two',
    title: 'Transfer Hub',
    meta: 'Lead Product Designer · Life Sciences',
    summary:
      'Simplifying regulated workflows through intelligent mapping and task orchestration',
    image: '/images/case-studies/project-two/wire.png',
    imageAlt: 'Emerson Transfer Hub preview',
  },
];

const PIPELINE_STAGES = [
  {
    step: '01',
    badge: 'Human Owned',
    title: 'Define',
    subtitle: 'Concept & system intent',
    body: 'Draft specs, use cases, and validation scenarios in Claude Design and Figma Make with engineering and product.',
    output: '.md specs & prototypes',
  },
  {
    step: '02',
    badge: 'Machine Executed',
    title: 'Generate',
    subtitle: 'Scaffolding from specs',
    body: 'Use GitHub Copilot with Figma MCP and design system tokens to scaffold UI components.',
    output: 'Component branches & diffs',
  },
  {
    step: '03',
    badge: 'Human Audited',
    title: 'Align',
    subtitle: 'Hierarchy & accessibility check',
    body: 'Review rendered screens against UX intent, spacing, keyboard paths, and component contracts before merge.',
    output: 'PR sign-off & fixes',
  },
];

export default function Home() {
  const router = useRouter();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pendingHref, setPendingHref] = useState(null);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (sessionStorage.getItem(AUTH_KEY) === 'true') {
      setIsUnlocked(true);
    }
  }, []);

  const handleStudyClick = (e, href) => {
    if (isUnlocked) return;
    e.preventDefault();
    setPendingHref(href);
    setPassword('');
    setError('');
  };

  const handleUnlock = (e) => {
    e.preventDefault();
    if (password.trim() === CASE_STUDY_PASSWORD) {
      sessionStorage.setItem(AUTH_KEY, 'true');
      setIsUnlocked(true);
      const target = pendingHref;
      setPendingHref(null);
      setPassword('');
      setError('');
      if (target) router.push(target);
    } else {
      setError('Incorrect password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-platinum text-ink font-sans antialiased selection:bg-oxford selection:text-platinum pb-28">
      {/* NAVIGATION HEADER */}
      <header className="border-b border-oxford/10">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <img
              src={getImg('/favicon.png')}
              alt="Harsheta Cavale"
              className="w-7 h-7 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <span className="font-semibold text-oxford tracking-tight text-sm group-hover:text-bluebell transition-colors">
              HC
            </span>
          </Link>

          <nav className="flex items-center gap-4 sm:gap-8 text-sm text-ink/80 tracking-wide">
            <a
              href="#work"
              className="hover:text-bluebell hover:underline underline-offset-8 decoration-2 focus-visible:text-bluebell focus-visible:outline-2 focus-visible:outline-bluebell focus-visible:outline-offset-4 transition-colors duration-200 font-medium whitespace-nowrap"
            >
              Case Studies
            </a>
            <Link
              href="/about"
              className="hover:text-bluebell hover:underline underline-offset-8 decoration-2 focus-visible:text-bluebell focus-visible:outline-2 focus-visible:outline-bluebell focus-visible:outline-offset-4 transition-colors duration-200 font-medium whitespace-nowrap"
            >
              About
            </Link>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-bluebell hover:underline underline-offset-8 decoration-2 focus-visible:text-bluebell focus-visible:outline-2 focus-visible:outline-bluebell focus-visible:outline-offset-4 transition-colors duration-200 font-medium whitespace-nowrap"
            >
              Resume
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6">
        {/* HERO */}
      {/* FULL-VIEWPORT HERO */}
<section className="w-full min-h-[calc(100vh-4rem)] flex flex-col justify-center border-b border-oxford/15 px-6 sm:px-10 lg:px-16 py-10 lg:py-14">
  <div className="w-full max-w-7xl mx-auto">
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
        <img
          src={getImg('/images/headshot.jpeg')}
          alt="Harsheta Cavale"
          className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover object-top border border-oxford/15 shrink-0"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="space-y-1">
          <p className="text-2xl md:text-3xl font-normal tracking-tight text-oxford">
            Harsheta Cavale
          </p>
          <p className="text-xs font-mono text-dusty tracking-wider uppercase">
            Austin, TX
          </p>
        </div>
      </div>

      <h1 className="text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight leading-[1.08] text-oxford">
        UX Designer for enterprise software
      </h1>

      <p className="text-lg md:text-xl text-ink/75 font-light leading-relaxed max-w-3xl">
        With a CS background, I design clear, maintainable workflows—bridging
        design systems and engineering with Figma and AI-assisted prototyping
      </p>
    </div>
  </div>
</section>

        {/* CASE STUDIES */}
        <section id="work" className="border-b border-oxford/15">
          <div className="py-4 border-b border-oxford/15 flex items-center justify-between">
            <h2 className="text-xs font-mono text-dusty uppercase tracking-widest">
              Case Studies
            </h2>
            {!isUnlocked && (
              <span className="text-xs font-mono text-dusty">
                Password protected
              </span>
            )}
          </div>

          <div className="divide-y divide-oxford/15">
            {CASE_STUDIES.map((study) => (
              <Link
                key={study.href}
                href={study.href}
                onClick={(e) => handleStudyClick(e, study.href)}
                className="group block py-12 md:py-14 focus-visible:outline-2 focus-visible:outline-bluebell focus-visible:outline-offset-4"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
                  <div className="md:col-span-5 space-y-2.5">
                    <p className="text-xs font-mono text-dusty">
                      {study.meta}
                    </p>
                    <h3 className="text-2xl font-normal tracking-tight text-oxford group-hover:text-bluebell transition-colors">
                      {study.title}
                    </h3>
                    <p className="text-sm md:text-base text-ink/75 leading-relaxed">
                      {study.summary}
                    </p>
                  </div>

                  <div className="md:col-span-7">
                    <div className="bg-[#f1f5f9] p-3 border border-oxford/10">
                      <div className="aspect-video overflow-hidden bg-platinum/40">
                        <img
                          src={getImg(study.image)}
                          alt={study.imageAlt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* PRACTICE & PIPELINE */}
        <section className="pt-14 space-y-14">
          <div className="max-w-3xl space-y-3">
            <h2 className="text-xs font-mono text-dusty uppercase tracking-widest">
              Practice & Operations
            </h2>
            <p className="text-2xl md:text-3xl font-normal tracking-tight text-oxford">
              Prototyping workflow and team enablement
            </p>
            <p className="text-sm md:text-base text-ink/75 leading-relaxed">
              Day-to-day work around AI-assisted UI scaffolding, shared design
              system reviews, and mentorship.
            </p>
          </div>

          {/* 3-STEP PIPELINE (FLAT ROWS) */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 pb-3 border-b border-oxford/15">
              <h3 className="text-lg font-medium text-oxford">
                Figma-to-code pipeline
              </h3>
              <p className="text-xs font-mono text-dusty">
                Claude Design · Figma Make · GitHub Copilot (MCP)
              </p>
            </div>

            <div className="divide-y divide-oxford/15 border-b border-oxford/15">
              {PIPELINE_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start"
                >
                  <div className="md:col-span-3 flex items-baseline gap-3">
                    <span className="font-mono text-sm text-dusty">
                      {stage.step}
                    </span>
                    <div>
                      <h4 className="text-base font-medium text-oxford">
                        {stage.title}
                      </h4>
                      <p className="text-xs font-mono text-dusty">
                        {stage.badge} · {stage.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="md:col-span-6 text-sm text-ink/80 leading-relaxed">
                    {stage.body}
                  </p>

                  <p className="md:col-span-3 text-xs font-mono text-dusty md:text-right">
                    {stage.output}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* COMMUNITY & MENTORSHIP */}
          <div className="grid md:grid-cols-2 gap-10 pt-2">
            <div className="space-y-2 border-t border-oxford/15 pt-5">
              <p className="text-xs font-mono text-dusty uppercase tracking-wider">
                Community of Practice
              </p>
              <p className="text-sm text-ink/80 leading-relaxed">
                Started and run monthly sessions across design and engineering
                to compare component patterns, accessibility notes, and tooling
                changes
              </p>
            </div>

            <div className="space-y-2 border-t border-oxford/15 pt-5">
              <p className="text-xs font-mono text-dusty uppercase tracking-wider">
                Intern Mentorship
              </p>
              <p className="text-sm text-ink/80 leading-relaxed">
              Mentored three UX interns across an icon library, persona development, and
  usability testing and research for an AI chatbot
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* PASSWORD MODAL */}
      {pendingHref && (
        <div
          className="fixed inset-0 z-50 bg-oxford/40 flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="password-modal-title"
          onClick={() => setPendingHref(null)}
        >
          <div
            className="w-full max-w-sm bg-platinum border border-oxford/20 p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-1">
              <h2
                id="password-modal-title"
                className="text-lg font-medium text-oxford"
              >
                Protected case study
              </h2>
              <p className="text-xs text-ink/70 leading-relaxed">
                Enter the password provided on my resume or application to view
                this project.
              </p>
            </div>

            <form onSubmit={handleUnlock} className="space-y-3">
              <div>
                <label htmlFor="case-study-password" className="sr-only">
                  Password
                </label>
                <input
                  id="case-study-password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Enter password"
                  autoFocus
                  className="w-full px-3 py-2 bg-white border border-oxford/20 text-sm text-ink focus:outline-none focus:border-bluebell"
                />
                {error && (
                  <p className="mt-1.5 text-xs text-red-700">{error}</p>
                )}
              </div>

              <div className="flex items-center justify-end gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => setPendingHref(null)}
                  className="text-xs font-medium text-ink/70 hover:text-oxford transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-oxford text-platinum text-xs font-medium hover:bg-oxford/90 transition-colors"
                >
                  Unlock
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}