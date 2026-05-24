import React from 'react';

export default function DocsDashboard() {
  return (
    <div className="docs-dashboard-container anim-fade-in">
      {/* Overview Panel */}
      <div className="overview-row panel">
        <h2>📂 Generative AI Skills Portfolio & Architecture</h2>
        <p className="text-muted">A comprehensive breakdown of the technical skills and modern software engineering patterns demonstrated in the Aetheris AI Creative Studio application.</p>
      </div>

      <div className="docs-grid">
        {/* Card 1: Prompt Engineering */}
        <div className="docs-card panel">
          <div className="card-badge purple">🧪 01</div>
          <h3>Prompt Engineering & LLM Evaluation</h3>
          <p className="text-muted">Demonstrates deep proficiency in structural prompt architectures, variable parsing, and multi-model benchmark evaluation.</p>
          <ul className="docs-list">
            <li><strong>Dynamic Variables</strong>: Real-time template binding replacement `{"{{key}}"}` using lexical regex engines.</li>
            <li><strong>Parameter Benchmarks</strong>: Temperature, Top-P, and token restrictions affecting response outcomes.</li>
            <li><strong>Multi-Model Comparison</strong>: Side-by-side execution evaluating Speed, Token count, and Quality metrics.</li>
          </ul>
        </div>

        {/* Card 2: Multimodal Systems */}
        <div className="docs-card panel">
          <div className="card-badge cyan">👁️ 02</div>
          <h3>Multimodal Systems & Region of Interest</h3>
          <p className="text-muted">Illustrates implementation of custom bounding box coordinate mapping and contextual multimodal image querying.</p>
          <ul className="docs-list">
            <li><strong>Coordinate Mapping</strong>: Drag-to-select pixel boxes mapped into relative grid percentages.</li>
            <li><strong>A11y & Performance Audits</strong>: Real-time generation of contrast parameters and LCP image priorities.</li>
            <li><strong>Interactive Hotspots</strong>: Coordinate nodes providing instant contextual UX analysis.</li>
          </ul>
        </div>

        {/* Card 3: Agentic Execution */}
        <div className="docs-card panel">
          <div className="card-badge emerald">⛓️ 03</div>
          <h3>Agentic Workflows & SVG Pipeline Compiling</h3>
          <p className="text-muted">Builds visual interactive graphs chaining system checks, safety validators, and output engines.</p>
          <ul className="docs-list">
            <li><strong>Interactive SVGs</strong>: Bezier-curved connecting cables with animated dash-array flowing states.</li>
            <li><strong>State Coordination</strong>: Pipeline node status transitions from idle to active, active to completed.</li>
            <li><strong>Real-time Streaming Logs</strong>: Event-driven console outputs timing and execution latency metrics.</li>
          </ul>
        </div>

        {/* Card 4: Semantic Search & RAG */}
        <div className="docs-card panel">
          <div className="card-badge magenta">📂 04</div>
          <h3>Semantic Indexing & RAG Vector Spaces</h3>
          <p className="text-muted">Exhibits document chunking configurations and visual nearest-neighbor vector scatter plots.</p>
          <ul className="docs-list">
            <li><strong>Document Chunker</strong>: Dynamic splitters managing character bounds and overlaps.</li>
            <li><strong>2D Vector Scatter Plot</strong>: Multi-cluster embedding points with coordinate axis trackers.</li>
            <li><strong>Radar Search Pulse</strong>: Search queries highlighting matches, drawing distance lines, and compiling context.</li>
          </ul>
        </div>
      </div>

      {/* Architecture and Engineering section */}
      <div className="tech-stack-section panel">
        <h3>🛠️ Application Architecture & Modern CSS Design</h3>
        <div className="stack-grid">
          <div className="stack-card">
            <h4>⚡ React & Vite</h4>
            <p className="small text-muted">Leverages lightning-fast Hot Module Replacement (HMR) and native ES modules during development for immediate iteration cycles, compiled through highly optimized asset bundling.</p>
          </div>
          <div className="stack-card">
            <h4>🎨 Elite Vanilla CSS</h4>
            <p className="small text-muted">Excludes heavy Tailwind wrappers to show absolute engineering mastery of custom responsive grids, CSS container queries, glowing borders, custom scrollbars, and oklab gradients.</p>
          </div>
          <div className="stack-card">
            <h4>📦 Zero Bloat / Zero Dependencies</h4>
            <p className="small text-muted">Visual components (scatter plots, node canvases, charts, bounding box draw mechanics) are coded entirely from scratch using native SVGs and HTML layers, achieving incredible render times and high-density performance.</p>
          </div>
        </div>
      </div>

      {/* Developer Profile Callout */}
      <div className="profile-callout panel border-accent-glow">
        <div className="profile-info">
          <h3>⚡ Himavanth97 | AI Developer Portfolio</h3>
          <p className="text-muted">This repository is standard-compliant, fully documented, and hosted on GitHub as a high-density skills showcase. Designed to bridge the gap between creative prompt solutions and production-grade engineering.</p>
        </div>
        <div className="profile-actions">
          <a href="https://github.com/Himavanth97" target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-glow">
            🌐 Visit GitHub: Himavanth97
          </a>
        </div>
      </div>
    </div>
  );
}
