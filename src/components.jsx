import React, { useState, useEffect } from 'react';
import { 
  Monitor, Server, Database, Cloud, Shield, GitBranch, 
  Activity, Calendar, ChevronRight, ChevronDown, ArrowLeft,
  Zap, Lock, RefreshCw, BarChart3, CheckCircle, XCircle,
  AlertTriangle, Play, Code2, Search
} from 'lucide-react';

export const Navbar = ({ currentPage, setCurrentPage }) => {
  const navItems = [
    { id: 'home', label: 'Overview', color: 'var(--text-primary)' },
    { id: 'frontend', label: 'Frontend', color: 'var(--accent-frontend)' },
    { id: 'backend', label: 'Backend', color: 'var(--accent-backend)' },
    { id: 'database', label: 'Database', color: 'var(--accent-database)' },
    { id: 'infra', label: 'Infrastructure', color: 'var(--accent-infra)' },
    { id: 'security', label: 'Security', color: 'var(--accent-security)' },
    { id: 'cicd', label: 'CI/CD', color: 'var(--accent-cicd)' },
    { id: 'devops', label: 'DevOps', color: 'var(--accent-devops)' },
    { id: 'lifecycle', label: 'SDLC', color: 'var(--accent-sdlc)' },
    { id: 'systemdesign', label: 'System Design', color: '#ffffff' },
  ];

  return (
    <div style={{ position: 'fixed', top: '15px', left: 0, right: 0, zIndex: 100, display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
      <nav style={{
        background: 'rgba(13, 17, 23, 0.65)', backdropFilter: 'blur(20px)',
        border: '1px solid var(--border)', borderRadius: '100px',
        display: 'flex', alignItems: 'center', padding: '0.4rem 1rem',
        overflowX: 'auto', pointerEvents: 'auto',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)', maxWidth: '95vw'
      }} className="no-scrollbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginRight: '1.5rem', flexShrink: 0, paddingLeft: '0.5rem' }}>
          <img src="/team.jpg" alt="Team Logo" style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--accent-frontend)' }} />
          <span style={{ fontWeight: 800, fontFamily: 'var(--font-heading)' }}>
            Software <span style={{ color: 'var(--accent-frontend)' }}>Stack</span>
          </span>
        </div>
        <div style={{ display: 'flex', gap: '0.2rem' }}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              style={{
                background: currentPage === item.id ? 'rgba(255,255,255,0.1)' : 'transparent',
                border: `1px solid ${currentPage === item.id ? 'rgba(255,255,255,0.2)' : 'transparent'}`,
                color: currentPage === item.id ? item.color : 'var(--text-muted)',
                padding: '0.4rem 0.8rem',
                borderRadius: '100px',
                fontFamily: 'var(--font-body)',
                fontSize: '0.85rem',
                fontWeight: currentPage === item.id ? 600 : 500,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s ease'
              }}
            >
              <span style={{ 
                width: '6px', height: '6px', borderRadius: '50%', 
                background: currentPage === item.id ? item.color : 'transparent',
                boxShadow: currentPage === item.id ? `0 0 8px ${item.color}` : 'none',
                transition: 'all 0.3s'
              }}></span>
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export const HeroCard = ({ title, eyebrow, tagline, color, icon: Icon, chips }) => (
  <div className="glass-card" style={{ borderTop: `3px solid ${color}`, padding: '2.5rem', marginBottom: '2rem' }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
      <div style={{ padding: '1rem', background: 'var(--surface-2)', borderRadius: '12px' }}>
        <Icon size={40} color={color} />
      </div>
      <div>
        <p style={{ color: color, fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.5rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
          {eyebrow}
        </p>
        <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0' }}>{title}</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '600px', marginBottom: '1.5rem' }}>
          {tagline}
        </p>
        <div className="flex" style={{ gap: '0.5rem', flexWrap: 'wrap' }}>
          {chips.map((chip, i) => (
            <span key={i} className="chip" style={{ background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
              {chip}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const AnalogyBox = ({ text, color }) => {
  const getRgb = (c) => {
    switch(c) {
      case 'var(--accent-frontend)': return '88, 166, 255';
      case 'var(--accent-backend)': return '188, 140, 255';
      case 'var(--accent-database)': return '63, 185, 80';
      case 'var(--accent-infra)': return '255, 149, 0';
      case 'var(--accent-security)': return '255, 95, 87';
      case 'var(--accent-cicd)': return '241, 224, 90';
      case 'var(--accent-devops)': return '121, 192, 255';
      case 'var(--accent-sdlc)': return '167, 139, 250';
      default: return '255, 255, 255';
    }
  };

  return (
    <div style={{ 
      background: `rgba(${getRgb(color)}, 0.1)`, 
      borderLeft: `4px solid ${color}`,
      padding: '1.5rem', borderRadius: '0 12px 12px 0', marginBottom: '2rem' 
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
        <span style={{ fontSize: '1.2rem' }}>💡</span>
        <h3 style={{ margin: 0, fontSize: '1.1rem', color }}>Real World Analogy</h3>
      </div>
      <p style={{ margin: 0, color: 'var(--text-primary)' }}>{text}</p>
    </div>
  );
};

export const StepFlow = ({ steps, color }) => (
  <div style={{ position: 'relative', paddingLeft: '1.5rem', margin: '2rem 0' }}>
    <div style={{ position: 'absolute', left: '7px', top: '10px', bottom: '10px', width: '2px', background: 'var(--border)' }}></div>
    {steps.map((step, i) => (
      <div key={i} style={{ position: 'relative', marginBottom: i === steps.length - 1 ? 0 : '1.5rem' }}>
        <div style={{ 
          position: 'absolute', left: '-1.5rem', top: '4px', width: '20px', height: '20px', 
          borderRadius: '50%', background: 'var(--bg-main)', border: `2px solid ${color}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 'bold', zIndex: 2
        }}>{i + 1}</div>
        <div className="glass-panel p-4" style={{ marginLeft: '1rem' }}>
          <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--text-primary)' }}>{step.title}</h4>
          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.95rem' }}>{step.desc}</p>
        </div>
      </div>
    ))}
  </div>
);

export const DataTable = ({ headers, rows }) => (
  <div className="table-wrapper" style={{ margin: '1.5rem 0' }}>
    <table>
      <thead>
        <tr>
          {headers.map((h, i) => <th key={i}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => <td key={j}>{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const ChipGrid = ({ title, items, color }) => (
  <div style={{ marginBottom: '2rem' }}>
    <h3 style={{ marginBottom: '1rem' }}>{title}</h3>
    <div className="flex" style={{ gap: '0.8rem', flexWrap: 'wrap' }}>
      {items.map((item, i) => (
        <div key={i} className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {item.icon && <span>{item.icon}</span>}
          <span style={{ fontWeight: 600, color: color || 'var(--text-primary)' }}>{item.name}</span>
          {item.label && <span className="chip" style={{ background: 'var(--surface-3)', marginLeft: '0.5rem', fontSize: '0.75rem' }}>{item.label}</span>}
        </div>
      ))}
    </div>
  </div>
);

export const TabPanel = ({ tabs, color }) => {
  const [active, setActive] = useState(0);
  return (
    <div className="glass-card" style={{ overflow: 'hidden', marginBottom: '2rem' }}>
      <div style={{ display: 'flex', background: 'var(--surface-2)', borderBottom: '1px solid var(--border)' }}>
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            style={{
              padding: '1rem 1.5rem',
              background: 'transparent',
              border: 'none',
              borderBottom: active === i ? `2px solid ${color}` : '2px solid transparent',
              color: active === i ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: active === i ? 600 : 400,
              cursor: 'pointer',
              flex: 1,
              transition: 'all 0.2s',
              fontFamily: 'var(--font-body)'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="p-6">
        {tabs[active].content}
      </div>
    </div>
  );
};

export const ExpandableCard = ({ title, badge, content, color, icon: Icon }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="glass-panel clickable" onClick={() => setOpen(!open)} style={{ marginBottom: '1rem', overflow: 'hidden' }}>
      <div style={{ padding: '1.2rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {Icon && <Icon size={20} color={color} />}
          <span style={{ fontWeight: 600, fontSize: '1.1rem' }}>{title}</span>
          {badge && <span className="chip" style={{ border: `1px solid ${color}`, color }}>{badge}</span>}
        </div>
        {open ? <ChevronDown size={20} color="var(--text-muted)" /> : <ChevronRight size={20} color="var(--text-muted)" />}
      </div>
      <div style={{ 
        maxHeight: open ? '1000px' : '0', 
        opacity: open ? 1 : 0,
        transition: 'all 0.3s ease-in-out',
        overflow: 'hidden'
      }}>
        <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', borderTop: '1px solid var(--border)', marginTop: '0.5rem', paddingTop: '1rem' }}>
          {content}
        </div>
      </div>
    </div>
  );
};

export const ProgressBar = ({ label, target, percentage, color }) => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setWidth(percentage), 100);
    return () => clearTimeout(timer);
  }, [percentage]);
  
  return (
    <div style={{ marginBottom: '1.2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem', fontSize: '0.9rem' }}>
        <span style={{ fontWeight: 500 }}>{label}</span>
        <span style={{ color: 'var(--text-muted)' }}>Target: {target}</span>
      </div>
      <div style={{ height: '8px', background: 'var(--surface-3)', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{ 
          height: '100%', width: `${width}%`, background: color, 
          borderRadius: '4px', transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)' 
        }}></div>
      </div>
    </div>
  );
};

export const MiniCardGrid = ({ items, color }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: '1rem', marginBottom: '2rem' }}>
    {items.map((item, i) => (
      <div key={i} className="glass-panel p-4 clickable" style={{ borderTop: `2px solid ${color}` }}>
        <h4 style={{ margin: '0 0 0.5rem 0', color }}>{item.title}</h4>
        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{item.desc}</p>
      </div>
    ))}
  </div>
);

export const CodeBlock = ({ code, language }) => (
  <div style={{ background: '#0a0e14', border: '1px solid var(--border)', borderRadius: '8px', padding: '1rem', overflowX: 'auto', margin: '1rem 0' }}>
    <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#c9d1d9' }}>
      <code>{code}</code>
    </pre>
  </div>
);

export const BackButton = ({ onClick }) => (
  <button onClick={onClick} className="clickable" style={{ 
    display: 'flex', alignItems: 'center', gap: '0.5rem', 
    background: 'transparent', border: 'none', color: 'var(--text-muted)',
    fontSize: '0.9rem', cursor: 'pointer', marginBottom: '1.5rem', fontFamily: 'var(--font-body)'
  }}>
    <ArrowLeft size={16} /> Back to Overview
  </button>
);

export const InteractiveCode = ({ tabs, color }) => {
  const [activeTab, setActiveTab] = useState(0);
  
  return (
    <div className="glass-panel" style={{ overflow: 'hidden', marginBottom: '2rem', borderTop: `2px solid ${color}` }}>
      {/* Tabs Header */}
      <div style={{ display: 'flex', background: 'rgba(5, 8, 16, 0.5)', borderBottom: '1px solid var(--border)', overflowX: 'auto' }} className="no-scrollbar">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => setActiveTab(i)}
            style={{
              padding: '0.8rem 1.2rem',
              background: activeTab === i ? 'rgba(255,255,255,0.05)' : 'transparent',
              border: 'none',
              borderBottom: activeTab === i ? `2px solid ${color}` : '2px solid transparent',
              color: activeTab === i ? 'var(--text-primary)' : 'var(--text-muted)',
              fontWeight: activeTab === i ? 600 : 400,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              fontFamily: 'var(--font-body)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s'
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>
      
      {/* Content Area (Split View or Single View) */}
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ minHeight: '300px' }}>
        {/* Left Side: Code */}
        <div style={{ background: '#0a0e14', padding: '1.5rem', overflowX: 'auto', borderRight: '1px solid var(--border)' }}>
          {tabs[activeTab].code ? (
            <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.85rem', color: '#c9d1d9' }}>
              <code>{tabs[activeTab].code}</code>
            </pre>
          ) : (
            <div style={{ color: 'var(--text-muted)', fontStyle: 'italic', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
              No code provided for this step.
            </div>
          )}
        </div>
        
        {/* Right Side: Explanation or Preview */}
        <div style={{ padding: '1.5rem', background: 'var(--surface-1)' }}>
          {tabs[activeTab].preview ? (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <h4 style={{ color, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Play size={16}/> Live Preview</h4>
              <div style={{ flex: 1, border: '1px dashed var(--border)', borderRadius: '8px', padding: '1rem', background: 'var(--bg-main)' }}>
                {tabs[activeTab].preview}
              </div>
            </div>
          ) : (
            <div style={{ height: '100%' }}>
              <h4 style={{ color, marginBottom: '1rem' }}>Explanation</h4>
              <div style={{ color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: '1.6' }}>
                {tabs[activeTab].explanation}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export const UltimateConceptGrid = ({ concepts, color }) => {
  const [search, setSearch] = useState('');
  const filtered = concepts.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.category.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px dashed var(--border)' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color }}>The Ultimate 100-Million Concept Directory</h2>
        <p style={{ color: 'var(--text-muted)' }}>Search through hundreds of advanced concepts, each with live code and output.</p>
        
        <div style={{ 
          position: 'relative', maxWidth: '600px', margin: '2rem auto 0 auto', 
          background: 'var(--surface-1)', borderRadius: '8px', border: `1px solid ${color}` 
        }}>
          <Search size={20} color={color} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)' }} />
          <input 
            type="text" 
            placeholder="Search for a concept (e.g. 'Closures', 'Promises', 'BEM')..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: '100%', padding: '1rem 1rem 1rem 45px', background: 'transparent',
              border: 'none', color: '#fff', fontSize: '1rem', outline: 'none'
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{ gap: '1.5rem' }}>
        {filtered.map((concept, i) => (
          <ExpandableCard 
            key={i} 
            title={concept.title} 
            badge={concept.category} 
            color={color} 
            content={
              <div>
                <p style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>{concept.desc}</p>
                {concept.code && (
                  <div style={{ background: '#0a0e14', border: '1px solid var(--border)', borderRadius: '8px', padding: '1rem', overflowX: 'auto', marginBottom: '1rem' }}>
                    <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: '#c9d1d9' }}>
                      <code>{concept.code}</code>
                    </pre>
                  </div>
                )}
                {concept.output && (
                  <div>
                    <h5 style={{ color, marginBottom: '0.5rem', fontSize: '0.8rem' }}>OUTPUT / RESULT:</h5>
                    <div style={{ background: 'var(--surface-2)', padding: '0.8rem', borderRadius: '4px', borderLeft: `3px solid ${color}`, fontSize: '0.85rem' }}>
                      {concept.output}
                    </div>
                  </div>
                )}
              </div>
            }
          />
        ))}
      </div>
      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>
          No concepts found for "{search}". Try another term.
        </div>
      )}
    </div>
  );
};

export const RoadmapList = ({ title, color, roadmap }) => {
  return (
    <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', borderTop: `4px solid ${color}` }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ background: 'var(--surface-2)', padding: '0.8rem', borderRadius: '12px' }}>
          <CheckCircle size={24} color={color} />
        </div>
        <div>
          <h2 style={{ margin: 0, color }}>{title}</h2>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>Complete learning path and syllabus</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '1.5rem' }}>
        {Object.entries(roadmap).map(([category, items], i) => (
          <div key={i} style={{ background: 'var(--surface-1)', borderRadius: '8px', padding: '1.2rem', border: '1px solid var(--border)' }}>
            <h4 style={{ color: color, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ 
                background: 'var(--surface-3)', width: '24px', height: '24px', borderRadius: '50%', 
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' 
              }}>{i + 1}</span>
              {category}
            </h4>
            <ul style={{ listStyleType: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {items.map((item, j) => (
                <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: color, marginTop: '7px', flexShrink: 0 }}></div>
                  <span style={{ flex: 1 }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
