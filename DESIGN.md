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

<!-- impeccable:design-map -->
Name: SaaS Admin Dashboard
Colors: primary: primary #0F766E; neutral: app-bg #F8FAFC; neutral: card #FFFFFF; neutral: text-primary #0F172A; neutral: text-muted #475569; neutral: border #CBD5E1
Fonts: Plus Jakarta Sans (display, headline, title); Inter (body, label)
Spacing: xs 0.25rem, sm 0.5rem, md 1rem, lg 1.5rem, xl 2rem, 2xl 2.5rem
Radius: sm 0.375rem, md 0.5rem, lg 0.75rem, full 9999px
North Star: "Calm Operations Desk"
Rules:
- The Teal Signal Rule. Use teal to identify action, focus, and active context; do not use it as indiscriminate decoration.
- The Semantic Status Rule. Reserve green, amber, and red for meaningful status or feedback so their meaning stays dependable.
- The Two-Font Rule. Use Plus Jakarta Sans for hierarchy and Inter for operational reading; do not introduce another family without an explicit system change.
- The Layered Surface Rule. Establish depth with tonal surfaces and borders first; use stronger lift only for a screen’s primary focal surface.
Elevation:
- Ambient low: 0 1px 2px 0 rgb(0 0 0 / 0.05)
- Focus surface: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)
Don't:
- Don't introduce decorative colors that compete with semantic status colors.
- Don't replace the calm slate canvas with gradients, heavy textures, or ornamental backgrounds.
- Don't use large shadows as the default treatment for every surface.
- Don't introduce a third typeface or a new corner language casually.
- Don't hide table content or interaction states on mobile.
Do:
- Do keep teal meaningful for action, focus, active navigation, and chart emphasis.
- Do preserve the semantic light/dark token structure when adding surfaces.
- Do use Plus Jakarta Sans for headings and Inter for operational text.
- Do keep cards, inputs, and buttons within the established radius and spacing language.
- Do provide visible focus, loading, error, and disabled states for interactive controls.
- Do keep data-dense layouts readable and responsive at narrow widths.
Full: .impeccable/design-full.md (read a section when you need its detail)
