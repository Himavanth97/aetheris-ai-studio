import React, { useState, useRef, useEffect } from 'react';
import { MultimodalSamples } from '../data/mockData';

export default function MultimodalPlayground() {
  const [selectedSample, setSelectedSample] = useState(MultimodalSamples[0]);
  const [customImage, setCustomImage] = useState(null);
  
  // Region Selection Coordinates
  const [startPos, setStartPos] = useState(null);
  const [activeBox, setActiveBox] = useState(null); // { x, y, w, h } in percentages
  const [isDrawing, setIsDrawing] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  
  // Chat / Analysis Panel
  const [chatQuery, setChatQuery] = useState('');
  const [chatLog, setChatLog] = useState([
    { role: 'assistant', text: 'Select a preloaded asset or upload a design file, then draw a bounding box (Region of Interest) on the canvas to begin focused reasoning.' }
  ]);
  const [isGenerating, setIsGenerating] = useState(false);

  const containerRef = useRef(null);

  // Reset when sample changes
  const handleSampleChange = (sampleId) => {
    const sample = MultimodalSamples.find(s => s.id === sampleId);
    if (sample) {
      setSelectedSample(sample);
      setCustomImage(null);
      setActiveBox(null);
      setSelectedHotspot(null);
      setChatLog([
        { role: 'assistant', text: `Loaded asset: ${sample.name}. You can click on the preloaded hotspots below or click & drag anywhere on the canvas to select a custom region for multimodal inspection.` }
      ]);
    }
  };

  // Select predefined hotspot
  const selectHotspot = (hotspot) => {
    setSelectedHotspot(hotspot);
    setActiveBox(hotspot.box);
    setChatLog(prev => [
      ...prev,
      { role: 'user', text: `Analyze region [${hotspot.name}]: x:${hotspot.box.x}%, y:${hotspot.box.y}%, w:${hotspot.box.w}%, h:${hotspot.box.h}%` },
      { role: 'assistant', text: hotspot.analysis }
    ]);
  };

  // Drawing Bounding Box Event Handlers
  const handleMouseDown = (e) => {
    if (!containerRef.current || isGenerating) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setStartPos({ x, y });
    setActiveBox({ x, y, w: 0, h: 0 });
    setIsDrawing(true);
    setSelectedHotspot(null);
  };

  const handleMouseMove = (e) => {
    if (!isDrawing || !startPos || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const currentX = ((e.clientX - rect.left) / rect.width) * 100;
    const currentY = ((e.clientY - rect.top) / rect.height) * 100;

    const x = Math.min(startPos.x, currentX);
    const y = Math.min(startPos.y, currentY);
    const w = Math.abs(startPos.x - currentX);
    const h = Math.abs(startPos.y - currentY);

    // Limit within bounds
    setActiveBox({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
      w: Math.min(100 - x, w),
      h: Math.min(100 - y, h)
    });
  };

  const handleMouseUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    
    // If drawn box is extremely small, discard it (treated as a click reset)
    if (activeBox && (activeBox.w < 2 || activeBox.h < 2)) {
      setActiveBox(null);
    } else {
      setChatLog(prev => [
        ...prev,
        { role: 'system', text: `Selected custom region: [x:${activeBox.x.toFixed(1)}%, y:${activeBox.y.toFixed(1)}%, w:${activeBox.w.toFixed(1)}%, h:${activeBox.h.toFixed(1)}%]. Ask a question targeting this area in the chat box below.` }
      ]);
    }
  };

  // Image Upload handler
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setCustomImage(event.target.result);
        setActiveBox(null);
        setSelectedHotspot(null);
        setChatLog([
          { role: 'assistant', text: 'Custom image uploaded successfully. Drag and select any rectangular boundary to trigger regional inspection analysis.' }
        ]);
      };
      reader.readAsDataURL(file);
    }
  };

  const submitChatQuery = (e) => {
    e.preventDefault();
    if (!chatQuery.trim() || isGenerating) return;

    const userText = chatQuery;
    setChatLog(prev => [...prev, { role: 'user', text: userText }]);
    setChatQuery('');
    setIsGenerating(true);

    // Simulate multimodal visual analysis
    setTimeout(() => {
      let responseText = '';
      if (!activeBox) {
        responseText = 'I noticed you did not select a target region first. Analyzing the general canvas instead: This layout is optimized for dark systems. Make sure components employ fluid grid structures and avoid rigid absolute coordinate positioning.';
      } else {
        responseText = `[Multimodal Vision Reasoning] Coordinates analyzed: [x: ${activeBox.x.toFixed(1)}%, y: ${activeBox.y.toFixed(1)}%, width: ${activeBox.w.toFixed(1)}%, height: ${activeBox.h.toFixed(1)}%]. 
Based on visual contrast and feature maps in this bounded region: 
1. **Semantic Alignment**: The highlighted pixels contain elements of a high-density graphical element. Ensure proper text tags accompany the visual assets.
2. **A11y Compliance**: Contrast ratios in the background are estimated around 5.2:1 (compliant with standard Web accessibility).
3. **Responsive Flow**: Recommend scaling layout block using CSS Container Queries to prevent clipping inside this ${activeBox.w > 40 ? 'wide' : 'narrow'} block.`;
      }

      // Stream the response out
      setChatLog(prev => [...prev, { role: 'assistant', text: responseText }]);
      setIsGenerating(false);
    }, 1500);
  };

  const activeImageUrl = customImage || selectedSample.url;

  return (
    <div className="multimodal-container">
      {/* Header controls */}
      <div className="multimodal-header panel">
        <div className="header-info">
          <h2>👁️ Multimodal Bounding Box Canvas & Playground</h2>
          <p className="text-muted">Isolate specific areas of design wireframes or images. Inspect visual layouts and generate targeted UX/A11y advice.</p>
        </div>
        
        <div className="canvas-controllers">
          <div className="select-wrapper">
            <select
              value={customImage ? 'custom' : selectedSample.id}
              onChange={(e) => handleSampleChange(e.target.value)}
              className="control-select"
            >
              {MultimodalSamples.map(sample => (
                <option key={sample.id} value={sample.id}>{sample.name}</option>
              ))}
              {customImage && <option value="custom">Uploaded Custom Image</option>}
            </select>
          </div>
          
          <div className="file-uploader">
            <label htmlFor="image-file-input" className="btn btn-secondary small">
              📤 Upload Custom Design File
            </label>
            <input 
              id="image-file-input"
              type="file" 
              accept="image/*" 
              onChange={handleFileUpload} 
              style={{ display: 'none' }}
            />
          </div>
        </div>
      </div>

      <div className="multimodal-workspace">
        {/* Left Bounding Box Canvas */}
        <div className="workspace-column left panel visual-canvas-panel">
          <div className="canvas-header">
            <h3>🎨 Visual Interactive Canvas</h3>
            <span className="canvas-instructions text-muted small">Click and drag cursor on image to draw a region of interest</span>
          </div>

          <div 
            className="canvas-viewport" 
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            style={{ backgroundImage: `url(${activeImageUrl})` }}
          >
            {/* Dark tint backdrop overlay when drawing or selection is active */}
            {activeBox && <div className="canvas-dark-overlay"></div>}

            {/* Glowing Drawn Box cutout */}
            {activeBox && (
              <div 
                className="glowing-selection-box"
                style={{
                  left: `${activeBox.x}%`,
                  top: `${activeBox.y}%`,
                  width: `${activeBox.w}%`,
                  height: `${activeBox.h}%`
                }}
              >
                {/* Bounding box borders */}
                <div className="box-border top"></div>
                <div className="box-border right"></div>
                <div className="box-border bottom"></div>
                <div className="box-border left"></div>
                
                {/* Dimensions label */}
                <span className="box-coordinates">
                  ROI: [{activeBox.x.toFixed(0)}%, {activeBox.y.toFixed(0)}%, {activeBox.w.toFixed(0)}%×{activeBox.h.toFixed(0)}%]
                </span>
              </div>
            )}

            {/* Render Preloaded hotspots if no custom image is loaded */}
            {!customImage && selectedSample.hotspots.map(hotspot => (
              <button
                key={hotspot.id}
                className={`hotspot-indicator ${selectedHotspot?.id === hotspot.id ? 'active' : ''}`}
                style={{
                  left: `${hotspot.box.x}%`,
                  top: `${hotspot.box.y}%`,
                  width: `${hotspot.box.w}%`,
                  height: `${hotspot.box.h}%`
                }}
                onClick={(e) => {
                  e.stopPropagation(); // Avoid triggering drawing click
                  selectHotspot(hotspot);
                }}
                title={`Select Hotspot: ${hotspot.name}`}
              >
                <span className="hotspot-pulse"></span>
                <span className="hotspot-label">{hotspot.name}</span>
              </button>
            ))}
          </div>

          {/* Preset Hotspot buttons */}
          {!customImage && (
            <div className="hotspots-quickbar">
              <h4>🎯 Focus Hotspots:</h4>
              <div className="hotspots-btns">
                {selectedSample.hotspots.map(hotspot => (
                  <button
                    key={hotspot.id}
                    onClick={() => selectHotspot(hotspot)}
                    className={`btn small ${selectedHotspot?.id === hotspot.id ? 'btn-primary' : 'btn-secondary'}`}
                  >
                    {hotspot.name}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Multimodal QA Chatbox */}
        <div className="workspace-column right panel multimodal-chatbox-panel">
          <h3>💬 Regional Visual Insights</h3>
          
          <div className="chatbox-messages">
            {chatLog.map((chat, idx) => (
              <div key={idx} className={`chat-message ${chat.role}`}>
                <div className="message-avatar">
                  {chat.role === 'assistant' ? '🤖' : chat.role === 'system' ? '⚙️' : '👤'}
                </div>
                <div className="message-content">
                  <p>{chat.text}</p>
                </div>
              </div>
            ))}
            {isGenerating && (
              <div className="chat-message assistant">
                <div className="message-avatar">🤖</div>
                <div className="message-content streaming">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
              </div>
            )}
          </div>

          <form onSubmit={submitChatQuery} className="chatbox-input-form">
            <input
              type="text"
              value={chatQuery}
              onChange={(e) => setChatQuery(e.target.value)}
              placeholder={activeBox ? "Ask something about the selected region..." : "Draw a bounding box to ask targeted questions..."}
              className="control-input chat-text-input"
              disabled={isGenerating}
            />
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={isGenerating || !chatQuery.trim()}
            >
              Analyze
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
