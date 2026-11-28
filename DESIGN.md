---
name: Gundam Welding
description: A light-alloy welding service dossier with deep structural navy and disciplined red-amber signals.
colors:
  signal-red: "#c63b2f"
  signal-red-hover: "#a82c25"
  deep-navy: "#172a3d"
  night-navy: "#111c27"
  steel-navy: "#243b4d"
  signal-amber: "#d6a62f"
  light-alloy: "#edf0ee"
  alloy-panel: "#d7dedb"
  technical-line: "#9facaf"
  ink: "#15202a"
typography:
  display:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(4.8rem, 7vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "clamp(3.5rem, 5.5vw, 5.4rem)"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Barlow Condensed, Impact, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  body:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "0em"
  label:
    fontFamily: "DM Sans, Arial, sans-serif"
    fontSize: "0.7rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  full: "50%"
spacing:
  sm: "16px"
  md: "24px"
  lg: "38px"
  section: "120px"
  section-mobile: "76px"
components:
  button-primary:
    backgroundColor: "{colors.signal-red}"
    textColor: "{colors.light-alloy}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 10px 0 23px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.signal-red-hover}"
    textColor: "{colors.light-alloy}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 10px 0 23px"
    height: "56px"
  text-link:
    textColor: "{colors.steel-navy}"
    typography: "{typography.label}"
  service-row:
    backgroundColor: "{colors.light-alloy}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "38px 24px"
  form-input:
    backgroundColor: "#f2f3ef"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "14px 15px"
    height: "51px"
  hero-service-note:
    backgroundColor: "{colors.deep-navy}"
    textColor: "#ffffff"
    padding: "22px 26px"
  quote-panel:
    backgroundColor: "{colors.alloy-panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "38px"
  navigation-mobile:
    backgroundColor: "{colors.night-navy}"
    textColor: "#ffffff"
    padding: "44px 34px"
---

# Design System: Gundam Welding

## Overview

**Creative North Star: "Hangar Service Dossier"**

The system makes a credible mobile welding business feel prepared, exact, and field-ready. Light-alloy pages behave like service sheets, while deep navy regions carry structural weight. Red is the action and service signal; amber is reserved for technical emphasis, focus, and inspection details. The Gundam Wing-adjacent character comes from disciplined panel language, deployment terminology, and original geometric hardware cues—not from franchise assets or affiliation.

Condensed uppercase display type delivers the mechanical voice; a quieter sans serif carries the practical details. Welding photography proves the work category, but technical rules, labeled panels, and honest stock-image disclosure keep the photography grounded in a service dossier rather than an entertainment theme.

The header includes a persistent theme control. **Gundam** loads the full
Hangar Service Dossier system from `gundam.css`; **Original** loads the
dark industrial system from `styles.css`. Both retain the same service content
and conversion flow, with the selected theme saved in local storage.

**Key Characteristics:**
- Light-alloy working surfaces with deep navy structural bands.
- Red action signals and sparing amber technical accents.
- Rectilinear panels, hard corners, ruled dividers, and clipped geometry.
- Strong editorial display type paired with compact operational labels.
- Mobile-first quote access with immediate, reduced-motion-safe content.

## Colors

The palette moves between cool fabricated metal and deep blue-black structure, punctuated by red work signals and amber inspection accents.

### Primary

- **Signal Red**: The primary action, hover family, numbered service cue, and process-band color. Use it where the visitor should act or where an operational signal needs immediate recognition.
- **Signal Red Hover**: The darker response state for pressed visual emphasis on primary actions.

### Secondary

- **Inspection Amber**: Focus, image-stamp trim, gallery labeling, and selected technical rules. It is a secondary signal, not a fill color for large surfaces.

### Neutral

- **Deep Navy** and **Night Navy**: Structural sections, mobile navigation, footer, and high-confidence service panels.
- **Steel Navy**: A cooler intermediate for text links and minor structural accents.
- **Light Alloy**: The primary page field and readable light surface.
- **Alloy Panel**: The quote-form and secondary-panel surface, distinct from the page without becoming a floating card.
- **Technical Line**: Restrained rules, form borders, and panel separation.
- **Ink**: The default readable text color on light-alloy surfaces.

**The Signal Discipline Rule.** Red asks for action or marks operational importance. Amber marks focus and inspection. Do not distribute both as decoration across ordinary text.

## Typography

**Display Font:** Barlow Condensed with Impact and sans-serif fallbacks  
**Body Font:** DM Sans with Arial and sans-serif fallbacks

The type system contrasts a compressed, forceful display voice with a neutral body voice. Display text is uppercase and left aligned. Body copy remains sentence case and readable, while short labels use compact spacing and uppercase treatment to suggest service documentation.

### Hierarchy

- **Display**: Hero promise and the most consequential page statement. Keep it on one or two deliberate lines.
- **Headline**: Major section openings, including services, work, about, process, and quote.
- **Title**: Service names, benefit headings, and figure captions.
- **Body**: Service explanations, project copy, supporting reasons, and form context.
- **Label**: Navigation, calls to action, field labels, numbered steps, and technical annotations.

**The Condensed Voice Rule.** Barlow Condensed is for strong, short, uppercase statements and titles; it does not carry paragraphs, form values, or fine-print disclosure.

## Layout

The desktop page uses a centered working field capped at 1180px, with asymmetric splits reserved for the hero, about, and quote sections. The hero’s deployment field gives welding photography the right-hand side while the left remains a clean action area. Lower content alternates full-width structural bands with aligned interior content.

Section rhythm is generous but systematic. Desktop section blocks use the `section` spacing token; tablets contract the rhythm, and mobile uses the `section-mobile` token plus a 32px outer gutter. Dense operational rows replace multi-column cards: services read as a one-column dossier with icon, title, explanation, and action.

At the 720px breakpoint, navigation becomes a full-height side panel, the hero image moves above the promise, and multi-column service, gallery, process, about, and form layouts collapse into a single readable flow. At 960px, intermediate grids reduce column pressure before the mobile transformation.

**The Dossier Alignment Rule.** New sections align to the shared page field and its internal column rhythm. Decorative labels must never force a second, competing grid.

## Elevation & Depth

The default system is flat. Content is separated by light-dark tonal shifts, precise rules, and panel borders rather than soft cards. The only persistent shadow belongs to the hero service highlight, where it identifies an overlaid equipment note. The about stamp uses a small ambient shadow because it sits as a physical seal above the image.

Depth also comes from photographic shading: dark gradients preserve contrast and let the hero and gallery stay legible without placing opaque boxes over every caption. Backdrop blur is not part of the finished replacement world.

**The Panel Before Shadow Rule.** Establish hierarchy with material color, border, and alignment first. Use shadow only for an object physically layered over photography.

## Shapes

The form language is rectilinear and engineered. Primary controls, inputs, service rows, quote panels, gallery frames, and navigation actions use square corners. The clipped lower-right corner of the brand mark is the recurring geometric signature, while circular geometry is restricted to inspection markers, step circles, the physical stamp, and the checkmark container.

Rules are structural, not ornamental. Top rules identify dossier sections, vertical rules divide the introductory strip, and border changes communicate interaction or focus.

**The Hard-Panel Rule.** Keep primary panels and controls square. Reserve clipping or circular forms for compact identity and inspection devices, not for every component.

## Components

### Buttons

Primary actions are compact, uppercase, hard-edged rails with red fill and white text. Their arrow lives in a divided icon compartment at the right, making direction and progression visible without an icon library. Hover darkens the red and lifts the control by 2px; keyboard focus uses the shared amber outline.

Secondary actions are text links on dark or light fields. They retain compact uppercase labeling and a directional arrow, with no filled container.

### Navigation

Desktop navigation is a restrained uppercase row over a light header. The quote action is outlined and fills red on hover. On mobile, navigation becomes a full-height deep-navy side panel with large condensed links, while the two-line toggle becomes an accessible close control.

### Service Dossier Rows

Services are horizontal operational records rather than floating cards. Each row combines an original line icon, a condensed title, concise explanation, and a right-edge action. The featured row uses a faintly darker alloy fill; hover makes the entire row cleaner and lighter without displacement.

### Hero Service Highlight

The hero highlight is a compact navy equipment card layered over the right-side photography. A red action rule, amber technical label, numbered cue, and condensed status line give it the feel of a deployment note. It disappears below tablet width rather than being compressed into unreadable chrome.

### Photography Panels

Gallery photographs sit in ruled navy frames with gradual darkening toward the caption. Captions combine a small amber operational label and a large condensed title. Motion on hover is a restrained scale and saturation shift. All imagery is labeled as illustrative when it is not the business’s own verified portfolio.

### Inputs / Fields

Fields are square, lightly filled, and ruled on the darker alloy form panel. Labels sit above inputs in compact uppercase type. Focus changes the border and adds a subtle red halo; invalid fields use a darker red stroke plus an inline error message at form level.

### Form Panel

The quote form is a bordered alloy dossier with a heavy navy top rule. It carries no radius or card shadow. On mobile it stacks each input field, preserves a full-width submit action, and clearly explains the email-application workflow.

## Do's and Don'ts

### Do

- **Do** make red controls and high-priority operational signals immediately findable.
- **Do** use the shared page field and align new content to the established dossier grid.
- **Do** pair condensed uppercase headings with concise sentence-case body copy.
- **Do** preserve meaningful image alternative text and honest illustrative-photo disclosure.
- **Do** keep the quote action visible and the email-based submission explanation explicit.
- **Do** let reduced motion remove the hero reveal and all ongoing animation.

### Don't

- **Don't** use official Gundam logos, characters, franchise art, emblems, or affiliation language.
- **Don't** soften the entire interface with rounded cards, pill filters, or soft all-purpose shadows.
- **Don't** turn amber into a general page background or compete with red action signals.
- **Don't** use display type for long descriptions, input content, or legal or operational notes.
- **Don't** invent certifications, testimonials, verified project examples, pricing, or other evidence the product cannot support.

