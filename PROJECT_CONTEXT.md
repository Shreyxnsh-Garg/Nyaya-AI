# PROJECT_CONTEXT.md

# Nyaya AI

Version: 1.0

---

# Vision

Nyaya AI is a production-quality AI-powered legal assistant built to make justice more understandable and accessible for every citizen.

The goal is not to replace lawyers.

The goal is to help citizens understand legal procedures, organize information, prepare documents, and navigate legal systems with confidence.

The product should feel trustworthy, calm, modern, and premium.

---

# Mission

Justice should not depend on:

- language
- education
- income
- location
- legal knowledge

Nyaya AI exists to reduce these barriers through technology.

---

# Target Users

Primary users:

- Citizens seeking legal guidance
- Victims needing help understanding next steps
- People unfamiliar with legal procedures
- Urban and rural users

The application should remain simple enough for first-time smartphone users while still feeling premium.

---

# Core Principles

Nyaya AI is:

- trustworthy
- accessible
- multilingual
- privacy-first
- AI-assisted
- workflow-driven

Nyaya AI is NOT:

- a chatbot
- a replacement for lawyers
- a legal authority
- a social media application

---

# Product Experience

The user should feel:

"I finally understand what to do next."

Every interaction should reduce confusion.

Every screen should inspire confidence.

---

# Branding

Design inspiration:

- Apple
- Stripe
- Linear
- Notion

Tone:

- calm
- trustworthy
- premium
- minimal
- elegant

Avoid playful or flashy interfaces.

---

# Brand Colors

Primary Navy
#0B132B

Secondary Navy
#1C2541

Premium Gold
#D4AF37

Text
White

Secondary Text
Soft Gray Blue

---

# Current Tech Stack

Frontend

- React Native
- Expo
- TypeScript
- React Navigation
- React Native SVG
- React Native Reanimated

Backend

- Node.js
- TypeScript
- Render

AI

- Gemini/OpenAI abstraction layer

Deployment

- Render

---

# Current Architecture

Repository contains:

apps/

- citizen-app

backend/

shared/

assets/

The project follows a modular architecture.

Business logic should remain separate from UI.

---

# Theme System

The application already has:

- color tokens
- spacing tokens
- typography tokens

All new UI should reuse the existing design system.

Avoid hardcoded values whenever possible.

---

# Current Progress

Already implemented:

- Splash screen
- Language selection
- Role selection
- Dashboard
- Theme system
- Reusable UI components
- Navigation structure

Currently in progress:

Premium redesign of the complete application.

---

# Design Direction

The application should resemble a premium SaaS product.

Visual characteristics:

- subtle glassmorphism
- elegant cards
- soft shadows
- generous spacing
- premium typography
- refined animations

Avoid visual clutter.

---

# Primary User Flow

Launch App

↓

Splash

↓

Language Selection

↓

Role Selection

↓

Dashboard

↓

Choose legal assistance

↓

Interact with AI

↓

Upload evidence

↓

Generate legal documents

↓

Track legal workflow

↓

Receive updates

---

# Major Features

## AI Legal Assistant

Conversational interface.

Explains legal concepts.

Answers procedural questions.

Guides users through next steps.

---

## Rights Guidance

Explain citizen rights.

Explain responsibilities.

Provide procedural information.

Avoid pretending to be legal counsel.

---

## Evidence Management

Upload:

- photos
- PDFs
- documents
- videos

Organize evidence by case.

---

## Document Generation

Generate:

- complaints
- applications
- legal drafts

Documents should be editable before submission.

---

## Workflow Tracking

Track every legal request.

Possible states:

Draft

↓

Submitted

↓

Under Review

↓

Assigned

↓

In Progress

↓

Resolved

Provide visual timeline.

---

## Notifications

Notify users when workflow status changes.

---

## Accessibility

Support:

- multiple languages
- clear typography
- readable layouts
- large touch targets

Voice-first interactions should be easy to add.

---

# AI Philosophy

AI should:

- explain
- simplify
- organize
- assist

AI should never:

- fabricate legal facts
- claim certainty when uncertain
- present itself as a lawyer

---

# Development Philosophy

Every feature should be:

- production-ready
- modular
- scalable
- maintainable

Never implement temporary hacks if a clean solution is reasonable.

---

# Code Philosophy

Before adding code:

Reuse existing components.

Avoid duplication.

Keep architecture clean.

Minimize technical debt.

---

# Performance Goals

Fast startup.

Smooth animations.

Responsive interactions.

Optimized rendering.

Minimal unnecessary re-renders.

---

# Long-Term Vision

Nyaya AI should evolve into a complete legal platform with:

- citizen application
- officer dashboard
- admin dashboard
- AI document generation
- multilingual support
- secure document storage
- workflow automation
- legal aid integration

The architecture should support this future growth.

---

# Success Criteria

Every implementation decision should move Nyaya AI toward becoming a premium, trustworthy, scalable legal-tech platform.

When in doubt, prioritize:

1. User trust
2. Simplicity
3. Maintainability
4. Scalability
5. Design quality