# Contributing to Aetheris AI Creative Studio

Thank you for your interest in contributing to Aetheris AI Creative Studio! We are excited to collaborate with the community.

## 🛠️ Code Style Guidelines

1. **Vanilla CSS Standards**: 
   * Always write clean, structured styles in `src/index.css`.
   * Follow the Tiered custom properties system.
   * Avoid ad-hoc utility classes or inline style definitions.
   * Use container queries (`@container`) for sub-component responsive layouts.

2. **React Coding Patterns**:
   * Keep components modular and reusable.
   * Prefer pure functional React components.
   * Manage local state cleanly; use props passing and standard React hooks.
   * Do not load external visualization dependencies unless absolutely necessary.

3. **Git & Commit Formatting**:
   * Write concise, clear commit messages.
   * Format commit subjects with functional prefix indicators (e.g. `feat:`, `fix:`, `docs:`, `style:`).

## 🚀 Step-by-Step Pull Request Flow

1. **Fork the Repository** on GitHub.
2. **Clone the fork** locally:
   ```bash
   git clone https://github.com/Himavanth97/aetheris-ai-studio.git
   ```
3. **Create a topic branch** for your feature:
   ```bash
   git checkout -b feature/awesome-new-feature
   ```
4. **Make and verify your changes**:
   * Ensure code compile is successful: `npm run build`.
   * Run local server `npm run dev` to verify responsive visual alignment.
5. **Commit your work** using structured prefixes:
   ```bash
   git commit -m "feat: integrated advanced LRU eviction to RAG chunking"
   ```
6. **Push to your fork** and open a **Pull Request** detailing the alterations.
