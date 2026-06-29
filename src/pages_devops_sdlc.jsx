import React, { useState, useEffect } from 'react';
import { Activity, Calendar, AlertTriangle, Code2, Monitor, Search, BarChart3, Clock, Shuffle, CheckSquare, Settings, RefreshCw } from 'lucide-react';
import { HeroCard, AnalogyBox, StepFlow, TabPanel, ExpandableCard, BackButton, CodeBlock, InteractiveCode, UltimateConceptGrid } from './components';
import { sdlcConcepts } from './data_sdlc';

export const DevOps = ({ setCurrentPage }) => {
  return (
    <div className="page-enter" style={{ padding: '2rem 1.5rem', maxWidth: '1000px', margin: '0 auto', marginTop: '80px' }}>
      <BackButton onClick={() => setCurrentPage('home')} />
      <HeroCard 
        title="DevOps & SRE (Massive Detail)" eyebrow="Layer 07 · DevOps"
        tagline="Site Reliability Engineering. Keeping the system alive, monitoring health, logging errors, and responding to massive outages at 3 AM."
        color="var(--accent-devops)" icon={Activity}
        chips={['The 4 Golden Signals', 'ELK Stack', 'Prometheus', 'Disaster Recovery', 'SLAs & SLOs']}
      />
      
      <AnalogyBox color="var(--accent-devops)" text="Think of DevOps/SRE like the Intensive Care Unit (ICU) for your application. You hook the patient (your server) up to heart monitors (Grafana). If the heart rate spikes (CPU hits 99%), alarms go off (PagerDuty) and doctors (Engineers) rush in to save the patient before it dies." />

      {/* --- SECTION 1: THE FOUR GOLDEN SIGNALS --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-devops)' }}>
        <BarChart3 size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        1. The Four Golden Signals of Monitoring
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>Invented by Google SREs, these are the four exact metrics you must graph on your dashboard to know if your system is healthy.</p>
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1.5rem', marginTop: '1.5rem' }}>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-devops)' }}>1. Latency</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>The time it takes to service a request (e.g., 150ms). <strong>Crucial:</strong> Distinguish between the latency of successful requests and failed requests.</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-devops)' }}>2. Traffic</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>The total demand placed on your system (e.g., 5,000 HTTP requests per second).</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-devops)' }}>3. Errors</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>The rate of requests that fail (e.g., HTTP 500s). A sudden spike in errors usually triggers a PagerDuty alarm.</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-devops)' }}>4. Saturation</h4>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>How "full" your service is. Is CPU at 99%? Is RAM maxed out? Is the Database disk 95% full?</p>
          </div>
        </div>
      </div>

      {/* --- SECTION 2: LOGGING & OBSERVABILITY --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-devops)' }}>
        <Search size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        2. Centralized Logging (ELK Stack)
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>If you have 50 Microservices running across 200 Kubernetes Pods, you cannot SSH into 200 servers to read text files when an error happens.</p>
        <StepFlow color="var(--accent-devops)" steps={[
          { title: 'Logstash (Agent)', desc: 'A tiny background program on every server that constantly reads local text logs and streams them over the network.' },
          { title: 'Elasticsearch (DB)', desc: 'A massive search engine database. It receives 10,000 logs per second and indexes every word instantly.' },
          { title: 'Kibana (UI)', desc: 'The web dashboard. An engineer can search `error="Payment Failed" AND user_id=123` and find the exact server that crashed in milliseconds.' }
        ]} />
      </div>

      {/* --- SECTION 3: DISTRIBUTED TRACING --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-devops)' }}>
        <Shuffle size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        3. Distributed Tracing (Jaeger)
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>In Microservices, a single user clicking "Checkout" might trigger a chain reaction: <strong>Frontend → API Gateway → Auth Service → Inventory Service → Payment Service → Database</strong>.</p>
        <p>If the request takes 8 seconds (very slow), how do you know <em>which</em> of the 6 services is causing the delay?</p>
        <p style={{ color: 'var(--accent-devops)', fontWeight: 'bold' }}>Solution: Trace IDs.</p>
        <p>The API Gateway generates a unique `TraceID: XYZ-123`. It attaches this ID to the HTTP Header of every subsequent request in the chain. Tools like Jaeger or Datadog stitch all logs with that ID together, rendering a visual Gantt chart showing exactly that the Inventory Service took 7.5 of those 8 seconds.</p>
      </div>

      {/* --- SECTION 4: SLAS AND DISASTER RECOVERY --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-devops)' }}>
        <Clock size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        4. SLAs, SLOs, and Disaster Recovery
      </h2>
      <TabPanel color="var(--accent-devops)" tabs={[
        { label: 'SLA vs SLO', content: (
          <div>
            <p><strong>SLA (Service Level Agreement):</strong> The legal contract with your customer. "We promise 99.9% uptime. If we drop below that, we refund you $10,000."</p>
            <p><strong>SLO (Service Level Objective):</strong> The internal engineering goal. "We want 99.99% uptime." SLOs are always stricter than SLAs to give engineering a buffer before lawyers get involved.</p>
          </div>
        )},
        { label: 'RTO vs RPO (Disaster)', content: (
          <div>
            <p>If a meteor hits the AWS Datacenter in Virginia, how bad is it?</p>
            <p><strong>RTO (Recovery Time Objective):</strong> How long can the system stay completely dead? (e.g., "We must be back online in 4 hours").</p>
            <p><strong>RPO (Recovery Point Objective):</strong> How much data are we legally allowed to lose? (e.g., "15 minutes". This means we must run database backups every 15 minutes).</p>
          </div>
        )},
        { label: 'Chaos Engineering', content: (
          <div>
            <p>Invented by Netflix (Chaos Monkey). Instead of waiting for disasters, you write a script that randomly shuts down production servers in the middle of the day on purpose.</p>
            <p>Why? To force engineers to build systems so resilient (Kubernetes auto-healing) that even if a server dies randomly, the users never notice.</p>
          </div>
        )}
      ]} />

    </div>
  );
};

export const SDLC = ({ setCurrentPage }) => {
  return (
    <div className="page-enter" style={{ padding: '2rem 1.5rem', maxWidth: '1000px', margin: '0 auto', marginTop: '80px' }}>
      <BackButton onClick={() => setCurrentPage('home')} />
      <HeroCard 
        title="Software Lifecycle (Massive Detail)" eyebrow="Layer 08 · SDLC"
        tagline="How humans organize work. Agile, Scrum, Kanban, TDD, BDD, and the psychological frameworks of shipping code."
        color="var(--accent-sdlc)" icon={Calendar}
        chips={['Agile', 'Scrum', 'Kanban', 'TDD', 'Story Points', 'Jira']}
      />
      
      <AnalogyBox color="var(--accent-sdlc)" text="SDLC is the difference between a lone genius writing code in a basement, and a 5,000-person engineering org actually shipping a working iPhone on time without chaotic overlapping efforts." />

      {/* --- SECTION 1: AGILE VS WATERFALL --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-sdlc)' }}>
        <RefreshCw size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        1. Agile vs Waterfall
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1rem', marginBottom: '2rem' }}>
        <div className="glass-panel p-6">
          <h4 style={{ margin: '0 0 1rem 0' }}>Waterfall (The Old Way)</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Spend 6 months writing requirements. Spend 12 months coding. Spend 3 months testing. Release after 2 years.</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--accent-security)', marginTop: '0.5rem' }}><strong>Flaw:</strong> By the time you launch 2 years later, the market has changed, and nobody wants the product anymore. Or worse, the integration fails at month 18.</p>
        </div>
        <div className="glass-panel p-6">
          <h4 style={{ margin: '0 0 1rem 0' }}>Agile (The Modern Way)</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Work in 2-week cycles (Sprints). Build a tiny feature, test it, and release it to users immediately. Get feedback. Iterate.</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--accent-sdlc)', marginTop: '0.5rem' }}><strong>Benefit:</strong> You pivot instantly if users don't like it. Bugs are caught in days, not years.</p>
        </div>
      </div>

      {/* --- SECTION 2: SCRUM FRAMEWORK --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-sdlc)' }}>
        <Calendar size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        2. The Scrum Framework (Ceremonies)
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>Scrum is the most popular implementation of Agile. It relies on strict recurring meetings (Ceremonies) to keep the team aligned.</p>
        <StepFlow color="var(--accent-sdlc)" steps={[
          { title: 'Sprint Planning', desc: 'Day 1: The team looks at the Backlog (Jira) and pulls in exactly 2-weeks worth of work they promise to finish.' },
          { title: 'Daily Standup', desc: 'Every day for 15 mins: What did I do yesterday? What am I doing today? Am I blocked by anything?' },
          { title: 'Sprint Review', desc: 'Day 14: The team presents a live demo of the working software to stakeholders and product managers.' },
          { title: 'Retrospective', desc: 'Day 14 (Private): The team brutally analyzes themselves: What went well? What went wrong? How do we improve next sprint?' }
        ]} />
      </div>

      {/* --- SECTION 3: ESTIMATION --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-sdlc)' }}>
        <Activity size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        3. Story Point Estimation
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>In Agile, engineers <strong>never</strong> estimate work in hours or days (e.g., "This button will take me 4 hours"). Humans are terrible at time estimation.</p>
        <p>Instead, we use <strong>Story Points</strong> (Relative Complexity). We use the Fibonacci Sequence: 1, 2, 3, 5, 8, 13.</p>
        <ul style={{ marginTop: '1rem' }}>
          <li><strong>1 Point:</strong> Changing text color (trivial).</li>
          <li><strong>3 Points:</strong> Building a standard form (baseline).</li>
          <li><strong>8 Points:</strong> Integrating a complex 3rd party API (high risk, high unknowns).</li>
        </ul>
        <p style={{ marginTop: '1rem' }}><strong>Planning Poker:</strong> The team votes on complexity blindly. If a Junior votes 8, but a Senior votes 2, they debate. The Senior might know a library that makes it easy. The Junior might have spotted a security risk the Senior missed. They converge on an agreement.</p>
      </div>

      {/* --- SECTION 4: TDD & BDD --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-sdlc)' }}>
        <CheckSquare size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        4. Test-Driven Development (TDD)
      </h2>
      <InteractiveCode color="var(--accent-sdlc)" tabs={[
        {
          label: 'The Red-Green-Refactor Cycle',
          icon: <Code2 size={16} />,
          code: `// STEP 1 (RED): Write a test for code that DOES NOT EXIST YET.\n// This test will instantly fail.\ntest('adds 1 + 2 to equal 3', () => {\n  expect(sum(1, 2)).toBe(3);\n});\n\n// STEP 2 (GREEN): Write the absolute minimum code to make it pass.\nfunction sum(a, b) {\n  return a + b;\n}\n\n// STEP 3 (REFACTOR): Clean up the code, knowing the test protects you.`,
          explanation: (
            <>
              <p>Writing tests <em>before</em> you write the code forces you to think about the architecture and edge cases upfront.</p>
              <p>It guarantees 100% test coverage and makes future refactoring completely fearless.</p>
            </>
          )
        }
      ]} />

      {/* --- ULTIMATE CONCEPT GRID --- */}
      <UltimateConceptGrid concepts={sdlcConcepts} color="var(--accent-sdlc)" />

    </div>
  );
};
