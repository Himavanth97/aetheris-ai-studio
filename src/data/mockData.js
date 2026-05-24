// Aetheris AI Creative Studio - Mock Database

export const LlmModels = [
  { id: 'gemini-pro', name: 'Gemini 1.5 Pro', type: 'Advanced Reasoning', cost: '$7.00 / M token', speed: '1.2s avg', rating: 4.9, color: 'var(--accent-glow)' },
  { id: 'gemini-flash', name: 'Gemini 1.5 Flash', type: 'High Speed & Efficiency', cost: '$0.075 / M token', speed: '0.3s avg', rating: 4.6, color: 'var(--accent-cyan)' },
  { id: 'aether-custom', name: 'Aether-1.0-Max', type: 'Hyper-tuned Analytical', cost: '$2.50 / M token', speed: '0.8s avg', rating: 4.8, color: 'var(--accent-emerald)' }
];

export const SamplePrompts = [
  {
    title: 'Customer Response Email',
    text: 'Draft a polite and concise response to a customer named {{customer_name}} who complained about {{issue}}. Keep the tone {{tone}} and suggest {{solution}}.',
    variables: {
      customer_name: 'Sarah Connor',
      issue: 'delayed shipping on their order',
      tone: 'empathetic and professional',
      solution: 'a 15% discount on their next order plus free priority shipping'
    }
  },
  {
    title: 'Technical Code Explainer',
    text: 'Analyze the following {{language}} code snippet and explain its functionality. Focus on {{focus}} with a {{tone}} tone:\n\n```{{language}}\n{{code_block}}\n```',
    variables: {
      language: 'javascript',
      focus: 'time complexity and potential memory leaks',
      tone: 'highly technical yet educational',
      code_block: 'function memoize(fn) {\n  const cache = new Map();\n  return function(...args) {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) return cache.get(key);\n    const res = fn(...args);\n    cache.set(key, res);\n    return res;\n  }\n}'
    }
  },
  {
    title: 'Gen-AI Feature Pitcher',
    text: 'Compose a landing page pitch for a startup building a {{product_type}} utilizing state-of-the-art {{ai_technology}}. Include exactly {{features_count}} key value propositions.',
    variables: {
      product_type: 'visual collaborative workspace',
      ai_technology: 'multimodal real-time image segmenters and reasoning graphs',
      features_count: '3'
    }
  }
];

