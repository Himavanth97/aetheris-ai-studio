import React, { useState, useEffect } from 'react';
import { AgentFlowNodes, AgentFlowEdges, AgentSimulations } from '../data/mockData';

export default function AgentWorkflow() {
  const [nodes, setNodes] = useState(AgentFlowNodes);
  const [activeSimulation, setActiveSimulation] = useState(AgentSimulations[0]);
  const [simulationLogs, setSimulationLogs] = useState([]);
  const [simStep, setSimStep] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [activeEdge, setActiveEdge] = useState(null); // The edge currently glowing

  // Select simulation type
  const handleSimulationSelect = (name) => {
    const sim = AgentSimulations.find(s => s.name === name);
    if (sim) {
      setActiveSimulation(sim);
      resetSimulation();
    }
  };

  const resetSimulation = () => {
    setNodes(AgentFlowNodes.map(n => ({ ...n, status: 'idle' })));
    setSimulationLogs([]);
    setSimStep(-1);
    setIsRunning(false);
    setActiveEdge(null);
  };

  // Run the step-by-step pipeline simulation
  useEffect(() => {
    if (!isRunning || simStep >= activeSimulation.logs.length) {
      if (simStep >= activeSimulation.logs.length) {
        setIsRunning(false);
        setActiveEdge(null);
      }
      return;
    }

    const currentLog = activeSimulation.logs[simStep];
    
    // Set current node to processing
    setNodes(prev => prev.map(node => {
      if (node.id === currentLog.node) {
        return { ...node, status: 'processing' };
      }
      return node;
    }));

    // Calculate edge glowing transition
    if (simStep > 0) {
      const prevLog = activeSimulation.logs[simStep - 1];
      setActiveEdge({ from: prevLog.node, to: currentLog.node });
    }

    const timer = setTimeout(() => {
      // Complete current node
      setNodes(prev => prev.map(node => {
        if (node.id === currentLog.node) {
          return { ...node, status: 'completed' };
        }
        return node;
      }));

      // Append log entry
      const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setSimulationLogs(prev => [...prev, { ...currentLog, timestamp }]);

      // Move to next step
      setSimStep(prev => prev + 1);
    }, currentLog.delay);

    return () => clearTimeout(timer);
  }, [isRunning, simStep, activeSimulation]);

  const startSimulation = () => {
    resetSimulation();
    setIsRunning(true);
    setSimStep(0);
  };

  return (
    <div className="agent-workflow-container">
      {/* Upper Panel */}
      <div className="workflow-header panel">
        <div className="header-info">
          <h2>⛓️ Visual AI Agent Workflow Builder & Simulator</h2>
          <p className="text-muted">Chain prompting components, safety checkers, and translation layers. Observe dynamic multi-agent pipeline routing in real-time.</p>
        </div>
        <div className="sim-controllers">
          <div className="select-wrapper">
            <select
              value={activeSimulation.name}
              onChange={(e) => handleSimulationSelect(e.target.value)}
              className="control-select"
              disabled={isRunning}
            >
              {AgentSimulations.map(sim => (
                <option key={sim.name} value={sim.name}>{sim.name}</option>
              ))}
            </select>
          </div>
          <button 
            onClick={startSimulation} 
            disabled={isRunning} 
            className="btn btn-primary btn-glow"
          >
            {isRunning ? '▶ Running Simulator...' : '▶ Run Pipeline Flow'}
          </button>
          <button 
            onClick={resetSimulation} 
            disabled={!isRunning && simulationLogs.length === 0} 
            className="btn btn-secondary"
          >
            🔄 Reset
          </button>
        </div>
      </div>

      <div className="workflow-workspace">
        {/* Visual Node Editor Canvas (Left) */}
        <div className="workspace-column left panel canvas-view-panel">
          <div className="canvas-title">
            <h3>🎨 Visual Node Pipeline</h3>
            <span className="text-muted small">Cables flow data packages when pipeline runs.</span>
          </div>

          <div className="flow-canvas-container">
            {/* SVG Connector Cables Layer */}
            <svg className="flow-canvas-svg">
              <defs>
                {/* Glow Filter */}
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                
                {/* Cable Gradient */}
                <linearGradient id="cable-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--accent-glow)" />
                  <stop offset="100%" stopColor="var(--accent-cyan)" />
                </linearGradient>

                {/* Cable Glow Active Gradient */}
                <linearGradient id="cable-active-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--accent-magenta)" />
                  <stop offset="100%" stopColor="var(--accent-glow)" />
                </linearGradient>
              </defs>

              {/* Render connector paths */}
              {AgentFlowEdges.map((edge, index) => {
                const fromNode = nodes.find(n => n.id === edge.from);
                const toNode = nodes.find(n => n.id === edge.to);
                if (!fromNode || !toNode) return null;

                // Cable path formula (bezier curved line)
                const startX = fromNode.x + 80; // offset node width center
                const startY = fromNode.y + 25; // offset node height center
                const endX = toNode.x - 80;
                const endY = toNode.y + 25;
                const controlX = startX + (endX - startX) / 2;

                const pathData = `M ${startX} ${startY} C ${controlX} ${startY}, ${controlX} ${endY}, ${endX} ${endY}`;
                
                // Determine if this specific edge is glowing
                const isEdgeActive = activeEdge && activeEdge.from === edge.from && activeEdge.to === edge.to;

                return (
                  <g key={index}>
                    {/* Base background cable */}
                    <path
                      d={pathData}
                      className="svg-cable-base"
                      stroke="rgba(255, 255, 255, 0.08)"
                      strokeWidth="3"
                      fill="none"
                    />
                    
                    {/* Glow animation cable overlay when active */}
                    <path
                      d={pathData}
                      className={`svg-cable-pulse ${isEdgeActive ? 'pulse-active' : ''}`}
                      stroke={isEdgeActive ? 'url(#cable-active-grad)' : 'rgba(255, 255, 255, 0.15)'}
                      strokeWidth={isEdgeActive ? '4' : '2'}
                      fill="none"
                      filter={isEdgeActive ? 'url(#glow)' : ''}
                    />
                  </g>
                );
              })}
            </svg>

            {/* Nodes DOM Layer */}
            {nodes.map(node => (
              <div
                key={node.id}
                className={`flow-node node-${node.type} status-${node.status}`}
                style={{
                  left: `${node.x}px`,
                  top: `${node.y}px`
                }}
              >
                <div className="node-glow-ring"></div>
                <div className="node-body">
                  <div className="node-indicator">
                    {node.status === 'processing' && <span className="node-spinner"></span>}
                    {node.status === 'completed' && <span className="node-check">✓</span>}
                    {node.status === 'idle' && <span className="node-bullet">●</span>}
                  </div>
                  <div className="node-info">
                    <span className="node-label">{node.label}</span>
                    <span className="node-type-badge">{node.type.toUpperCase()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Real-time Logs Console (Right) */}
        <div className="workspace-column right panel logs-view-panel">
          <div className="logs-header">
            <h3>📂 Agent Execution Logs</h3>
            <span className="timing-stats small">
              {isRunning ? '⏳ Running...' : simStep >= activeSimulation.logs.length ? '✅ Done' : '⏹ Idle'}
            </span>
          </div>

          <div className="logs-console">
            {simulationLogs.length === 0 ? (
              <div className="console-empty">
                <p>System ready. Run pipeline flow to observe system log registers...</p>
              </div>
            ) : (
              <div className="logs-list">
                {simulationLogs.map((log, index) => (
                  <div key={index} className="log-row anim-slide-in">
                    <span className="log-time">{log.timestamp}</span>
                    <span className={`log-node-badge badge-${nodes.find(n => n.id === log.node)?.type || 'trigger'}`}>
                      {log.node.toUpperCase()}
                    </span>
                    <p className="log-text">{log.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pipeline-summary-panel">
            <h4>⛓️ Active Config Model</h4>
            <div className="summary-row">
              <span className="summary-label">Workflow:</span>
              <span className="summary-value text-glow">{activeSimulation.name}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Target Engine:</span>
              <span className="summary-value">Gemini 1.5 Pro</span>
            </div>
            <div className="summary-row">
              <span className="summary-label">Steps:</span>
              <span className="summary-value">{nodes.length} isolated nodes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
