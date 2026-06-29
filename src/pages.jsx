import React, { useState, useEffect } from 'react';
import { 
  Monitor, Server, Database, Cloud, Shield, GitBranch, 
  Activity, Calendar, Play, Code2, Zap, Lock, RefreshCw, BarChart3, CheckCircle, XCircle, LayoutTemplate,
  Layers, Cpu, Globe, Key, FileCode, Box, Smartphone, Share2, ArrowRight
} from 'lucide-react';

import {
  HeroCard, AnalogyBox, StepFlow, DataTable, ChipGrid, TabPanel, ExpandableCard,
  ProgressBar, MiniCardGrid, InteractiveCode, BackButton, CodeBlock, UltimateConceptGrid, RoadmapList
} from './components';
import { frontendConcepts, frontendRoadmap } from './data_frontend';
import { backendConcepts, backendRoadmap } from './data_backend';

export const Home = ({ setCurrentPage }) => {
  return (
    <div className="page-enter" style={{ padding: '2rem 1.5rem', maxWidth: '1200px', margin: '0 auto', marginTop: '80px' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <span className="chip" style={{ border: '1px solid var(--accent-frontend)', color: 'var(--accent-frontend)' }}>100-Million Concept Expansion</span>
        <h1 className="hero-title" style={{ marginTop: '1rem', marginBottom: '1rem' }}>
          How <span className="gradient-text">Software</span> Works
        </h1>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto' }}>
          The ultimate, exhaustive architectural breakdown of modern full-stack development. Click on any component to deep dive into thousands of advanced concepts.
        </p>
        <div style={{ marginTop: '3rem', display: 'flex', justifyItems: 'center', justifyContent: 'center', alignItems: 'center', position: 'relative', height: '260px' }}>
          
          {/* Animated Spinning Rings */}
          <div style={{
            position: 'absolute',
            width: '240px',
            height: '240px',
            borderRadius: '50%',
            border: '2px dashed var(--accent-frontend)',
            borderTop: '2px solid var(--accent-backend)',
            borderBottom: '2px solid var(--accent-database)',
            animation: 'spinRing 8s linear infinite',
            zIndex: 0
          }}></div>

          <div style={{
            position: 'absolute',
            width: '210px',
            height: '210px',
            borderRadius: '50%',
            border: '2px dotted var(--accent-infra)',
            animation: 'spinRingReverse 12s linear infinite',
            zIndex: 0
          }}></div>
          
          <img 
            src="/team.jpg" 
            alt="The Team" 
            style={{ 
              width: '180px', 
              height: '180px', 
              borderRadius: '50%', 
              objectFit: 'cover', 
              border: '4px solid var(--bg-main)', 
              animation: 'imagePulse 3s infinite',
              position: 'relative',
              zIndex: 1,
              boxShadow: '0 0 20px rgba(0,0,0,0.5)'
            }} 
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8" style={{ gap: '1rem', marginBottom: '4rem' }}>
        {[
          { label: 'Architecture Layers', value: '8', color: 'var(--accent-frontend)' },
          { label: 'Target API Speed', value: '<200ms', color: 'var(--accent-backend)' },
          { label: 'Uptime SLA', value: '99.99%', color: 'var(--accent-database)' },
          { label: 'Auto-Scale', value: '∞', color: 'var(--accent-infra)' },
          { label: 'Zero Trust', value: '100%', color: 'var(--accent-security)' },
          { label: 'Auto Deploys', value: 'CI/CD', color: 'var(--accent-cicd)' },
          { label: 'SRE Monitoring', value: '24/7', color: 'var(--accent-devops)' },
          { label: 'Agile Delivery', value: '2wks', color: 'var(--accent-sdlc)' }
        ].map((stat, i) => (
          <div key={i} className="glass-panel p-4" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: stat.color }}>{stat.value}</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{stat.label}</div>
          </div>
        ))}
      </div>      <div style={{ marginBottom: '4rem' }}>
        <h2 style={{ marginBottom: '2rem', textAlign: 'center' }}>Complete Request Flow — Architecture Demography</h2>
        
        <div style={{ position: 'relative', padding: '3rem', background: 'var(--surface-1)', borderRadius: '16px', border: '1px solid var(--border)' }}>
          
          {/* Main Flow Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: '2rem', alignItems: 'center', justifyItems: 'center' }}>
            
            <div className="glass-card p-6 clickable flex-col items-center relative w-full" onClick={() => setCurrentPage('frontend')} style={{ maxWidth: '250px', borderTop: '4px solid var(--accent-frontend)', textAlign: 'center' }}>
              <Monitor size={40} color="var(--accent-frontend)" style={{ marginBottom: '1rem' }} />
              <h4 style={{ margin: 0 }}>1. Frontend</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.5rem 0 0 0' }}>User interacts in browser</p>
              <div className="hidden md:block" style={{ position: 'absolute', right: '-40px', top: '50%', transform: 'translateY(-50%)', color: 'var(--border-highlight)' }}>
                <svg width="40" height="24" viewBox="0 0 40 24" fill="none"><path d="M0 12H38M38 12L28 2M38 12L28 22" stroke="currentColor" strokeWidth="2"/></svg>
              </div>
            </div>

            <div className="glass-card p-6 clickable flex-col items-center relative w-full" onClick={() => setCurrentPage('security')} style={{ maxWidth: '250px', borderTop: '4px solid var(--accent-security)', textAlign: 'center' }}>
              <Shield size={40} color="var(--accent-security)" style={{ marginBottom: '1rem' }} />
              <h4 style={{ margin: 0 }}>2. API Gateway</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.5rem 0 0 0' }}>Validates JWT, WAF, CORS</p>
              <div className="hidden md:block" style={{ position: 'absolute', right: '-40px', top: '50%', transform: 'translateY(-50%)', color: 'var(--border-highlight)' }}>
                <svg width="40" height="24" viewBox="0 0 40 24" fill="none"><path d="M0 12H38M38 12L28 2M38 12L28 22" stroke="currentColor" strokeWidth="2"/></svg>
              </div>
            </div>

            <div className="glass-card p-6 clickable flex-col items-center relative w-full" onClick={() => setCurrentPage('backend')} style={{ maxWidth: '250px', borderTop: '4px solid var(--accent-backend)', textAlign: 'center' }}>
              <Server size={40} color="var(--accent-backend)" style={{ marginBottom: '1rem' }} />
              <h4 style={{ margin: 0 }}>3. Backend</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.5rem 0 0 0' }}>Business Logic & Cache</p>
              <div className="hidden md:block" style={{ position: 'absolute', bottom: '-40px', left: '50%', transform: 'translateX(-50%)', color: 'var(--border-highlight)' }}>
                <svg width="24" height="40" viewBox="0 0 24 40" fill="none"><path d="M12 0V38M12 38L2 28M12 38L22 28" stroke="currentColor" strokeWidth="2"/></svg>
              </div>
            </div>

            <div className="hidden md:block"></div>
            <div className="hidden md:block"></div>

            <div className="glass-card p-6 clickable flex-col items-center w-full relative" onClick={() => setCurrentPage('database')} style={{ maxWidth: '250px', borderTop: '4px solid var(--accent-database)', textAlign: 'center' }}>
              <Database size={40} color="var(--accent-database)" style={{ marginBottom: '1rem' }} />
              <h4 style={{ margin: 0 }}>4. Database</h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0.5rem 0 0 0' }}>Persistent Data Storage</p>
            </div>
            
          </div>

          <div style={{ borderTop: '2px dashed var(--border-highlight)', margin: '4rem 0 2rem 0', position: 'relative' }}>
             <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'var(--surface-1)', padding: '0 1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                Supporting Infrastructure & DevOps
             </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-2 md:grid-cols-4" style={{ gap: '1rem' }}>
             <div className="glass-card p-4 clickable flex flex-col items-center justify-center gap-2" onClick={() => setCurrentPage('infra')} style={{ borderBottom: '3px solid var(--accent-infra)', textAlign: 'center' }}>
                <Cloud size={24} color="var(--accent-infra)" />
                <h4 style={{ margin: 0, fontSize: '0.9rem' }}>Infrastructure</h4>
             </div>
             
             <div className="glass-card p-4 clickable flex flex-col items-center justify-center gap-2" onClick={() => setCurrentPage('cicd')} style={{ borderBottom: '3px solid var(--accent-cicd)', textAlign: 'center' }}>
                <GitBranch size={24} color="var(--accent-cicd)" />
                <h4 style={{ margin: 0, fontSize: '0.9rem' }}>CI/CD Pipeline</h4>
             </div>

             <div className="glass-card p-4 clickable flex flex-col items-center justify-center gap-2" onClick={() => setCurrentPage('devops')} style={{ borderBottom: '3px solid var(--accent-devops)', textAlign: 'center' }}>
                <Activity size={24} color="var(--accent-devops)" />
                <h4 style={{ margin: 0, fontSize: '0.9rem' }}>DevOps & SRE</h4>
             </div>

             <div className="glass-card p-4 clickable flex flex-col items-center justify-center gap-2" onClick={() => setCurrentPage('systemdesign')} style={{ borderBottom: '3px solid #fff', textAlign: 'center' }}>
                <LayoutTemplate size={24} color="#fff" />
                <h4 style={{ margin: 0, fontSize: '0.9rem' }}>System Design</h4>
             </div>
          </div>

        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: '1.5rem', marginBottom: '4rem' }}>
        {[
          { id: 'frontend', name: 'Frontend', color: 'var(--accent-frontend)', icon: Monitor, desc: 'The User Interface layer running in the browser.', tech: ['React', 'HTML', 'CSS', 'JS'] },
          { id: 'backend', name: 'Backend', color: 'var(--accent-backend)', icon: Server, desc: 'API layer that handles business logic and validation.', tech: ['Node.js', 'Go', 'Python', 'Java'] },
          { id: 'database', name: 'Database', color: 'var(--accent-database)', icon: Database, desc: 'Persistent storage for application data state.', tech: ['PostgreSQL', 'MongoDB', 'Redis'] },
          { id: 'infra', name: 'Infrastructure', color: 'var(--accent-infra)', icon: Cloud, desc: 'The underlying servers, networks, and cloud resources.', tech: ['AWS', 'Docker', 'Kubernetes'] },
          { id: 'security', name: 'Security', color: 'var(--accent-security)', icon: Shield, desc: 'Authentication, authorization, and threat prevention.', tech: ['Okta', 'JWT', 'WAF', 'TLS'] },
          { id: 'cicd', name: 'CI/CD', color: 'var(--accent-cicd)', icon: GitBranch, desc: 'Automated pipelines for testing and deploying code.', tech: ['GitHub Actions', 'Jenkins'] },
          { id: 'devops', name: 'DevOps', color: 'var(--accent-devops)', icon: Activity, desc: 'Observability, logging, and reliability engineering.', tech: ['Grafana', 'Datadog', 'ELK'] },
          { id: 'lifecycle', name: 'SDLC', color: 'var(--accent-sdlc)', icon: Calendar, desc: 'The end-to-end software development lifecycle process.', tech: ['Agile', 'Scrum', 'Jira'] },
          { id: 'systemdesign', name: 'System Design', color: '#fff', icon: LayoutTemplate, desc: 'Architecting large scale systems and folder structures.', tech: ['Kafka', 'Redis', 'Microservices'] }
        ].map(layer => (
          <div key={layer.id} className="glass-card p-6 clickable flex flex-col justify-between" style={{ borderBottom: `2px solid ${layer.color}` }} onClick={() => setCurrentPage(layer.id)}>
            <div>
              <div className="flex items-center gap-4" style={{ marginBottom: '1rem' }}>
                <layer.icon size={32} color={layer.color} />
                <h3 style={{ margin: 0, color: layer.color }}>{layer.name}</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>{layer.desc}</p>
            </div>
            <div>
              <div className="flex gap-2" style={{ flexWrap: 'wrap', marginBottom: '1rem' }}>
                {layer.tech.map((t, i) => <span key={i} className="chip" style={{ background: 'var(--surface-2)', fontSize: '0.75rem' }}>{t}</span>)}
              </div>
              <div style={{ color: layer.color, fontSize: '0.85rem', fontWeight: 600 }}>Explore full detail →</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const Frontend = ({ setCurrentPage }) => {
  return (
    <div className="page-enter" style={{ padding: '2rem 1.5rem', maxWidth: '1000px', margin: '0 auto', marginTop: '80px' }}>
      <BackButton onClick={() => setCurrentPage('home')} />
      <HeroCard 
        title="Frontend Mastery (100-Million Concept Expansion)" eyebrow="Layer 01 · Frontend"
        tagline="The most exhaustive guide to HTML, CSS, JavaScript, React architectures, WebAssembly, WebGL, and Micro-Frontends."
        color="var(--accent-frontend)" icon={Monitor}
        chips={['WebAssembly (Wasm)', 'WebGL', 'Shadow DOM', 'WebRTC', 'React Context API', 'Next.js App Router']}
      />
      
      <AnalogyBox color="var(--accent-frontend)" text="Think of Frontend like building a house. HTML is the framing. CSS is the paint. JavaScript is the electricity. React is a team of expert contractors. WebGL is the holographic entertainment system. WebAssembly is importing a massive titanium factory directly into your living room." />

      {/* --- SECTION 1: EXTREME BROWSER APIS --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: 'var(--accent-frontend)' }}>
        <FileCode size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        1. Extreme Browser Capabilities (Beyond HTML)
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1rem', marginBottom: '2rem' }}>
        <ExpandableCard title="WebAssembly (Wasm)" color="var(--accent-frontend)" badge="C++/Rust in Browser"
          content={<div>
            <p>JavaScript is fast, but not fast enough for 3D Video Games or Video Editing (Figma, AutoCAD).</p>
            <p>WebAssembly allows you to write code in <strong>Rust, C++, or Go</strong>, compile it down to raw binary, and run it directly inside the browser at near-native CPU speeds. It operates alongside JavaScript.</p>
          </div>} />
        <ExpandableCard title="WebGL & Three.js" color="var(--accent-frontend)" badge="GPU Rendering"
          content={<div>
            <p>HTML is rendered by the CPU. WebGL allows the browser to talk directly to your computer's <strong>Graphics Card (GPU)</strong> to render complex 3D models and lighting effects at 60 Frames Per Second. Three.js is the most popular library to make this easier.</p>
          </div>} />
        <ExpandableCard title="WebRTC (Peer-to-Peer)" color="var(--accent-frontend)" badge="Zoom/Discord"
          content={<div>
            <p>Standard data goes: User 1 → Server → User 2. (Too slow for live video calls).</p>
            <p><strong>WebRTC</strong> allows User 1 and User 2 to open a direct, encrypted UDP connection between their two laptops, completely bypassing the backend server! Used for video chat and live streaming.</p>
          </div>} />
        <ExpandableCard title="Shadow DOM & Web Components" color="var(--accent-frontend)" badge="Encapsulation"
          content={<div>
            <p>If you build a standard HTML widget, the website's global CSS will accidentally override your widget's styles.</p>
            <p>The <strong>Shadow DOM</strong> creates a secret, hidden HTML tree inside an element. Global CSS cannot pierce the Shadow DOM, ensuring your component looks perfect everywhere.</p>
          </div>} />
      </div>

      {/* --- SECTION 2: ADVANCED CSS ARCHITECTURE --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: '#38bdf8' }}>
        <Box size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        2. CSS Architecture & Preprocessors
      </h2>
      <TabPanel color="#38bdf8" tabs={[
        { label: 'CSS Variables (Custom Properties)', content: (
          <div>
            <CodeBlock code={`:root {\n  --primary-color: #38bdf8;\n}\n\nbutton {\n  background-color: var(--primary-color);\n}`} />
            <p>Native variables in CSS. Crucial for implementing Dark Mode. You just change the variable value in JS, and the entire app repaints instantly without reloading.</p>
          </div>
        )},
        { label: 'BEM Naming Convention', content: (
          <div>
            <p>Block, Element, Modifier. A strict way to name classes so they never conflict in massive 100-page applications.</p>
            <CodeBlock code={`/* Block */\n.card { ... }\n\n/* Element (Double Underscore) */\n.card__title { ... }\n\n/* Modifier (Double Dash) */\n.card--active { ... }`} />
          </div>
        )},
        { label: 'Tailwind CSS (Utility-First)', content: (
          <div>
            <p>Instead of writing custom CSS files, you use thousands of tiny helper classes directly in your HTML.</p>
            <CodeBlock code={`<div class="flex items-center justify-between p-4 bg-blue-500 rounded-lg shadow-xl">\n  Hello World\n</div>`} />
            <p>Fastest way to build UIs, absolutely dominates modern React development.</p>
          </div>
        )}
      ]} />

      {/* --- SECTION 3: EXTREME JAVASCRIPT & REACT --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: '#61dafb' }}>
        <Globe size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        3. Extreme React Architectures
      </h2>
      <InteractiveCode color="#61dafb" tabs={[
        {
          label: 'Context API (State Tunneling)',
          icon: <Share2 size={16} />,
          code: `import { createContext, useContext } from 'react';\n\n// 1. Create the wormhole\nconst ThemeContext = createContext('light');\n\nfunction App() {\n  return (\n    // 2. Provide the data at the very top of the app\n    <ThemeContext.Provider value="dark">\n      <DeeplyNestedComponent />\n    </ThemeContext.Provider>\n  );\n}\n\nfunction DeeplyNestedComponent() {\n  // 3. Teleport the data down without passing props!\n  const theme = useContext(ThemeContext);\n  return <div className={theme}>...</div>;\n}`,
          explanation: (
            <>
              <p>Solves "Prop Drilling". If a component 10 levels deep needs the user's login state, you don't want to pass it manually through all 10 parent components. Context acts like a teleportation portal for data.</p>
            </>
          )
        },
        {
          label: 'React Query (Server State)',
          icon: <Database size={16} />,
          code: `import { useQuery } from '@tanstack/react-query';\n\nfunction UserProfile() {\n  const { data, isLoading, error } = useQuery({\n    queryKey: ['user', 1],\n    queryFn: () => fetch('/api/user/1').then(res => res.json())\n  });\n\n  if (isLoading) return 'Loading...';\n  return <div>{data.name}</div>;\n}`,
          explanation: (
            <>
              <p>Using standard `useEffect` to fetch data is outdated. <strong>React Query</strong> automatically caches data, retries failed requests 3 times, and deduplicates identical requests happening at the same time.</p>
            </>
          )
        },
        {
          label: 'Micro-Frontends',
          icon: <Layers size={16} />,
          code: `// Module Federation (Webpack 5)\n// Team A deploys the Header component to https://header.app.com\n// Team B deploys the Main App to https://main.app.com\n\n// Team B imports Team A's live code dynamically at runtime!\nimport Header from 'remoteApp/Header';`,
          explanation: (
            <>
              <p>Just like Microservices for the backend, <strong>Micro-frontends</strong> allow 5 different teams to build 5 different parts of the website using React, Vue, and Angular, and stitch them all together into one single screen.</p>
            </>
          )
        }
      ]} />

      {/* --- ROADMAP --- */}
      <RoadmapList title="Roadmap of Frontend Development" color="var(--accent-frontend)" roadmap={frontendRoadmap} />

      {/* --- ULTIMATE CONCEPT GRID --- */}
      <UltimateConceptGrid concepts={frontendConcepts} color="var(--accent-frontend)" />

    </div>
  );
};

