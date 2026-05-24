import React, { useState, useEffect } from 'react';
import { RagDocuments, EmbeddingPoints } from '../data/mockData';

export default function RagSandbox() {
  const [selectedDoc, setSelectedDoc] = useState(RagDocuments[0]);
  const [chunkSize, setChunkSize] = useState(120);
  const [chunkOverlap, setChunkOverlap] = useState(30);
  const [generatedChunks, setGeneratedChunks] = useState([]);
  
  // Embedding Plot States
  const [hoveredPoint, setHoveredPoint] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [retrievedPoints, setRetrievedPoints] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [retrievalStats, setRetrievalStats] = useState(null);

  // Recalculate chunks dynamically based on size & overlap sliders
  useEffect(() => {
    const text = selectedDoc.text;
    const chunks = [];
    let index = 0;
    
    while (index < text.length) {
      const slice = text.substring(index, index + chunkSize);
      chunks.push(slice);
      index += (chunkSize - chunkOverlap);
      if (chunkSize - chunkOverlap <= 0) break; // Avoid infinite loop
    }
    setGeneratedChunks(chunks);
  }, [selectedDoc, chunkSize, chunkOverlap]);

  // Run Semantic Vector Search
  const runVectorSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim() || isSearching) return;

    setIsSearching(true);
    setRetrievedPoints([]);
    setRetrievalStats(null);

    setTimeout(() => {
      const query = searchQuery.toLowerCase();
      let matchedCluster = '';
      
      // Determine search topic
      if (query.includes('vite') || query.includes('performance') || query.includes('lcp') || query.includes('module')) {
        matchedCluster = 'doc-1';
      } else if (query.includes('gemini') || query.includes('safety') || query.includes('instruction') || query.includes('rules')) {
        matchedCluster = 'doc-2';
      } else if (query.includes('css') || query.includes('container') || query.includes('layout') || query.includes('animation')) {
        matchedCluster = 'doc-3';
      } else {
        // Match random cluster if unknown
        matchedCluster = ['doc-1', 'doc-2', 'doc-3'][Math.floor(Math.random() * 3)];
      }

      // Filter points in that cluster
      const matches = EmbeddingPoints.filter(p => p.docId === matchedCluster).map(p => ({
        ...p,
        similarity: (0.85 + Math.random() * 0.14).toFixed(3) // calculate high similarity
      })).sort((a, b) => b.similarity - a.similarity);

      setRetrievedPoints(matches);
      setRetrievalStats({
        time: (12 + Math.random() * 18).toFixed(1),
        tokens: matches.reduce((acc, curr) => acc + Math.round(curr.text.length / 4.1), 0)
      });
      setIsSearching(false);
    }, 1200);
  };

  const getClusterColor = (docId) => {
    if (docId === 'doc-1') return 'var(--accent-cyan)';
    if (docId === 'doc-2') return 'var(--accent-glow)';
    return 'var(--accent-emerald)';
  };

  return (
    <div className="rag-sandbox-container">
      {/* Upper Control panel */}
      <div className="rag-header panel">
        <div className="header-info">
          <h2>📂 RAG Vector Search & Chunking Sandbox</h2>
          <p className="text-muted">Upload raw guidelines, configure text splitting parameters, and visualize the semantic embedding vector space.</p>
        </div>
        <div className="doc-switcher">
          <label htmlFor="doc-select">Select Resource Doc:</label>
          <select 
            id="doc-select"
            value={selectedDoc.id}
            onChange={(e) => {
              const doc = RagDocuments.find(d => d.id === e.target.value);
              if (doc) {
                setSelectedDoc(doc);
                setSearchQuery('');
                setRetrievedPoints([]);
                setRetrievalStats(null);
              }
            }}
            className="control-select"
          >
            {RagDocuments.map(doc => (
              <option key={doc.id} value={doc.id}>{doc.title}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="rag-workspace">
        {/* Left Document & Chunking Column */}
        <div className="workspace-column left panel chunking-panel">
          <h3>📖 Document Chunker Config</h3>
          
          <div className="raw-doc-preview">
            <h4>Raw Document Content ({selectedDoc.title}):</h4>
            <div className="doc-text-box">{selectedDoc.text}</div>
          </div>

          <div className="slider-group">
            <div className="slider-header">
              <label htmlFor="chunk-size-slider">Chunk Size (Chars)</label>
              <span className="slider-val">{chunkSize} characters</span>
            </div>
            <input 
              id="chunk-size-slider"
              type="range" 
              min="50" 
              max="250" 
              step="10" 
              value={chunkSize}
              onChange={(e) => setChunkSize(parseInt(e.target.value))}
              className="control-slider"
            />
          </div>

          <div className="slider-group">
            <div className="slider-header">
              <label htmlFor="chunk-overlap-slider">Chunk Overlap (Chars)</label>
              <span className="slider-val">{chunkOverlap} characters</span>
            </div>
            <input 
              id="chunk-overlap-slider"
              type="range" 
              min="10" 
              max="100" 
              step="5" 
              value={chunkOverlap}
              onChange={(e) => setChunkOverlap(parseInt(e.target.value))}
              className="control-slider"
            />
          </div>

          <div className="generated-chunks-list">
            <h4>Generated Chunks ({generatedChunks.length}):</h4>
            <div className="chunks-scroll-area">
              {generatedChunks.map((chunk, idx) => (
                <div key={idx} className="chunk-card">
                  <span className="chunk-index">Chunk #{idx + 1}</span>
                  <p>{chunk}</p>
                  <div className="chunk-footer small text-muted">
                    <span>Size: {chunk.length} chars</span>
                    <span>~{Math.round(chunk.length / 4.1)} tokens</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Center 2D Vector Space Scatter Plot Column */}
        <div className="workspace-column center panel vector-plot-panel">
          <div className="plot-header">
            <h3>🌌 2D Embedding Vector Coordinates</h3>
            <span className="text-muted small">Dots show mapped chunks in multidimensional space</span>
          </div>

          {/* Search Box */}
          <form onSubmit={runVectorSearch} className="vector-search-form">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter search query (e.g. 'Vite Rollup', 'CSS queries', 'Safety thresholds')..."
              className="control-input search-vector-input"
              disabled={isSearching}
            />
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isSearching || !searchQuery.trim()}
            >
              {isSearching ? 'Querying Index...' : '🔍 Semantic Query'}
            </button>
          </form>

          {/* The Vector Coordinate Scatter Plot */}
          <div className="scatter-plot-container">
            <svg viewBox="0 0 100 100" className="vector-scatter-svg">
              {/* Plot Gridlines */}
              <line x1="10" y1="90" x2="90" y2="90" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
              <line x1="10" y1="10" x2="10" y2="90" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
              <line x1="10" y1="50" x2="90" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="0.3" strokeDasharray="1" />
              <line x1="50" y1="10" x2="50" y2="90" stroke="rgba(255,255,255,0.03)" strokeWidth="0.3" strokeDasharray="1" />
              
              {/* Concentric Search Radar circle if searching */}
              {isSearching && (
                <circle cx="50" cy="50" r="40" fill="none" stroke="var(--accent-glow)" className="radar-circle-pulse" />
              )}

              {/* Dotted lines from hovered point to axes */}
              {hoveredPoint && (
                <g className="hovered-axes">
                  <line x1={hoveredPoint.x} y1={hoveredPoint.y} x2="10" y2={hoveredPoint.y} stroke="rgba(255,255,255,0.25)" strokeDasharray="2" strokeWidth="0.3" />
                  <line x1={hoveredPoint.x} y1={hoveredPoint.y} x2={hoveredPoint.x} y2="90" stroke="rgba(255,255,255,0.25)" strokeDasharray="2" strokeWidth="0.3" />
                </g>
              )}

              {/* Connecting lines from active matches to search coordinate */}
              {retrievedPoints.length > 0 && retrievedPoints.map((pt, idx) => (
                <line
                  key={idx}
                  x1="50" // search coordinate center
                  y1="50"
                  x2={pt.x}
                  y2={pt.y}
                  stroke={getClusterColor(pt.docId)}
                  strokeWidth="0.4"
                  strokeDasharray="1"
                  className="search-connection-line"
                />
              ))}

              {/* Render Embedding Points */}
              {EmbeddingPoints.map((pt) => {
                const isRetrieved = retrievedPoints.some(r => r.id === pt.id);
                const isHovered = hoveredPoint?.id === pt.id;
                const ptColor = getClusterColor(pt.docId);

                return (
                  <circle
                    key={pt.id}
                    cx={pt.x}
                    cy={pt.y}
                    r={isHovered ? 2.5 : isRetrieved ? 2.0 : 1.5}
                    fill={ptColor}
                    stroke={isHovered || isRetrieved ? '#ffffff' : 'rgba(0,0,0,0.5)'}
                    strokeWidth={isHovered ? '0.6' : isRetrieved ? '0.4' : '0.2'}
                    className={`vector-point ${isRetrieved ? 'retrieved-pulse' : ''}`}
                    style={{
                      filter: isHovered || isRetrieved ? `drop-shadow(0 0 4px ${ptColor})` : 'none',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={() => setHoveredPoint(pt)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                );
              })}

              {/* Static center query pin when search finishes */}
              {retrievedPoints.length > 0 && (
                <circle cx="50" cy="50" r="2" fill="#ffffff" stroke="var(--accent-glow)" strokeWidth="0.8" className="query-node-pin" />
              )}
            </svg>

            {/* Hover Tooltip Popover inside canvas */}
            {hoveredPoint && (
              <div 
                className="vector-tooltip"
                style={{
                  left: `${hoveredPoint.x}%`,
                  top: `${hoveredPoint.y - 12}%`
                }}
              >
                <strong>{hoveredPoint.label}</strong>
                <p className="small text-muted">{hoveredPoint.text}</p>
                <small className="coord-badge">X: {hoveredPoint.x} | Y: {hoveredPoint.y}</small>
              </div>
            )}

            {/* Color Legend */}
            <div className="plot-legend">
              <span className="legend-item"><span className="legend-dot cyan"></span> Vite performance</span>
              <span className="legend-item"><span className="legend-dot purple"></span> Gemini safety</span>
              <span className="legend-item"><span className="legend-dot emerald"></span> CSS guidelines</span>
            </div>
          </div>
        </div>

        {/* Right Retrieved context Column */}
        <div className="workspace-column right panel context-retrieval-panel">
          <h3>📦 Retrieved LLM Prompt Context</h3>
          
          {retrievedPoints.length === 0 ? (
            <div className="retrieval-empty">
              <p>Type a semantic question above (e.g. "Tell me about CSS container queries") to retrieve surrounding chunk matrices...</p>
            </div>
          ) : (
            <div className="retrieval-content-wrapper">
              <div className="stats-box small text-muted">
                <span>⚡ Latency: {retrievalStats?.time} ms</span>
                <span>📚 Total Tokens: {retrievalStats?.tokens}</span>
              </div>
              
              <div className="retrieved-chunks-list">
                {retrievedPoints.map((pt, idx) => (
                  <div key={idx} className="retrieved-chunk-card" style={{ borderLeft: `3px solid ${getClusterColor(pt.docId)}` }}>
                    <div className="retrieved-header">
                      <span className="sim-badge">Similarity: {pt.similarity}</span>
                      <span className="doc-origin-tag">{pt.docId === 'doc-1' ? 'Vite' : pt.docId === 'doc-2' ? 'Gemini' : 'CSS'}</span>
                    </div>
                    <p className="small">{pt.text}</p>
                  </div>
                ))}
              </div>

              <div className="context-bundle-code">
                <h4>Compiled Context sent to LLM prompt:</h4>
                <pre>
                  <code>
{`[SYSTEM CONTEXT INJECTED]
${retrievedPoints.map((p, idx) => `[Reference ${idx + 1}]: "${p.text}"`).join('\n')}
[USER QUERY]: "${searchQuery}"`}
                  </code>
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
