import React, { useState } from 'react';
import PromptLab from './components/PromptLab';
import MultimodalPlayground from './components/MultimodalPlayground';
import AgentWorkflow from './components/AgentWorkflow';
import RagSandbox from './components/RagSandbox';
import DocsDashboard from './components/DocsDashboard';

export default function App() {
  const [activeTab, setActiveTab] = useState('prompt');

  // Renders the selected tab component
  const renderTabContent = () => {
    switch (activeTab) {
      case 'prompt':
        return <PromptLab />;
      case 'multimodal':
        return <MultimodalPlayground />;
      case 'agent':
        return <AgentWorkflow />;
      case 'rag':
        return <RagSandbox />;
      case 'docs':
        return <DocsDashboard />;
      default:
        return <PromptLab />;
    }
  };

  return (
    <div className="app-wrapper anim-fade-in">
      {/* Dashboard Top Header Bar */}
      <header className="app-header">
        <div className="brand-wrapper">
          <h1 className="brand-logo">Aetheris<span>.AI</span></h1>
          <div className="app-meta-stats">
            <span className="meta-pill">
              <span className="dot"></span> Systems Live
            </span>
            <span className="meta-pill text-muted">
              🚀 Workspace: Active
            </span>
            <span className="meta-pill text-muted">
              🤖 Port: 5173
            </span>
          </div>
        </div>

        {/* Dynamic Tab Switcher */}
        <nav className="tab-navigation">
          <button 
            onClick={() => setActiveTab('prompt')}
            className={`nav-tab ${activeTab === 'prompt' ? 'active' : ''}`}
            aria-current={activeTab === 'prompt' ? 'page' : undefined}
          >
            🧪 Prompt Laboratory
          </button>
          <button 
            onClick={() => setActiveTab('multimodal')}
            className={`nav-tab ${activeTab === 'multimodal' ? 'active' : ''}`}
            aria-current={activeTab === 'multimodal' ? 'page' : undefined}
          >
            👁️ Multimodal Canvas
          </button>
          <button 
            onClick={() => setActiveTab('agent')}
            className={`nav-tab ${activeTab === 'agent' ? 'active' : ''}`}
            aria-current={activeTab === 'agent' ? 'page' : undefined}
          >
            ⛓️ Agent Flow Builder
          </button>
          <button 
            onClick={() => setActiveTab('rag')}
            className={`nav-tab ${activeTab === 'rag' ? 'active' : ''}`}
            aria-current={activeTab === 'rag' ? 'page' : undefined}
          >
            📂 RAG Vector Sandbox
          </button>
          <button 
            onClick={() => setActiveTab('docs')}
            className={`nav-tab ${activeTab === 'docs' ? 'active' : ''}`}
            aria-current={activeTab === 'docs' ? 'page' : undefined}
          >
            📖 Skills Portfolio
          </button>
        </nav>
      </header>

      {/* Main Tab Panel Frame */}
      <main className="app-content">
        {renderTabContent()}
      </main>

      {/* Showcase Dashboard Footer */}
      <footer style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginTop: '24px', 
        paddingTop: '16px', 
        borderTop: '1px solid var(--border-color)',
        fontSize: '13px',
        color: 'var(--text-muted)'
      }}>
        <span>Aetheris AI Creative Studio • Designed by <strong>Himavanth97</strong></span>
        <span>Standard Compliant • Responsive • Zero Visual Dependencies</span>
      </footer>
    </div>
  );
}