export const Backend = ({ setCurrentPage }) => {
  return (
    <div className="page-enter" style={{ padding: '2rem 1.5rem', maxWidth: '1000px', margin: '0 auto', marginTop: '80px' }}>
      <BackButton onClick={() => setCurrentPage('home')} />
      <HeroCard 
        title="Backend Mastery (100-Million Concept Expansion)" eyebrow="Layer 02 · Backend"
        tagline="The brain of the application. Explore GraphQL, gRPC, Message Brokers, Background Workers, CRON Jobs, and Webhooks."
        color="var(--accent-backend)" icon={Server}
        chips={['GraphQL', 'gRPC (Protobuf)', 'Webhooks', 'BullMQ Workers', 'CRON', 'Rate Limiting']}
      />
      
      <AnalogyBox color="var(--accent-backend)" text="Think of the Backend as the ultimate bureaucracy. REST is filling out a standard paper form. GraphQL is a magic form where you cross out the boxes you don't want. gRPC is a laser-fast binary transmission directly into the manager's brain. Background workers are the interns doing the heavy lifting overnight." />

      {/* --- SECTION 1: API PROTOCOLS --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: '#bc8cff' }}>
        <Globe size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        1. API Protocols (REST vs GraphQL vs gRPC)
      </h2>
      <TabPanel color="var(--accent-backend)" tabs={[
        { label: 'REST (Representational State Transfer)', content: (
          <div>
            <p>The standard of the web. Uses standard HTTP methods: <code>GET</code>, <code>POST</code>, <code>PUT</code>, <code>DELETE</code> mapping to specific URLs like <code>/users/123</code>.</p>
            <p><strong>Problem: Overfetching.</strong> If you hit <code>/users/123</code> to just get the user's name, REST forces the server to return all 50 columns from the database (Name, Email, Address, PasswordHash, Phone).</p>
          </div>
        )},
        { label: 'GraphQL (Meta)', content: (
          <div>
            <p>Invented by Facebook. There is only ONE URL: <code>POST /graphql</code>.</p>
            <CodeBlock code={`// The Frontend asks for exactly what it wants:\nquery {\n  user(id: 123) {\n    name\n    avatarUrl\n  }\n}`} />
            <p>The backend parses the query and returns <em>only</em> those 2 fields. Fixes overfetching and underfetching completely.</p>
          </div>
        )},
        { label: 'gRPC (Google)', content: (
          <div>
            <p>Remote Procedure Call. The absolute fastest way for two backend servers to talk to each other. Uses HTTP/2 and Protocol Buffers (Protobuf).</p>
            <p>Instead of sending bulky text (JSON), gRPC compiles data down into raw 0s and 1s (Binary). It is up to 10x faster than REST. Primarily used for Microservice-to-Microservice communication.</p>
          </div>
        )}
      ]} />

      {/* --- SECTION 2: ASYNC JOBS & WORKERS --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: '#bc8cff' }}>
        <Cpu size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        2. Background Workers & CRON
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1rem', marginBottom: '2rem' }}>
        <div className="glass-panel p-6">
          <h4 style={{ margin: '0 0 1rem 0' }}>Background Workers (BullMQ)</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>If a user clicks "Generate 50-page PDF", you cannot make them stare at a loading spinner for 5 minutes. The API connection will timeout.</p>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}><strong>Solution:</strong> The API instantly replies "Job Started". It puts a ticket into a Redis Queue. A separate Worker Server pulls the ticket, generates the PDF in the background, and emails it to the user when finished.</p>
        </div>
        <div className="glass-panel p-6">
          <h4 style={{ margin: '0 0 1rem 0' }}>CRON Jobs</h4>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Scheduled tasks that run on a timer. (e.g., "Charge all monthly subscriptions on the 1st of every month at Midnight").</p>
          <CodeBlock code={`// ┌───────────── minute (0 - 59)\n// │ ┌───────────── hour (0 - 23)\n// │ │ ┌───────────── day of the month (1 - 31)\n// │ │ │ ┌───────────── month (1 - 12)\n// │ │ │ │ ┌───────────── day of the week (0 - 6)\n// * * * * *\n0 0 1 * * chargeSubscriptions()`} />
        </div>
      </div>

      {/* --- SECTION 3: WEBHOOKS --- */}
      <h2 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem', marginTop: '4rem', color: '#bc8cff' }}>
        <Share2 size={24} style={{ display: 'inline', marginRight: '10px', position: 'relative', top: '5px' }} />
        3. Webhooks (Event Push)
      </h2>
      <div className="glass-panel p-6" style={{ marginBottom: '2rem' }}>
        <p>If you use Stripe for payments, how does your database know the credit card succeeded?</p>
        <p><strong>Bad Way (Polling):</strong> Your server asks Stripe "Did it work?" every 5 seconds. This wastes massive CPU.</p>
        <p><strong>Good Way (Webhooks):</strong> You give Stripe a secret URL on your server (<code>https://api.you.com/webhook/stripe</code>). You do nothing. When the payment succeeds, Stripe shoots an HTTP POST request directly into your server telling you it worked. It's a reverse-API!</p>
      </div>

      {/* --- ROADMAP --- */}
      <RoadmapList title="Roadmap of Backend Development" color="var(--accent-backend)" roadmap={backendRoadmap} />

      {/* --- ULTIMATE CONCEPT GRID --- */}
      <UltimateConceptGrid concepts={backendConcepts} color="var(--accent-backend)" />

    </div>
  );
};
