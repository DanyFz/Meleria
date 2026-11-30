---
name: meleria-rag-navigator
description: >-
  Fast semantic code localization using Meleria's local TF-IDF cosine RAG engine.
  Use before modifying features to pinpoint exact files and line numbers without scanning
  the whole project, and after edits to keep the vector store synchronized.
---

# Meleria RAG Vector Navigator Skill

## Workflow
1. **Locate target files & lines before editing:**
   ```bash
   npm run rag:search -- "<feature or change description>"
   ```
2. **Edit only the targeted modules.**
3. **Re-index after structural or component updates:**
   ```bash
   npm run rag:index
   ```
4. Vector store location: `docs/rag/vector_store.json` (powered by `scripts/rag-engine.mjs`).