export const ModelResponses = {
  'Customer Response Email': {
    'gemini-pro': {
      text: `Subject: Update regarding your order - Aetheris Support

Dear Sarah Connor,

Thank you for reaching out to us. I am sincerely sorry to hear about the delayed shipping on your order. I understand how frustrating it is to wait for a delivery, and I apologize for the inconvenience this has caused.

To help make this right, I have applied a 15% discount to your next purchase. Additionally, I have upgraded your shipping status to priority delivery at no extra cost, ensuring your order arrives as quickly as possible.

We deeply value your business and are working diligently to prevent similar delays in the future. Please let me know if there is anything else I can do to assist you.

Warm regards,
Alex | Customer Success Lead`,
      metrics: { latency: 1250, tokens: 174, quality: 9.8 }
    },
    'gemini-flash': {
      text: `Subject: Apology for shipping delay - Aetheris

Hi Sarah,

I apologize for the delay in shipping your order. We know your time is valuable and we are sorry for this setback. 

As a gesture of goodwill, here is a 15% discount for your next order. We have also upgraded your order to free priority shipping to speed things up.

Thank you for your patience. Let us know if you need anything else!

Best,
Support Team`,
      metrics: { latency: 310, tokens: 112, quality: 8.5 }
    },
    'aether-custom': {
      text: `Subject: Important information regarding your recent order

Dear Sarah Connor,

Please accept our formal apologies for the shipping delay affecting your recent transaction. 

Upon investigation, we identified a minor logisitcal bottleneck that has now been resolved. To re-establish our commitment to your satisfaction, we have:
1. Applied a 15% promotional credit to your account for future purchases.
2. Manually routed your current consignment via our priority carrier tier at zero charge.

Should you require exact real-time tracking coordinates, please reply directly. We appreciate your partnership.

Sincerely,
System Logistics Operations`,
      metrics: { latency: 840, tokens: 152, quality: 9.2 }
    }
  },
  'Technical Code Explainer': {
    'gemini-pro': {
      text: `### Code Analysis: Javascript Memoization Wrapper

The provided code implements a high-order **Memoization** pattern, designed to cache the results of pure function execution based on arguments.

#### 1. Functionality Overview
The \`memoize\` function initializes a local \`Map\` store. It returns an anonymous wrapper function that intercepts inputs, converts arguments into a string key (\`JSON.stringify\`), and checks the cache:
* **Hit**: Instantly returns the cached value, bypassing function execution (O(1) lookup).
* **Miss**: Evaluates the original function, stores the output, and returns it.

#### 2. Efficiency Analysis
* **Time Complexity**: 
  - Cache Hit: **O(1)**.
  - Cache Miss: **O(T(f) + N)** where $T(f)$ is the original function runtime and $N$ is the serialization overhead of arguments.
* **Space Complexity**: **O(U * S)** where $U$ is the number of unique argument sets and $S$ is the size of the serialized arguments/results.

#### 3. Potential Memory Leaks (Warning)
> [!WARNING]
> This cache has **no eviction policy** (e.g. LRU or LFU). The internal \`Map\` will grow indefinitely, keeping references to all historical results. If arguments include large nested objects or are invoked continuously, it will trigger a **Memory Leak** causing Out-of-Memory (OOM) failures in V8. Use a \`WeakMap\` if keys are objects, or add a size-limit boundary.`,
      metrics: { latency: 1480, tokens: 295, quality: 9.9 }
    },
    'gemini-flash': {
      text: `This function is a standard **Memoize** utility in JavaScript.

**How it works:**
1. Creates a private \`Map\` (\`cache\`).
2. Returns a new function accepting parameters (\`...args\`).
3. Serializes parameters using \`JSON.stringify(args)\` to create a hash key.
4. Checks the map. If the key exists, it returns the cached result.
5. If not, it executes the original function, stores it, and returns the result.

**Vulnerability Alert:**
* The \`Map\` keeps growing. If your app runs for a long time and passes millions of different inputs, the cache is never cleared, which will consume all available browser RAM and crash the app.`,
      metrics: { latency: 450, tokens: 185, quality: 8.2 }
    },
    'aether-custom': {
      text: `### Memoization Wrapper Optimization Report

The submitted JavaScript snippet serves as a foundational execution-caching wrapper.

#### Operational Metrics:
* **Caching Engine**: \`Map\` object (Optimal for rapid hash lookups).
* **Serialization Protocol**: \`JSON.stringify(args)\`. Caution: Circular references in arguments will cause code execution to throw a \`TypeError\`.

#### Resource Diagnostics:
* **Time Profile**: Bypasses calculations on recursive functions, reducing execution time to a flat Map read (O(1)).
* **Vulnerability Assessment**: Critical. The closure scope holds \`cache\` in memory permanently. Since V8 garbage collection cannot reclaim items referenced inside an active map, this wrapper is a high-risk candidate for memory leaks in persistent Node.js or Single-Page App states. Eviction layers (such as a maximum size cap) must be integrated immediately.`,
      metrics: { latency: 910, tokens: 230, quality: 9.0 }
    }
  },
  'Gen-AI Feature Pitcher': {
    'gemini-pro': {
      text: `# SparkFlow AI: Create Together, Coordinated by Intelligence

Welcome to the future of dynamic collaboration. SparkFlow AI infuses real-time multimodal model pipelines into an infinite-canvas whiteboard, empowering global teams to sketch, design, and reason in perfect lockstep.

## 🚀 Key Value Propositions

### 1. Vectorized Bounding Box Magic
No more static layouts. Simply circle any element on your digital canvas, and our embedded multimodal segmenter instantly understands, translates, or details the component. Draw a rough wireframe and watch it compile into React code in real-time.

### 2. Live Prompt Collaboration Graphs
Chain visual prompt pipelines as collaborative nodes. Build workflows where one teammate's output automatically triggers automated quality guardrails, document summarizing agents, or multi-language translation vectors.

### 3. Integrated Vector Space Sandbox
Upload brand guidelines, layout libraries, or compliance briefs. Our visual RAG indexer displays documents as coordinates on an interactive 2D cluster diagram, offering absolute transparency into how the AI pulls contextual references.`,
      metrics: { latency: 1350, tokens: 242, quality: 9.7 }
    },
    'gemini-flash': {
      text: `# CanvasAI: The Real-time AI whiteboard

CanvasAI uses advanced multimodal models and reasoning graphs to make team collaboration faster and smarter.

## Top 3 Features:

### 1. Highlight-to-Generate Canvas
Just draw a box around any image or wireframe. The AI instantly analyzes that specific region, giving you immediate ideas, translations, or interactive code.

### 2. Visible Agent Pipes
Link prompts together like flowcharts on your canvas. Design a chain where text summaries flow straight into localization or formatting agents automatically.

### 3. Visual Knowledge Retrieval
Drag and drop your company documents directly. CanvasAI visualizes where the information sits in a vector map and retrieves references in milliseconds.`,
      metrics: { latency: 380, tokens: 165, quality: 8.4 }
    },
    'aether-custom': {
      text: `# Aetheris Workspace: Multimodal Agent Canvas

A professional canvas powered by multimodal transformers and agentic execution graphs, bridging the gap between raw creative ideation and structured AI automation.

### Product Features:

* **Contextual ROI Segmentation**: Users draw bounding boxes on complex design wireframes or analytical charts. The local multimodal model parses only that target region, preventing unnecessary context-window bloat and maximizing response accuracy.
* **Agentic Graph Node Piping**: Connect isolated prompts via dynamic SVG lines. The application compiles visual graphs into structured execution logic, routing text through analysis, syntax validators, and translation states.
* **Spatial Semantic Indexing (RAG)**: A dedicated 2D vector coordinates dashboard. Upload documentation, chunk texts, and visually search the embedding cluster to track context retrieval dynamically.`,
      metrics: { latency: 890, tokens: 215, quality: 9.4 }
    }
  }
};

