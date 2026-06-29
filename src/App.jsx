import React, { useState } from 'react';
import { Navbar } from './components';
import { Home, Frontend, Backend } from './pages';
import { DatabaseLayer, InfraLayer } from './pages_db_infra';
import { Security, CICD } from './pages_sec_cicd';
import { DevOps, SDLC } from './pages_devops_sdlc';
import { SystemDesign } from './pages_system_design';
import './index.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home setCurrentPage={setCurrentPage} />;
      case 'frontend': return <Frontend setCurrentPage={setCurrentPage} />;
      case 'backend': return <Backend setCurrentPage={setCurrentPage} />;
      case 'database': return <DatabaseLayer setCurrentPage={setCurrentPage} />;
      case 'infra': return <InfraLayer setCurrentPage={setCurrentPage} />;
      case 'security': return <Security setCurrentPage={setCurrentPage} />;
      case 'cicd': return <CICD setCurrentPage={setCurrentPage} />;
      case 'devops': return <DevOps setCurrentPage={setCurrentPage} />;
      case 'lifecycle': return <SDLC setCurrentPage={setCurrentPage} />;
      case 'systemdesign': return <SystemDesign setCurrentPage={setCurrentPage} />;
      default: return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <>
      {/* Background elements for True Glassmorphism */}
      <div className="bg-grid"></div>
      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 }}>
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main style={{ flex: 1 }}>
          {renderPage()}
        </main>
      </div>
    </>
  );
}
