# TurnoSmart Design System Guidelines

## General Guidelines

### Code Structure
* Use responsive layouts with flexbox and grid by default - avoid absolute positioning
* Keep components small and focused - break large files into smaller, reusable components
* Refactor code continuously to maintain clean, maintainable codebase
* Use semantic HTML elements for better accessibility and SEO
* Implement proper TypeScript types for all props and state

### Performance
* Lazy load images and defer non-critical scripts
* Use parallel tool calls when making multiple file changes
* Minimize bundle size by tree-shaking unused imports
* Optimize images with proper alt attributes and responsive sizing

### Hotel Management Context
* All text and terminology should reflect hospitality industry standards
* Follow Spanish labor law requirements (40-hour work weeks, consecutive days off)
* Integrate with Supabase for real-time collaboration features
* Support Las Palmas hospitality convention requirements (48 vacation days)

---

## Design System Guidelines

### Typography
* **Base font-size**: 16px (--font-size CSS variable)
* **Font weights**: 
  - Normal: 400 (--font-weight-normal)
  - Medium: 500 (--font-weight-medium)
* **Hierarchy**:
  - H1: 2xl, medium weight, for main page titles
  - H2: xl, medium weight, for section headers
  - H3: lg, medium weight, for subsection headers
  - Body: base, normal weight, for content
  - Labels: base, medium weight, for form labels

### Color System
* Use semantic tokens from index.css - never hardcode colors
* **Primary Actions**: Use --foreground for main CTAs
* **Secondary Actions**: Use --muted-foreground for less important actions
* **Text Hierarchy**:
  - Primary text: --foreground
  - Secondary text: --muted-foreground
  - Placeholder text: --muted-foreground/50
* **Backgrounds**: Use --background, --muted, --card tokens
* **Borders**: Use --border, --muted-foreground/20 for subtle borders

### Layout & Spacing
* **Grid System**: Use CSS Grid for complex layouts, Flexbox for component-level alignment
* **Spacing Scale**: Use Tailwind's consistent spacing scale (p-2, p-4, p-8, etc.)
* **Responsive Breakpoints**: Mobile-first approach with lg: for desktop layouts
* **Container Widths**: max-w-md for forms, max-w-lg for content sections

---

## Component Guidelines

### Buttons
* **Primary Button**: 
  - Style: bg-foreground text-background
  - Usage: Main actions (Continue, Save, Submit)
  - Height: h-12 for better touch targets
* **Secondary Button**: 
  - Style: border border-muted-foreground/20 bg-background
  - Usage: Alternative actions (Back, Cancel)
* **Icon Position**: Use ChevronRight on left side for primary actions

### Forms
* **Input Fields**:
  - Height: h-12 for consistent sizing
  - Background: bg-muted/30 for subtle distinction
  - Border: border-0 for minimal appearance
  - Icons: 16px (w-4 h-4) positioned left with pl-10 padding
* **Labels**: 
  - Style: text-sm font-normal text-muted-foreground
  - Always above inputs, never placeholder-only
* **Validation**: Use toast notifications for errors

### Progress Indicators
* **Progress Bar**:
  - Height: h-0.5 for subtle appearance
  - Background: bg-muted-foreground/20
  - Fill: bg-foreground
* **Step Indicators**: 
  - Show "Step X of Y" and percentage in muted text
  - Use dots for multi-step navigation (w-2 h-2 rounded-full)

### Cards & Containers
* **Rounded Corners**: rounded-2xl for images, rounded-xl for cards
* **Shadows**: Minimal shadows (shadow-sm) for depth
* **Padding**: p-8 for main containers, p-4 for smaller elements

### Images & Media
* **Aspect Ratios**: Maintain consistent ratios (h-64 for carousel images)
* **Loading**: Implement transition effects (duration-700 ease-in-out)
* **Alt Text**: Always include descriptive alt attributes

---

## Specific TurnoSmart Patterns

### Onboarding Flow
* **Multi-step Forms**: 3 steps maximum per flow
* **Visual Storytelling**: Left panel carousel with hotel/team imagery
* **Authentication**: Support Google, Apple, and email signup
* **Progress Tracking**: Clear visual feedback with percentage completion

### Hotel Management Features
* **Employee Categories**: Support 8h, 6h (75%), 5h (60%), 4h (50%) contract types
* **Shift Codes**: L (libre), X (presencial), XB (banquetes), V (vacaciones), etc.
* **Occupancy Ratios**: Support 30% to 120% hotel occupancy calculations
* **Legal Compliance**: Built-in alerts for Spanish labor law violations

### Data Visualization
* **Statistics Cards**: Use chart components from Recharts
* **Color Coding**: Consistent color system for different shift types
* **Responsive Tables**: Mobile-friendly staff scheduling tables

---

## Accessibility Standards

### Visual
* **Contrast Ratios**: Ensure WCAG AA compliance with color combinations
* **Focus States**: Visible focus indicators on all interactive elements
* **Text Sizing**: Scalable text that works at 200% zoom

### Interaction
* **Touch Targets**: Minimum 44px (h-12) for buttons and inputs
* **Keyboard Navigation**: Full keyboard accessibility for all features
* **Screen Readers**: Proper ARIA labels and semantic markup

### Content
* **Language**: Spanish primary, with English fallbacks
* **Error Messages**: Clear, actionable feedback
* **Loading States**: Proper loading indicators for async operations

---

## Development Workflow

### File Organization
* Components in `/components` with clear naming conventions
* Shared utilities in `/lib` and `/utils`
* Type definitions in `/types`
* Database operations in `/services`

### State Management
* Use Zustand for complex state (cuadrantes, employees)
* React hooks for component-level state
* Supabase real-time subscriptions for live data

### Code Quality
* TypeScript strict mode enabled
* ESLint configuration for consistent code style
* Proper error boundaries and loading states
* Comprehensive prop validation

This design system ensures consistency across TurnoSmart while maintaining the professional, minimal aesthetic inspired by Notion's design patterns.