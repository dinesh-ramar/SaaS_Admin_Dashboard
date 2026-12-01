---
name: SaaS Admin Dashboard
description: A calm, dependable operational workspace for SaaS teams.
colors:
  primary: "#0F766E"
  primary-dark: "#2DD4BF"
  success: "#166534"
  success-dark: "#4ADE80"
  warning: "#92400E"
  warning-dark: "#FBBF24"
  error: "#991B1B"
  error-dark: "#F87171"
  app-bg: "#F8FAFC"
  app-bg-dark: "#0F172A"
  card: "#FFFFFF"
  card-dark: "#1E293B"
  text-primary: "#0F172A"
  text-primary-dark: "#F1F5F9"
  text-muted: "#475569"
  text-muted-dark: "#94A3B8"
  border: "#CBD5E1"
  border-dark: "#334155"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 700
    lineHeight: "2.25rem"
  headline:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: "2rem"
  title:
    fontFamily: "Plus Jakarta Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: "1.75rem"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5rem"
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: "1rem"
    letterSpacing: "0.05em"
rounded:
  sm: "0.375rem"
  md: "0.5rem"
  lg: "0.75rem"
  full: "9999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "2.5rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#FFFFFF"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1rem"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1rem"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 0.75rem"
  card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.md}"
    padding: "1.5rem"
  navigation:
    backgroundColor: "{colors.card}"
    textColor: "{colors.text-muted}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0.5rem 1rem"
  badge:
    backgroundColor: "{colors.success}"
    textColor: "{colors.success}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "0.125rem 0.625rem"

---

# Design System: SaaS Admin Dashboard

## Overview

**Creative North Star: "Calm Operations Desk"**

The dashboard is a clear, calm, dependable workspace for SaaS operators. Deep teal carries action, attention, and positive momentum, while cool slate neutrals create a quiet canvas for metrics, tables, and routine administration. The system favors familiar controls and strong information hierarchy over ornament.

The visual language stays practical and composed: compact data presentation, gently rounded surfaces, local contrast, and restrained transitions. Light and dark themes share the same semantic structure, shifting the tonal ramp while preserving the teal signal. Depth comes from borders and surface changes first, with small shadows providing separation where needed.

**Key Characteristics:**
- Calm operational clarity
- Deep teal action signal with cool slate neutrals
- Compact, responsive admin density
- Light and dark themes with shared semantic roles
- Familiar controls with visible focus and state feedback

## Colors

The palette pairs a deep teal signal with cool slate surfaces and semantic status colors. The light theme uses a near-white workspace and white cards; the dark theme moves to slate navy surfaces and lighter text while keeping the same role structure.

