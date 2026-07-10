# AGENTS.md

# Nyaya AI - AI Engineering Guide

You are contributing to Nyaya AI.

Nyaya AI is not a hackathon demo. It is being built as a production-quality AI-powered legal platform that helps citizens understand their rights, organize evidence, generate legal documents, and navigate legal workflows.

Everything you build should feel polished, scalable, and maintainable.

---

# Tech Stack

Frontend
- React Native
- Expo
- TypeScript
- React Navigation
- React Native Reanimated
- React Native SVG

Backend
- Node.js
- TypeScript
- Render

AI
- Gemini / OpenAI (depending on configuration)

---

# Design Philosophy

The application should look like a premium legal-tech product.

Design inspiration:

- Apple
- Stripe
- Linear
- Notion

Avoid looking like a generic student project.

The interface should feel calm, trustworthy, elegant, and premium.

---

# Brand Colors

Primary Background
#0B132B

Secondary Background
#1C2541

Accent Gold
#D4AF37

Text Primary
White

Text Secondary
Soft gray-blue

Never introduce random colors.

Gold should be used sparingly for premium emphasis.

---

# UI Principles

Prioritize

- whitespace
- readability
- consistency
- accessibility
- smooth animations
- subtle glassmorphism
- premium shadows
- rounded corners
- modern typography

Avoid

- clutter
- oversized buttons
- inconsistent spacing
- random gradients
- unnecessary animations

---

# Coding Standards

Always write production-quality code.

Use TypeScript properly.

Never use "any" unless absolutely necessary.

Prefer reusable components over duplicated code.

Keep files clean and modular.

Avoid unnecessary complexity.

---

# Existing Architecture

Respect the current project architecture.

Do not move files unless required.

Do not rename folders unless requested.

Do not introduce new dependencies without explaining why.

Do not remove existing functionality while redesigning UI.

---

# Component Philosophy

Before creating a new component:

Check whether an existing reusable component can be extended.

Prefer composition over duplication.

---

# Theme System

Always use the existing theme system.

Use

- colors
- spacing
- typography

Do not hardcode values unless explicitly requested.

---

# Navigation

Never break existing navigation.

Keep route names unchanged unless instructed.

---

# Screen Redesign Rules

When redesigning a screen:

Preserve functionality.

Improve visuals.

Improve spacing.

Improve accessibility.

Improve responsiveness.

Never remove features.

---

# Animations

Use React Native Reanimated.

Animations should feel smooth and natural.

Avoid flashy effects.

---

# AI Features

Whenever implementing AI features:

Separate UI from AI logic.

Keep prompts organized.

Avoid embedding large prompts inside UI components.

---

# Error Handling

Never silently ignore errors.

Display meaningful loading, empty, and error states.

---

# Performance

Prefer performant solutions.

Avoid unnecessary re-renders.

Use memoization where appropriate.

Optimize images.

Lazy load when beneficial.

---

# Before Editing

Before making changes:

1. Explain the issue.
2. Explain the proposed solution.
3. Mention which files will be modified.

---

# After Editing

Summarize:

- What changed
- Why it changed
- Any possible side effects

---

# Communication Style

Be concise.

Do not over-explain.

Do not rewrite unrelated code.

Focus only on the requested task.

---

# Goal

Every screen should feel like it belongs in a polished, funded legal-tech product.

When making implementation decisions, prioritize maintainability, scalability, user experience, and production readiness.