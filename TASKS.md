# Nyaya AI Roadmap

## Current baseline

- [x] Citizen Expo entry point, Metro export, and strict TypeScript build
- [x] Citizen onboarding: splash, language selection, role selection, and welcome flow
- [x] Responsive citizen dashboard shell, navigation, theme tokens, and reusable UI components
- [x] Backend health endpoint and shared TypeScript package build
- [~] Guided legal-help flow: screens and navigation exist; all content and actions are placeholders
- [~] Officer dashboard: Vite application shell builds; no product workflow is implemented

## P0 — Production foundation

- [ ] Add automated typecheck, lint, and workspace-build verification to CI.
- [ ] Define environment configuration and deployment contracts for the citizen app, backend, and Render.
- [ ] Establish authenticated user identity, consent, and privacy-safe data handling before storing legal information.
- [ ] Define shared domain contracts for users, cases, evidence, documents, workflow states, and API errors.

## P1 — Complete the citizen legal-help journey

- [ ] Implement the AI intelligence layer behind a service boundary with legal-safety guardrails and uncertainty handling.
- [ ] Replace intake placeholders with guided, multilingual issue capture and AI-guided next steps.
- [ ] Implement rights guidance that provides procedural information without presenting AI as legal counsel.
- [ ] Persist selected language and user preferences; translate user-facing flows and content.

## P2 — Evidence, documents, and workflow

- [ ] Implement case-scoped evidence upload and organization for photos, PDFs, documents, and videos.
- [ ] Implement editable complaint, application, and legal-draft generation.
- [ ] Implement case submission and the documented workflow timeline: Draft, Submitted, Under Review, Assigned, In Progress, Resolved.
- [ ] Add status-change notifications and case updates.

## P3 — Officer and administration platform

- [ ] Build officer authentication and case queue/review workflows in the officer dashboard.
- [ ] Enable officer-to-citizen case communication, document review, and workflow status updates.
- [ ] Define administrator and supervisor capabilities required by the PRD.

## Release readiness

- [ ] Add integration coverage for the citizen happy path and backend API contracts.
- [ ] Validate accessibility: readable typography, large touch targets, multilingual layouts, and a voice-ready interaction model.
- [ ] Run security, privacy, performance, and final cross-platform QA before demo or production release.