export const MultimodalSamples = [
  {
    id: 'dashboard-wireframe',
    name: 'Dashboard UI Wireframe',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop', // A beautiful, generic chart/dashboard UI image
    hotspots: [
      {
        id: 'header-nav',
        name: 'Navigation Bar',
        box: { x: 5, y: 3, w: 90, h: 10 }, // percentages
        analysis: 'This region represents a typical global navigation bar. For optimal UX/A11y, ensure search inputs are keyboard-accessible (using `cmd+k` triggers) and contain high-contrast contrast ratios (>= 4.5:1) for active states.'
      },
      {
        id: 'sales-chart',
        name: 'Sales Vector Chart',
        box: { x: 8, y: 16, w: 50, h: 40 },
        analysis: 'This is a multi-line sales performance vector graph. It demonstrates a positive upward trajectory in Q2. Suggestion: add standard `aria-label` alternatives containing table metrics as a text fallback for screen readers.'
      },
      {
        id: 'kpi-cards',
        name: 'KPI Stats Grid',
        box: { x: 62, y: 16, w: 30, h: 40 },
        analysis: 'This region contains three primary KPI stat widgets (Revenue, Signups, Conversions). Visual feedback shows tight padding. Suggest using container-based queries (`@container`) to dynamically stack text on narrow cards.'
      }
    ]
  },
  {
    id: 'retail-storefront',
    name: 'E-commerce App Layout',
    url: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop', // A beautiful, generic app/web design mock
    hotspots: [
      {
        id: 'product-hero',
        name: 'Hero Product Display',
        box: { x: 10, y: 15, w: 80, h: 42 },
        analysis: 'Hero slider showing featured products. Performance Optimization: Apply `fetchpriority="high"` to this image tag as it is the critical Largest Contentful Paint (LCP) node.'
      },
      {
        id: 'add-to-cart',
        name: 'Call-to-Action Group',
        box: { x: 15, y: 65, w: 70, h: 12 },
        analysis: 'The "Add to Cart" checkout zone. Make sure touch targets satisfy WCAG AA standards (minimum 24px inline/block, coarse pointers scaled to 48px) with `min-block-size` controls.'
      }
    ]
  }
];

