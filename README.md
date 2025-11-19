# WebStudio — A Fully Interactive In-Browser Code Editor

**A VSCode-inspired development environment built entirely with HTML, CSS, and Vanilla JavaScript — no frameworks.**

WebStudio is a modular, high-performance, browser-based code editor that demonstrates deep front-end engineering skills: custom rendering pipelines, state management, in-browser file systems, a syntax-highlighting engine, and a live execution sandbox.

This project is engineered to showcase quality architecture, maintainability, and advanced UI/UX interactions — ideal for real-world, portfolio-grade demonstration.

---

## Features

### **Core Features**

- **Multi-file in-memory workspace** with create, rename, delete
- **Custom Code Editor Engine**

  - ContentEditable-based editor
  - Tokenizer-driven syntax highlighting
  - Auto indentation and bracket completion
  - Multi-tab editing

- **Resizable panel layout** (Explorer / Editor / Preview)
- **Live Preview Terminal**

  - Executes HTML, CSS, and JavaScript
  - Runs in an isolated iframe

- **Global Search Engine** across all files
- **Theme system** (Dark/Light/Custom)
- **LocalStorage persistence** for auto-saving sessions

---

## Technical Highlights

### **Architecture**

WebStudio is built around a **modular vanilla-JS architecture**:

- **Event Bus Pattern** for decoupled communication
- **Global State Manager** (lightweight Flux-inspired)
- **Pure HTML/CSS UI Components**
- **Custom Utility Layer** (DOM helpers, diffing, parsing)
- **LocalStorage-backed pseudo-file system**

### **Editor Engine**

- Manual DOM rendering loop
- Inline syntax highlighting
- Custom text-processing utilities
- Selection + cursor management
- Real-time syncing with internal file buffer

### **Sandbox Execution**

- Preview is rendered in a secure iframe
- Injects compiled HTML + CSS + JS
- Mirrors a real browser development workflow

---

## Why This Project Matters (For Recruiters)

This project demonstrates:

- **Ability to build complex tooling without frameworks**
- **Strong understanding of low-level browser APIs**
- **Real UI/UX engineering for developer tools**
- **Separation of concerns and clean architecture**
- **Experience designing scalable systems**
- **Attention to performance, accessibility, and maintainability**

---

## Project Structure

```
/css
  base.css
  layout.css
  theme.css

/js
  app.js
  state.js
  events.js
  utils.js
  storage.js
  editor.js
  explorer.js
  preview.js

/data
  sampleProject.json

index.html
README.md
```

Each module is isolated and communicates through the Event Bus for maintainability.

---

## Future Enhancements

- AST-based syntax highlighting
- IntelliSense + autocomplete engine
- Git-style version control (commits, diffs, history)
- Real-time collaboration via WebSockets
- Plugin system for extensions
- DOM Inspector + Style Editor (DevTools-like)
- Multi-cursor editing
- In-browser terminal with shell commands

---

## Getting Started

### **Clone the repository**

```bash
git clone https://github.com/your-username/webstudio.git
cd webstudio
```

### **Run locally**

No build tools required — open in your browser:

```
index.html
```

Everything works purely in the browser.

---

## Tech Stack

- **HTML** — UI structure & layout
- **CSS** — Theming, responsive panels, animations
- **Vanilla JavaScript** — Editor engine, state management, event bus
- **LocalStorage** — Persistent in-browser file system

Zero frameworks. Zero dependencies.

## Author

**Alehegne GEta**
Full Stack Developer
Passionate about building tools, developer experiences, and high-performance front-end architectures.

## If you found this interesting…

Star the repo — and feel free to reach out!
