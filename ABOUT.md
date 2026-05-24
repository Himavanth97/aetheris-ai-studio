# Aetheris AI Creative Studio: Architectural Blueprint & Decisions

This document outlines the core engineering philosophy, architectural design, and optimization choices behind the **Aetheris AI Studio** project.

---

## 🎨 1. Front-End Architecture & Styling Philosophy

### Custom Vanilla CSS Design System
To demonstrate a complete mastery of base-level styling standards (avoiding framework lock-in or dependency-heavy Tailwind utilities), Aetheris is constructed with pure, custom-written **Vanilla CSS**:
* **Design Token Tiering**: Theme tokens are organized starting from core literal colors (`Tier 1`) up to semantic components (`Tier 4`). Dark/Light system modes adapt natively using the standard `light-dark()` value selectors.
* **Component-Driven Responsiveness**: Instead of raw `@media` queries checking viewport boundaries, elements utilize `@container` queries. This allows columns and widgets to dynamically reflow their structures based on their immediate parent panels rather than the entire window.
* **Optimal Compositing**: Transitions are restricted entirely to `transform` and `opacity` properties. This keeps animations on the GPU compositor thread, eliminating layout thrashing or unnecessary paint ticks during heavy flows.

---

## 👁️ 2. Canvas Bounding Box Translations

The Multimodal playground implements a responsive drawing canvas from scratch:
* **Relative Percentage Coordinates**: Drawn coordinates are translated in real-time from absolute pixel positions into relative container percentages ($X_{\%}, Y_{\%}, W_{\%}, H_{\%}$). This ensures that bounding boxes remain perfectly aligned and scaled even if the window is resized or adapted to a mobile screen.
* **Cutout Clipping Mask**: Translucent glassmorphism overlays are cropped using an outer mask, creating a dark, focused viewport overlay on surrounding coordinates while leaving the active region perfectly clear.

---

## ⛓️ 3. SVG Node & Bezier Cable Graph Math

The flow builder uses a zero-dependency visualization layer:
* **SVG Bezier curved lines**: Cables connecting separate nodes are dynamically plotted using Cubic Bezier coordinates:
  $$C(x, y) = P_{\text{start}} + (P_{\text{end}} - P_{\text{start}}) / 2$$
  This creates smooth, natural curves regardless of coordinate alignments.
* **Interactive Dash-Array Offsets**: Visual data packages flowing down cables are achieved by applying keyframed animations transitioning the SVG `stroke-dashoffset` property inside linear gradients, avoiding costly canvas redrawing cycles.

---

## 📂 4. 2D Embedding Vector Plotting

RAG visualization is drawn with pure coordinate vectors:
* **Semantic Clusters**: Chunks are mapped into 2D scatter coordinates ($X, Y \in [10, 90]$) representing semantic relationships.
* **Interactive hover ticks**: Dotted indicator lines are drawn dynamically from active points directly to X/Y axes borders for precision plotting indicators.
* **Search Proximity Lines**: Active searches map distance vectors from a central query anchor to nearest-neighbor matches, updating indices and compiling prompt payloads instantly.

---

## 🛠️ 5. Zero-Bloat Performance Metrics

* **Bundle Payload**: Under `150KB` (including custom assets).
* **LCP optimization**: High-priority assets leverage preloading tags, and hero image coordinates incorporate fetchpriority hints to maximize Google Lighthouse scores.
* **Framework scope**: Modular React components, fully isolated states, zero visual component package overhead.