export const AgentFlowNodes = [
  { id: 'input', label: 'User Input', type: 'trigger', x: 50, y: 120, status: 'idle' },
  { id: 'prompt', label: 'Prompt Compiler', type: 'process', x: 250, y: 120, status: 'idle' },
  { id: 'llm', label: 'Gemini 1.5 Pro', type: 'ai', x: 450, y: 120, status: 'idle' },
  { id: 'guard', label: 'Safety Validator', type: 'guard', x: 650, y: 60, status: 'idle' },
  { id: 'translate', label: 'Localization Engine', type: 'process', x: 650, y: 180, status: 'idle' },
  { id: 'output', label: 'Structured Output', type: 'output', x: 850, y: 120, status: 'idle' }
];

export const AgentFlowEdges = [
  { from: 'input', to: 'prompt' },
  { from: 'prompt', to: 'llm' },
  { from: 'llm', to: 'guard' },
  { from: 'llm', to: 'translate' },
  { from: 'guard', to: 'output' },
  { from: 'translate', to: 'output' }
];

export const AgentSimulations = [
  {
    name: 'Customer Support Flow',
    logs: [
      { node: 'input', message: 'Received user request: "Help, my package arrived broken!"', delay: 800 },
      { node: 'prompt', message: 'Variables injected. Templates compiled: "System: empathetic agent..."', delay: 1000 },
      { node: 'llm', message: 'LLM generated support response. Latency: 1100ms. Tokens: 135.', delay: 1200 },
      { node: 'guard', message: 'Running PII check and policy scanning... Status: 100% Secure.', delay: 800 },
      { node: 'translate', message: 'Translating text to user language (Spanish)... Done.', delay: 900 },
      { node: 'output', message: 'Final payload formatted in JSON. Streaming to user client.', delay: 600 }
    ]
  },
  {
    name: 'Technical Code Auditor',
    logs: [
      { node: 'input', message: 'Received Codebase Audit trigger for function: "deleteUser()"', delay: 800 },
      { node: 'prompt', message: 'Context gathered: fetched auth rules and schema models.', delay: 1000 },
      { node: 'llm', message: 'LLM generated detailed security analysis. Found 1 high-risk warning.', delay: 1400 },
      { node: 'guard', message: 'Policy check: Verified vulnerability advice matches standards.', delay: 700 },
      { node: 'translate', message: 'Bypassed translation (native development language: English).', delay: 400 },
      { node: 'output', message: 'Report parsed to Markdown. Dispatched alert to developer log.', delay: 700 }
    ]
  }
];

