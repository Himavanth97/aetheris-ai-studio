import React, { useState, useEffect } from 'react';
import { SamplePrompts, LlmModels, ModelResponses } from '../data/mockData';

export default function PromptLab() {
  const [selectedSample, setSelectedSample] = useState(SamplePrompts[0]);
  const [variables, setVariables] = useState(SamplePrompts[0].variables);
  const [promptText, setPromptText] = useState(SamplePrompts[0].text);
  
  // Model Parameters
  const [temperature, setTemperature] = useState(0.7);
  const [topP, setTopP] = useState(0.95);
  const [maxTokens, setMaxTokens] = useState(2048);
  const [systemInstruction, setSystemInstruction] = useState('You are an expert generative AI assistant built by Google DeepMind. Answer with accuracy and precision.');
  
  // Arena State
  const [activeModels, setActiveModels] = useState(['gemini-pro', 'gemini-flash']);
  const [arenaResults, setArenaResults] = useState(null);
  const [isCompiling, setIsCompiling] = useState(false);
  const [compiledPrompt, setCompiledPrompt] = useState('');

  // Update variables and text when sample prompt changes
  const handleSampleChange = (sampleTitle) => {
    const sample = SamplePrompts.find(s => s.title === sampleTitle);
    if (sample) {
      setSelectedSample(sample);
      setVariables(sample.variables);
      setPromptText(sample.text);
      setArenaResults(null);
    }
  };

  // Compile variables in real-time
  useEffect(() => {
    let compiled = promptText;
    Object.entries(variables).forEach(([key, value]) => {
      // escape regex special characters just in case
      const escapedKey = key.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      const regex = new RegExp(`{{\\s*${escapedKey}\\s*}}`, 'g');
      compiled = compiled.replace(regex, value);
    });
    setCompiledPrompt(compiled);
  }, [promptText, variables]);

  const handleVariableChange = (key, value) => {
    setVariables(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleModelToggle = (modelId) => {
    if (activeModels.includes(modelId)) {
      if (activeModels.length > 1) {
        setActiveModels(prev => prev.filter(id => id !== modelId));
      }
    } else {
      setActiveModels(prev => [...prev, modelId]);
    }
  };

  const runArenaBenchmark = () => {
    setIsCompiling(true);
    setArenaResults(null);
    
    // Simulate API streaming response latency
    setTimeout(() => {
      const results = {};
      activeModels.forEach(modelId => {
        const sampleResponse = ModelResponses[selectedSample.title]?.[modelId] || {
          text: `Simulated generic response using variables: ${JSON.stringify(variables)}`,
          metrics: { latency: 600, tokens: 100, quality: 7.5 }
        };
        results[modelId] = {
          ...sampleResponse,
          // Add minor noise to latency based on temperature parameter for extra realism
          metrics: {
            ...sampleResponse.metrics,
            latency: Math.round(sampleResponse.metrics.latency * (0.85 + Math.random() * 0.3 * (temperature + 0.5)))
          }
        };
      });
      setArenaResults(results);
      setIsCompiling(false);
    }, 1200);
  };

  return (
    <div className="prompt-lab-container">
      {/* Upper Control Bar */}
      <div className="lab-header panel">
        <div className="header-info">
          <h2>🧪 Interactive Prompt Engineering Laboratory</h2>
          <p className="text-muted">Test prompt templates, adjust parameters, and compare model responses side-by-side.</p>
        </div>
        <div className="sample-selector">
          <label htmlFor="sample-select">Load Prompt Template:</label>
          <select 
            id="sample-select"
            value={selectedSample.title}
            onChange={(e) => handleSampleChange(e.target.value)}
            className="control-select"
          >
            {SamplePrompts.map(sample => (
              <option key={sample.title} value={sample.title}>{sample.title}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="lab-workspace">
        {/* Left Control Column */}
        <div className="workspace-column left panel">
          <h3>🎛️ Parameters & Instructions</h3>
          
          <div className="form-group">
            <label htmlFor="sys-instructions">System Instructions</label>
            <textarea
              id="sys-instructions"
              value={systemInstruction}
              onChange={(e) => setSystemInstruction(e.target.value)}
              className="control-textarea"
              rows="3"
            />
          </div>

          <div className="slider-group">
            <div className="slider-header">
              <label htmlFor="param-temp">Temperature (Creativity)</label>
              <span className="slider-val">{temperature}</span>
            </div>
            <input 
              id="param-temp"
              type="range" 
              min="0" 
              max="2" 
              step="0.1" 
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value))}
              className="control-slider"
            />
            <div className="slider-labels">
              <span>Deterministic</span>
              <span>Balanced</span>
              <span>Highly Creative</span>
            </div>
          </div>

          <div className="slider-group">
            <div className="slider-header">
              <label htmlFor="param-topp">Top P (Nucleus Sampling)</label>
              <span className="slider-val">{topP}</span>
            </div>
            <input 
              id="param-topp"
              type="range" 
              min="0.1" 
              max="1.0" 
              step="0.05" 
              value={topP}
              onChange={(e) => setTopP(parseFloat(e.target.value))}
              className="control-slider"
            />
          </div>

          <div className="slider-group">
            <div className="slider-header">
              <label htmlFor="param-tokens">Max Output Tokens</label>
              <span className="slider-val">{maxTokens}</span>
            </div>
            <input 
              id="param-tokens"
              type="range" 
              min="256" 
              max="8192" 
              step="256" 
              value={maxTokens}
              onChange={(e) => setMaxTokens(parseInt(e.target.value))}
              className="control-slider"
            />
          </div>

          <div className="model-checklist">
            <h4>Select Models for Arena Compare:</h4>
            {LlmModels.map(model => (
              <label key={model.id} className="checkbox-label" style={{ '--accent': model.color }}>
                <input
                  type="checkbox"
                  checked={activeModels.includes(model.id)}
                  onChange={() => handleModelToggle(model.id)}
                />
                <span className="checkbox-custom"></span>
                <span className="model-info-wrap">
                  <strong>{model.name}</strong>
                  <small>{model.type}</small>
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Center Prompt Template Column */}
        <div className="workspace-column center panel">
          <h3>📝 Prompt Blueprint & Variables</h3>
          
          <div className="form-group">
            <label htmlFor="prompt-blueprint">Prompt Template (Use `{"{{variable}}"}` tags)</label>
            <textarea
              id="prompt-blueprint"
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              className="control-textarea prompt-textarea"
              rows="6"
            />
          </div>

          <div className="variables-list">
            <h4>Template Variables</h4>
            {Object.keys(variables).length === 0 ? (
              <p className="text-muted small">No variables detected in current template.</p>
            ) : (
              <div className="variables-grid">
                {Object.entries(variables).map(([key, val]) => (
                  <div key={key} className="variable-row">
                    <label htmlFor={`var-${key}`} className="variable-name">
                      <code>{`{{${key}}}`}</code>
                    </label>
                    {key === 'code_block' ? (
                      <textarea
                        id={`var-${key}`}
                        value={val}
                        onChange={(e) => handleVariableChange(key, e.target.value)}
                        className="control-textarea code-variable"
                        rows="4"
                      />
                    ) : (
                      <input
                        id={`var-${key}`}
                        type="text"
                        value={val}
                        onChange={(e) => handleVariableChange(key, e.target.value)}
                        className="control-input"
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="compiled-preview">
            <h4>Compiled Active Prompt (Replaced Variables):</h4>
            <div className="compiled-content">
              {compiledPrompt}
            </div>
          </div>

          <button 
            onClick={runArenaBenchmark} 
            disabled={isCompiling || activeModels.length === 0}
            className="btn btn-primary btn-glow"
          >
            {isCompiling ? (
              <>
                <span className="spinner"></span> benchmarking arena...
              </>
            ) : (
              <>⚡ Execute Model Arena Compare</>
            )}
          </button>
        </div>
      </div>

      {/* Benchmark Metrics Comparison Dashboard */}
      {arenaResults && (
        <div className="arena-benchmarks panel anim-fade-in">
          <h3>📊 Model Arena Metrics Benchmark</h3>
          <div className="metrics-grid">
            {activeModels.map(modelId => {
              const model = LlmModels.find(m => m.id === modelId);
              const result = arenaResults[modelId];
              if (!model || !result) return null;
              
              return (
                <div key={modelId} className="metric-card" style={{ borderTop: `3px solid ${model.color}` }}>
                  <h4>{model.name}</h4>
                  <div className="metric-stat">
                    <span className="stat-label">Latency:</span>
                    <span className="stat-value">{result.metrics.latency} ms</span>
                    <div className="stat-bar-container">
                      <div className="stat-bar latency" style={{ width: `${Math.min(100, (result.metrics.latency / 2000) * 100)}%` }}></div>
                    </div>
                  </div>
                  <div className="metric-stat">
                    <span className="stat-label">Tokens:</span>
                    <span className="stat-value">{result.metrics.tokens} tokens</span>
                    <div className="stat-bar-container">
                      <div className="stat-bar tokens" style={{ width: `${Math.min(100, (result.metrics.tokens / 400) * 100)}%` }}></div>
                    </div>
                  </div>
                  <div className="metric-stat">
                    <span className="stat-label">Response Quality:</span>
                    <span className="stat-value">{result.metrics.quality}/10</span>
                    <div className="stat-bar-container">
                      <div className="stat-bar quality" style={{ width: `${result.metrics.quality * 10}%` }}></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Arena Outputs Display */}
      {arenaResults && (
        <div className="arena-outputs anim-fade-in">
          <div className="outputs-grid">
            {activeModels.map(modelId => {
              const model = LlmModels.find(m => m.id === modelId);
              const result = arenaResults[modelId];
              if (!model || !result) return null;

              return (
                <div key={modelId} className="output-panel panel" style={{ '--border-glow': model.color }}>
                  <div className="output-panel-header">
                    <span className="model-pill" style={{ backgroundColor: model.color, color: '#0b0f19' }}>
                      {model.name}
                    </span>
                    <span className="cost-pill">{model.cost}</span>
                  </div>
                  <div className="output-body">
                    {/* Render with preserve line breaks */}
                    <div className="response-text">
                      {result.text.split('\n').map((line, idx) => {
                        // Very basic markdown bold parsing for highlights
                        if (line.startsWith('### ')) {
                          return <h4 key={idx}>{line.replace('### ', '')}</h4>;
                        }
                        if (line.startsWith('#### ')) {
                          return <h5 key={idx}>{line.replace('#### ', '')}</h5>;
                        }
                        if (line.startsWith('# ')) {
                          return <h3 key={idx}>{line.replace('# ', '')}</h3>;
                        }
                        if (line.startsWith('## ')) {
                          return <h4 key={idx}>{line.replace('## ', '')}</h4>;
                        }
                        if (line.startsWith('* ') || line.startsWith('- ')) {
                          return <li key={idx} className="list-item">{line.substring(2)}</li>;
                        }
                        if (line.startsWith('> [!')) {
                          return (
                            <blockquote key={idx} className="warning-callout">
                              {line.includes('WARNING') ? '⚠️ Warning: ' : 'ℹ️ Info: '}
                              {result.text.split('\n')[idx + 1] || ''}
                            </blockquote>
                          );
                        }
                        // Skip the line following a quote box
                        if (idx > 0 && result.text.split('\n')[idx - 1].startsWith('> [!')) {
                          return null;
                        }
                        return <p key={idx}>{line}</p>;
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