### Primary
- **Deep Teal** (#0F766E): The main action and focus color for navigation, links, buttons, chart marks, and active states.
- **Bright Teal** (#2DD4BF): The dark-theme primary, lifted for readable contrast against slate surfaces.

### Secondary
- **Success Green** (#166534): Positive movement, completed states, and favorable order outcomes.
- **Warning Amber** (#92400E): Attention states and pending work.
- **Error Red** (#991B1B): Authentication errors, destructive actions, and failure states.

### Neutral
- **Cloud Slate** (#F8FAFC): The light workspace background.
- **White Surface** (#FFFFFF): Cards, fields, and elevated content in the light theme.
- **Ink Slate** (#0F172A): Primary text and the dark workspace background.
- **Muted Slate** (#475569): Supporting text, labels, and secondary navigation.
- **Border Slate** (#CBD5E1): Dividers and control outlines.
- **Night Surface** (#1E293B): Cards and controls in the dark theme.

### Named Rules
**The Teal Signal Rule.** Use teal to identify action, focus, and active context; do not use it as indiscriminate decoration.

**The Semantic Status Rule.** Reserve green, amber, and red for meaningful status or feedback so their meaning stays dependable.

## Typography

**Display Font:** Plus Jakarta Sans (with system-ui, sans-serif)
**Body Font:** Inter (with system-ui, sans-serif)

**Character:** Plus Jakarta Sans gives headings a compact, confident shape, while Inter keeps tables, labels, and form content neutral and readable. The pairing supports fast scanning without becoming editorial or expressive.

### Hierarchy
- **Display** (700, 1.875rem, 2.25rem): Login and primary brand moments where the product name needs emphasis.
- **Headline** (700, 1.5rem, 2rem): Page titles such as Dashboard Overview, Users Management, and Transactions & Orders.
- **Title** (600, 1.125rem, 1.75rem): Card headings and meaningful content-group labels.
- **Body** (400, 1rem, 1.5rem): Default interface copy, table content, and explanatory text.
- **Label** (500, 0.75rem, 1rem, 0.05em): Table headers, compact metadata, and status-oriented supporting labels.

### Named Rules
**The Two-Font Rule.** Use Plus Jakarta Sans for hierarchy and Inter for operational reading; do not introduce another family without an explicit system change.

## Layout

The primary shell is a full-height flex layout with a fixed 16rem sidebar on large screens and a sticky 4rem top navigation bar. Main content uses 1rem padding by default and 2rem padding at the large breakpoint. Page sections use a 1.5rem vertical rhythm, with 1rem gaps inside KPI groups and 1.5rem gaps between larger content regions.

The dashboard uses a four-column KPI grid at large widths, two columns at small widths, and a single column on narrow screens. Chart cards use a two-column layout at large widths and stack below that. Users and Orders keep table content inside horizontally scrollable card containers. The sidebar becomes an off-canvas panel with a dimmed overlay on mobile.

## Elevation & Depth

Depth is layered and restrained. The system establishes hierarchy with app background, card surfaces, borders, and spacing before using shadows. Cards and controls use a small ambient shadow at rest; the login card uses a stronger shadow because it is the primary focus of that screen. Theme changes transition over 200ms so the tonal shift feels intentional without becoming animated decoration.

### Shadow Vocabulary
- **Ambient low** (`0 1px 2px 0 rgb(0 0 0 / 0.05)`): Default buttons, inputs, and cards.
- **Focus surface** (`0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`): Login card or a similarly dominant entry surface.

### Named Rules
**The Layered Surface Rule.** Establish depth with tonal surfaces and borders first; use stronger lift only for a screen’s primary focal surface.

## Shapes

The form language uses gently rounded rectangles throughout: 6px for compact controls, 8px for cards and larger surfaces, 12px for selected larger containers, and full pills for status badges. Borders are visible but quiet, using the semantic border token rather than decorative outlines. Avatars and status indicators use circular geometry.

Inputs and buttons share the same compact 6px radius, readable padding, and clear focus ring. Tables clip inside rounded containers while preserving horizontal scrolling for narrow screens.

## Components

### Buttons
- **Shape:** Gently rounded compact controls (6px radius) with 8px vertical and 16px horizontal padding.
- **Primary:** Deep teal background with white text; dark theme uses the brighter teal role. Small ambient shadow and a darker translucent hover state.
- **Secondary:** White or dark slate surface with a semantic border and primary text; hover shifts the surface tone.
- **Danger:** Semantic error background with white text for destructive actions.
- **Ghost:** Transparent at rest, with a light teal or slate hover surface.
- **Hover / Focus:** Color transitions are short and focus uses a 2px primary ring with an app-background offset.

### Chips
- **Style:** Full-pill badges (9999px) with a 10% semantic background tint, semantic text, and a low-contrast border.
- **State:** Primary, success, warning, error, and neutral variants communicate role or order state without changing the layout.

### Cards / Containers
- **Corner Style:** Consistent 8px corners.
- **Background:** Card surface token against the app background.
- **Shadow Strategy:** Small ambient shadow plus a quiet border; stronger lift is reserved for the login surface.
- **Border:** One-pixel semantic border.
- **Internal Padding:** 24px for content, with 24px horizontal and 16px vertical card headers.

### Inputs / Fields
- **Style:** Card background, one-pixel border, 6px corners, 12px horizontal and 8px vertical padding, and a small ambient shadow.
- **Focus:** Border shifts to primary and receives a low-opacity primary ring.
- **Error / Disabled:** Error border and text for validation; disabled controls reduce opacity and cursor affordance.

### Navigation
- **Style:** A 256px sidebar on large screens with a 64px header, compact 14px labels, and 16px horizontal item padding.
- **Active:** A 10% primary surface tint with primary text and icon.
- **Default / Hover:** Muted slate text, with a light primary tint on hover.
- **Mobile:** Off-canvas sidebar with a dimmed overlay and an explicit close control.

### Tables
- **Style:** Card-contained, full-width tables with a light app-background header, uppercase 12px column labels, and 16px cell padding.
- **State:** Row hover uses a very light primary tint; loading and empty states are centered with muted text and a teal spinner where applicable.

## Do's and Don'ts

### Do:
- **Do** keep teal meaningful for action, focus, active navigation, and chart emphasis.
- **Do** preserve the semantic light/dark token structure when adding surfaces.
- **Do** use Plus Jakarta Sans for headings and Inter for operational text.
- **Do** keep cards, inputs, and buttons within the established radius and spacing language.
- **Do** provide visible focus, loading, error, and disabled states for interactive controls.
- **Do** keep data-dense layouts readable and responsive at narrow widths.

### Don't:
- **Don't** introduce decorative colors that compete with semantic status colors.
- **Don't** replace the calm slate canvas with gradients, heavy textures, or ornamental backgrounds.
- **Don't** use large shadows as the default treatment for every surface.
- **Don't** introduce a third typeface or a new corner language casually.
- **Don't** hide table content or interaction states on mobile.