export const RagDocuments = [
  {
    id: 'doc-1',
    title: 'Vite Performance.txt',
    text: 'Vite leverages native ES modules in the browser to deliver lightning-fast HMR during development. Production bundling is handled by Rollup. To optimize Largest Contentful Paint (LCP), use preload links and fetchpriority declarations for hero image elements.',
    chunks: [
      'Vite leverages native ES modules in the browser to deliver lightning-fast HMR during development.',
      'Production bundling is handled by Rollup.',
      'To optimize Largest Contentful Paint (LCP), use preload links and fetchpriority declarations for hero image elements.'
    ]
  },
  {
    id: 'doc-2',
    title: 'Gemini Safety Rules.txt',
    text: 'Gemini API supports system instructions to guide model behaviors. Safety thresholds can be configured across multiple categories: harassment, hate speech, sexually explicit, and dangerous content. These parameters block responses that exceed risk boundaries.',
    chunks: [
      'Gemini API supports system instructions to guide model behaviors.',
      'Safety thresholds can be configured across multiple categories: harassment, hate speech, sexually explicit, and dangerous content.',
      'These parameters block responses that exceed risk boundaries.'
    ]
  },
  {
    id: 'doc-3',
    title: 'CSS Modern Architecture.txt',
    text: 'Modern CSS leverages custom properties for design tokens, light-dark() functions for system toggles, and container queries (@container) for component responsiveness. To animate elements in the top-layer, use transition-behavior: allow-discrete.',
    chunks: [
      'Modern CSS leverages custom properties for design tokens and light-dark() functions for system toggles.',
      'Use container queries (@container) for true component-driven responsiveness.',
      'To animate elements entering or exiting the top-layer, use transition-behavior: allow-discrete.'
    ]
  }
];

// 2D Coordinates for embedding visualization, grouped in semantic clusters
export const EmbeddingPoints = [
  // Cluster A: Web Development & Vite (Blue/Cyan hues)
  { id: 'ch-0', label: 'Vite native ES modules', x: 25, y: 35, docId: 'doc-1', text: 'Vite leverages native ES modules in the browser to deliver lightning-fast HMR during development.' },
  { id: 'ch-1', label: 'Vite Rollup bundler', x: 22, y: 45, docId: 'doc-1', text: 'Production bundling is handled by Rollup.' },
  { id: 'ch-2', label: 'LCP image optimization', x: 30, y: 40, docId: 'doc-1', text: 'To optimize Largest Contentful Paint (LCP), use preload links and fetchpriority declarations for hero image elements.' },
  { id: 'ch-3', label: 'Browser caching layers', x: 18, y: 38, docId: 'doc-1', text: 'Cache-control headers ensure fast subsequent loads of assets.' },

  // Cluster B: Generative AI & Gemini (Purple/Magenta hues)
  { id: 'ch-4', label: 'Gemini System instructions', x: 50, y: 70, docId: 'doc-2', text: 'Gemini API supports system instructions to guide model behaviors.' },
  { id: 'ch-5', label: 'Gemini Safety boundaries', x: 58, y: 75, docId: 'doc-2', text: 'Safety thresholds can be configured across multiple categories: harassment, hate speech, sexually explicit, and dangerous content.' },
  { id: 'ch-6', label: 'Model response blocking', x: 53, y: 64, docId: 'doc-2', text: 'These parameters block responses that exceed risk boundaries.' },
  { id: 'ch-7', label: 'Tokenizer and context', x: 45, y: 72, docId: 'doc-2', text: 'Token limits are measured dynamically to prevent model context window overflow.' },

  // Cluster C: CSS Best Practices (Emerald/Green hues)
  { id: 'ch-8', label: 'CSS Design Tokens & light-dark()', x: 75, y: 25, docId: 'doc-3', text: 'Modern CSS leverages custom properties for design tokens and light-dark() functions for system toggles.' },
  { id: 'ch-9', label: 'CSS Container Queries', x: 82, y: 32, docId: 'doc-3', text: 'Use container queries (@container) for true component-driven responsiveness.' },
  { id: 'ch-10', label: 'CSS Top-layer Animations', x: 78, y: 20, docId: 'doc-3', text: 'To animate elements entering or exiting the top-layer, use transition-behavior: allow-discrete.' },
  { id: 'ch-11', label: 'CSS Flexbox and Grid layouts', x: 88, y: 28, docId: 'doc-3', text: 'Grid structures and flex utilities provide robust alignment without ad-hoc margins.' }
];
