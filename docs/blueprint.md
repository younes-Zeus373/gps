# **App Name**: TrackMaroc GPS

## Core Features:

- Bilingual Content Management: Dynamic switching between Arabic and French content, persisting language preference via local storage, and managing all text in a central 'content.js' file using a React Context.
- Interactive Showcase UI: Presentation of all application sections (Hero, Features, How It Works, Pricing, Vehicle Types, Testimonials, FAQ, Contact, Footer) with a modern, dark-themed design and full responsiveness for various screen sizes.
- Dynamic Navigation & Smooth Scroll: A sticky navigation bar with integrated smooth-scrolling links to page sections, a language toggle, a CTA button, and a responsive hamburger menu for mobile access.
- Enhanced Visual Interactions: Subtle CSS-driven animations including a hero section GPS pulse, scroll-triggered fade-in effects for content cards (using IntersectionObserver), and animated numerical counters for statistics.
- Client-Side Contact Form: A contact form with client-side state management for inputs and a success message display upon simulated submission (no actual backend integration).
- RTL Language Support: Automatic adjustment of page text direction (Right-to-Left for Arabic, Left-to-Right for French) based on the selected language, ensuring correct layout and readability.
- Direct Engagement via WhatsApp: A persistent, floating WhatsApp button allowing immediate communication with the company for inquiries and support.
- Custom UI Components: Implementation of custom UI components like an accordion for the FAQ section and various styled cards, built from scratch using Tailwind CSS without external component libraries.

## Style Guidelines:

- Main background: Deep navy blue ('#0A0F1E'), providing a professional, dark, and high-contrast canvas for lighter text. Lighter card backgrounds use '#111827'.
- Primary action color: Electric blue ('#2563EB') for calls to action, highlights, and interactive elements, conveying dynamism and trust.
- Accent color: A cyan-teal tone ('#06B6D4') for subtle delineation and visual interest, complementing the primary blue.
- Headlines and body text for Arabic content will use 'Cairo' (sans-serif). French content will use 'Inter' (sans-serif), ensuring optimal legibility across both languages. Fonts are loaded via index.html.
- Thematic emojis (e.g., 📍, 📱, ⭐, 📞, 💬, 🚗) or simple SVG icons will be used throughout the interface for clear visual communication, maintaining a consistent modern aesthetic without an extensive icon library.
- A responsive, mobile-first layout utilizing a dark-themed aesthetic with clear, full-width section separation. Content is primarily organized using card-based structures, adhering to RTL guidelines for Arabic and supporting dynamic LTR for French.
- Subtle, performant CSS-only animations, including an expanding GPS 'pulse' effect in the hero, scroll-triggered fade-in transitions for section cards (via IntersectionObserver), and animated count-up effects for key statistics.