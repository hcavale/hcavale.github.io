import React from 'react';
import Link from 'next/link';

// Path helper for root static export
const getImg = (path) => path;

function CaseStudyImage({ src, alt }) {
  return (
    <div className="w-full max-w-5xl mx-auto my-8">
      <div className="overflow-hidden rounded-md border border-oxford/10 shadow-xs">
        <img
          src={getImg(src)}
          alt={alt}
          className="block w-full h-auto"
        />
      </div>
    </div>
  );
}

export default function TransferHubCaseStudy() {
  return (
    <div className="min-h-screen bg-platinum text-ink font-sans antialiased selection:bg-oxford selection:text-platinum pb-32">
      
      {/* NAVIGATION HEADER */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-platinum/80 border-b border-oxford/10 px-6 py-5">
        <div className="flex items-center justify-between">
          <Link 
            href="/#work"
            className="inline-flex items-center gap-2 text-xs font-mono text-oxford/80 hover:text-bluebell transition-colors duration-200 cursor-pointer"
          >
            <span className="text-base">←</span>
            <span>Back</span>
          </Link>
          <span className="text-xs font-mono text-dusty uppercase tracking-widest hidden sm:inline">
            Transfer Hub
          </span>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-16 space-y-24">
        
        {/* HERO HEADER */}
        <header className="space-y-8">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="px-3 py-1 bg-oxford text-platinum rounded-full font-medium">
              Lead Product Designer
            </span>
            <span className="px-3 py-1 bg-platinum border border-dusty/40 rounded-full text-dusty">
              Life Sciences & Automation
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-normal tracking-tight leading-[1.1] text-oxford">
            Transfer Hub
          </h1>
          
          <p className="text-xl md:text-2xl text-ink/80 font-light max-w-3xl leading-relaxed">
            Translating process intent into execution context across regulated life sciences manufacturing environments.
          </p>

          {/* METRICS & CONTEXT BAR */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-oxford/10 font-mono text-xs">
            <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
              <span className="text-dusty block uppercase">Platform Target</span>
              <span className="text-oxford font-semibold text-sm block">MES & DCS Systems</span>
            </div>
            <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
              <span className="text-dusty block uppercase">Domain Compliance</span>
              <span className="text-ink font-semibold text-base block">21 CFR Part 11 / GxP</span>
            </div>
            <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
              <span className="text-dusty block uppercase">Core Innovations</span>
              <span className="text-ink font-semibold text-base block">AI Mapping & Ingestion</span>
            </div>
            <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
              <span className="text-dusty block uppercase">Role</span>
              <span className="text-ink font-semibold text-base block">Lead Product Designer</span>
            </div>
          </div>

          {/* LEGACY -> MODERN COMPARISON WITH ARROW */}
          <div className="w-full max-w-5xl mx-auto my-8">
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
              
              {/* Legacy Image */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-dusty uppercase tracking-wider block">
                  Legacy
                </span>
                <div className="overflow-hidden rounded-md border border-oxford/10 bg-platinum/40 shadow-xs">
                  <img
                    src={getImg('/images/case-studies/project-two/legacy.png')}
                    alt="Legacy folder hierarchy and browsing workflow"
                    className="block w-full h-auto"
                  />
                </div>
              </div>

              {/* Directional Arrow */}
              <div className="flex items-center justify-center py-1 md:py-0 md:pt-6">
                <span
                  aria-hidden="true"
                  className="font-mono text-lg md:text-xl text-bluebell select-none"
                >
                  <span className="hidden md:inline">→</span>
                  <span className="md:hidden">↓</span>
                </span>
              </div>

              {/* Modern Solution Image */}
              <div className="space-y-2">
                <span className="text-xs font-mono text-bluebell font-semibold uppercase tracking-wider block">
                  Modern Solution
                </span>
                <div className="overflow-hidden rounded-md border border-oxford/10 bg-platinum/40 shadow-xs">
                  <img
                    src={getImg('/images/case-studies/project-two/SE.png')}
                    alt="Emerson Transfer Hub Overview"
                    className="block w-full h-auto"
                  />
                </div>
              </div>

            </div>
          </div>
        </header>

        {/* OVERVIEW */}
        <section className="space-y-6 pt-12 border-t border-oxford/10">
          <span className="text-xs font-mono text-dusty uppercase tracking-widest">Overview</span>
          <p className="text-lg text-ink/80 font-light leading-relaxed max-w-4xl">
            In life sciences manufacturing, process engineers and scientists design recipes using functional requirements, design rationale, and process parameters. However, Manufacturing Execution Systems (MES) and Distributed Control Systems (DCS) operate strictly in structured control logic and validated procedures.
          </p>
          <p className="text-lg text-ink/80 font-light leading-relaxed max-w-4xl">
            Transfer Hub serves as the translation layer between scientific R&D and plant execution—ensuring that what was designed in process development is precisely what gets executed on the plant floor, while maintaining complete fidelity and auditability in regulated environments.
          </p>
          <div className="grid md:grid-cols-2 gap-4 pt-2 font-mono text-xs">
            <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
              <span className="text-oxford uppercase font-semibold block">Scientific R&D Side</span>
              <p className="text-ink/80 font-sans leading-relaxed">
                Functional parameters, design rationale, and batch requirements defined during process development.
              </p>
            </div>
            <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
              <span className="text-oxford uppercase font-semibold block">Plant Execution Side</span>
              <p className="text-ink/80 font-sans leading-relaxed">
                Control logic, electronic batch records (eBR), and validated plant procedures across MES and DCS systems.
              </p>
            </div>
          </div>
          <div>
            <a 
              href="https://www.emerson.com/en/corporate/news/2025/05-emersons-automation-platform-drives-data-mobility-across-life-sciences-value-chain"
              target="_blank"
              rel="noreferrer"
              className="inline-block text-xs font-mono text-bluebell hover:underline pt-1"
            >
              Read Emerson Official Announcement ↗
            </a>
          </div>
        </section>

        {/* THE CHALLENGE */}
        <section className="space-y-10 pt-12 border-t border-oxford/10">
          <div className="space-y-2">
            <span className="text-xs font-mono text-dusty uppercase tracking-widest">The Challenge</span>
            <h2 className="text-2xl md:text-3xl font-normal tracking-tight text-oxford">Bridging Process Intent and Execution Context</h2>
          </div>

          <p className="text-sm md:text-base text-ink/80 font-light leading-relaxed max-w-3xl">
            Moving recipe and process definitions from early design into validated manufacturing requires speed and automation without sacrificing regulatory rigor.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-2 shadow-xs">
              <span className="text-xs font-mono text-bluebell font-semibold uppercase">01 / Ingestion</span>
              <h3 className="text-sm font-semibold text-oxford">Fragmented Recipe Formats</h3>
              <p className="text-xs text-ink/70 leading-relaxed">
                Process specifications arrive in disparate file formats—spreadsheets, legacy XML, and unstructured documents—slowing down transfer and inviting manual entry errors.
              </p>
            </div>

            <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-2 shadow-xs">
              <span className="text-xs font-mono text-bluebell font-semibold uppercase">02 / Translation</span>
              <h3 className="text-sm font-semibold text-oxford">Domain-Heavy Parameter Mapping</h3>
              <p className="text-xs text-ink/70 leading-relaxed">
                Aligning scientific parameters with specific MES control block inputs demands deep domain expertise and time-consuming manual pairing.
              </p>
            </div>

            <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-2 shadow-xs">
              <span className="text-xs font-mono text-bluebell font-semibold uppercase">03 / Compliance</span>
              <h3 className="text-sm font-semibold text-oxford">Auditability & Traceability</h3>
              <p className="text-xs text-ink/70 leading-relaxed">
                Every handoff and parameter mapping must remain transparent, attributable, and verifiable under strict 21 CFR Part 11 and GxP expectations.
              </p>
            </div>
          </div>
        </section>

        {/* PROCESS & STRATEGY */}
        <section className="space-y-6 pt-12 border-t border-oxford/10">
          <span className="text-xs font-mono text-dusty uppercase tracking-widest">Process & Strategy</span>
          <p className="text-lg text-ink/80 font-light leading-relaxed max-w-4xl">
            I structured the transfer experience around clear checkpoints where automation handles repetitive parsing and matching while engineers retain full visibility and sign-off control.
          </p>
          <p className="text-lg text-ink/80 font-light leading-relaxed max-w-4xl">
            Rather than burying users in raw file schemas or opaque AI suggestions, the core workflows guide engineers step by step through Ingesting, Mapping, and Auditing transfer work items.
          </p>
        </section>

        {/* WORKFLOW DEEP DIVE */}
        <section className="space-y-16 pt-12 border-t border-oxford/10">
          <div className="space-y-2">
            <span className="text-xs font-mono text-dusty uppercase tracking-widest">Core Interaction Workflows</span>
            <h2 className="text-2xl md:text-3xl font-normal tracking-tight text-oxford">Architected Core System Workflows</h2>
          </div>

          {/* WORKFLOW 01: FILE INGESTION */}
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-mono text-bluebell font-semibold uppercase tracking-wider">01 / Workflow</span>
              <h3 className="text-xl font-medium text-oxford">
                Flexible File Ingestion & Data Parsing
              </h3>
              <p className="text-xs font-mono text-dusty">Standardizing Multi-Format Process Inputs into Structured Data</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
                <span className="font-mono text-oxford uppercase font-semibold block">The Problem</span>
                <p className="text-ink/80 leading-relaxed">
                  Recipe specifications arrive in disparate file formats (spreadsheets, legacy XML, unstructured docs), requiring slow, error-prone manual re-entry.
                </p>
              </div>
              <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
                <span className="font-mono text-oxford uppercase font-semibold block">The Design Approach</span>
                <p className="text-ink/80 leading-relaxed">
                  I designed an intelligent file drag-and-drop workspace with instant schema detection, real-time error validation, and multi-format preview screens.
                </p>
              </div>
            </div>

            <CaseStudyImage
              src="/images/case-studies/project-two/thaw.png"
              alt="File Ingestion Interface"
            />
          </div>

          {/* WORKFLOW 02: AI MAPPING */}
          <div className="space-y-6 pt-10 border-t border-oxford/10">
            <div className="space-y-1">
              <span className="text-xs font-mono text-bluebell font-semibold uppercase tracking-wider">02 / Workflow</span>
              <h3 className="text-xl font-medium text-oxford">
                AI-Assisted Parameter & Concept Mapping
              </h3>
              <p className="text-xs font-mono text-dusty">Pairing Assisted Suggestions with Human-in-the-Loop Verification</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
                <span className="font-mono text-oxford uppercase font-semibold block">The Problem</span>
                <p className="text-ink/80 leading-relaxed">
                  Mapping hundreds of scientific parameters to specific MES control block inputs requires deep technical domain knowledge and days of manual pairing.
                </p>
              </div>
              <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
                <span className="font-mono text-oxford uppercase font-semibold block">The Design Approach</span>
                <p className="text-ink/80 leading-relaxed">
                  I implemented AI-suggested mappings with visual confidence scores, allowing engineers to accept high-confidence pairs in bulk or resolve low-confidence matches via interactive side-by-side split views.
                </p>
              </div>
            </div>

            <CaseStudyImage
              src="/images/case-studies/project-two/wire.png"
              alt="AI Mapping Interface"
            />
          </div>

        {/* WORKFLOW 03: UNIT LIBRARY & UCUM-TO-NATIVE TRANSLATION */}
        <div className="space-y-6 pt-10 border-t border-oxford/10">
            <div className="space-y-1">
              <span className="text-xs font-mono text-bluebell font-semibold uppercase tracking-wider">03 / Workflow</span>
              <h3 className="text-xl font-medium text-oxford">
                Unit Library Creation & UCUM-to-Native Translation
              </h3>
              <p className="text-xs font-mono text-dusty">Defining, validating, and managing standardized units from UCUM expressions with alias and collision checks</p>
            </div>

            <div className="grid md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
                <span className="font-mono text-oxford uppercase font-semibold block">The Problem</span>
                <p className="text-ink/80 leading-relaxed">
                  Recipe imports use UCUM notation that often collides with existing plant unit libraries, duplicates named units (such as kg·m/s^-2 resolving to Newton or Pascal), or mixes custom entries with standard definitions—making manual conversion and validation error-prone.
                </p>
              </div>
              <div className="p-4 bg-white border border-oxford/10 rounded-sm space-y-1 shadow-xs">
                <span className="font-mono text-oxford uppercase font-semibold block">The Design Approach</span>
                <p className="text-ink/80 leading-relaxed">
                  Structured a guided workflow that lets engineers select a measurement category, define unit metadata and expressions, set conversion relationships, validate dimensional consistency, and save units to the library. Filtered entries by structure (atomic, defined, composite) and source (standard, custom), paired with alias checking so expressions like kg·m/s^-2 can resolve to existing named units before saving.
                </p>
              </div>
            </div>

            <CaseStudyImage
              src="/images/case-studies/project-two/UCUM.png"
              alt="Unit Library and UCUM Translation Interface"
            />
          </div>
        </section>

        {/* OUTCOMES & IMPACT */}
        <section className="space-y-10 pt-12 border-t border-oxford/10">
          <div className="space-y-2">
            <span className="text-xs font-mono text-dusty uppercase tracking-widest">Impact & Value Chain Mobility</span>
            <h2 className="text-2xl md:text-3xl font-normal tracking-tight text-oxford">Outcomes & Value Delivered</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6 font-mono">
            <div className="p-6 bg-white border border-oxford/10 rounded-sm space-y-3 shadow-xs">
              <div className="text-oxford font-semibold text-2xl">Days → Guided</div>
              <h3 className="text-sm font-semibold text-ink font-sans">Mapping Efficiency</h3>
              <p className="text-xs text-ink/70 leading-relaxed font-sans font-light">
                Accelerated parameter alignment through confidence-scored suggestions, bulk approvals, and split-view resolution.
              </p>
            </div>

            <div className="p-6 bg-white border border-oxford/10 rounded-sm space-y-3 shadow-xs">
              <div className="text-oxford font-semibold text-2xl">21 CFR / GxP</div>
              <h3 className="text-sm font-semibold text-ink font-sans">Audit Readiness</h3>
              <p className="text-xs text-ink/70 leading-relaxed font-sans font-light">
                Preserved version lineage, change logs, and electronic signature checkpoints across R&D-to-plant handoffs.
              </p>
            </div>

            <div className="p-6 bg-white border border-oxford/10 rounded-sm space-y-3 shadow-xs">
              <div className="text-oxford font-semibold text-2xl">R&D → Plant</div>
              <h3 className="text-sm font-semibold text-ink font-sans">Data Mobility</h3>
              <p className="text-xs text-ink/70 leading-relaxed font-sans font-light">
                Connected process intent with MES and DCS execution context across the life sciences manufacturing value chain.
              </p>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}