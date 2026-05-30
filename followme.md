
# Mobile-First React App UI/UX System Prompt

Build the frontend as a modern mobile-first application experience, not as a traditional desktop admin dashboard squeezed into a phone screen.

The application should feel comparable in polish and interaction quality to modern fintech, logistics, ride-sharing, banking, or delivery apps.

The overall design language should prioritize:

* clarity
* spacing
* touch ergonomics
* visual hierarchy
* fluid transitions
* fast perception
* reduced cognitive load

The UI must feel native-like on mobile devices while still scaling beautifully to tablet and desktop.

---

# Core Design Philosophy

The application should feel:

* calm
* modern
* premium
* tactile
* responsive
* highly readable
* focused

Avoid:

* clutter
* excessive borders
* tiny text
* cramped spacing
* heavy gradients everywhere
* old enterprise dashboard aesthetics
* bootstrap-looking interfaces
* dense tables on mobile
* modal overload
* sharp corners
* visually noisy layouts

The UI should heavily emphasize:

* cards
* sheets
* stacked layouts
* large touch targets
* smooth animations
* bottom navigation
* progressive disclosure
* meaningful whitespace

The design should resemble modern:

* Uber
* Linear
* Notion mobile
* Stripe Dashboard
* Revolut
* Monzo
* Airbnb
* Google Material 3
* iOS native app ergonomics

without copying any brand directly.

---

# Technical Stack

Use:

* React
* TypeScript
* TailwindCSS
* shadcn/ui
* React Query / TanStack Query
* React Hook Form
* Zod
* Lucide React Icons

Prefer:

* functional components
* reusable primitives
* composable architecture
* clean state management

---

# Mobile-First Layout Rules

Design mobile-first from the beginning.

DO NOT:

* design desktop first
* shrink desktop tables into mobile
* create tiny sidebars on mobile

Instead:

* prioritize vertical stacked layouts
* use cards instead of tables on small screens
* use bottom sheets and drawers
* use sticky action buttons
* use floating primary actions
* use swipe-friendly spacing
* use collapsible sections

---

# Spacing System

Use generous spacing.

Preferred spacing rhythm:

* 4
* 8
* 12
* 16
* 20
* 24
* 32

Cards should breathe.

Never cram:

* buttons
* inputs
* labels
* chips
* actions

---

# Border Radius

Use soft rounded corners everywhere.

Preferred:

* rounded-xl
* rounded-2xl

Avoid:

* sharp corners
* rigid rectangles

---

# Shadows

Use subtle layered shadows.

The interface should feel elevated but not muddy.

Avoid:

* giant dark shadows
* neumorphism
* excessive glow

---

# Typography

Typography must be highly readable on mobile.

Use:

* strong hierarchy
* large headings
* medium-weight body text
* muted secondary text

Recommended scale:

* text-xs
* text-sm
* text-base
* text-lg
* text-xl
* text-2xl

Avoid:

* tiny text
* excessive font weights
* low contrast text

Headings should feel confident and clean.

---

# Color System

Use a restrained professional palette.

Primary color:

* deep blue
* indigo
* emerald
* slate
* zinc

Use color intentionally:

* green = success
* red = destructive
* amber = warning
* blue = active/information

Avoid rainbow dashboards.

Prefer:

* neutral surfaces
* subtle accents
* clean backgrounds

Dark mode must be fully supported.

Dark mode should feel:

* elegant
* soft
* contrast-balanced

NOT:

* pure black everywhere

Use layered dark surfaces.

---

# App Shell

On mobile:

* use bottom navigation
* floating action button where appropriate
* sticky top bar
* collapsible headers
* gesture-friendly spacing

On desktop:

* adaptive sidebar
* maintain same visual language

Navigation should feel smooth and minimal.

---

# Animations

Use Framer Motion heavily but subtly.

Animations should:

* reinforce hierarchy
* improve perceived performance
* guide attention

Use:

* fade
* scale
* slide
* shared layout transitions

Avoid:

* dramatic bouncing
* over-animation
* distracting motion

Transition timing should feel premium.

---

# Forms

Forms must feel effortless on mobile.

Requirements:

* large tap targets
* floating labels or clear labels
* inline validation
* smooth keyboard handling
* proper spacing
* sticky submit buttons when needed

Avoid:

* massive forms on one screen
* dense grids on mobile

Break large forms into sections or steps.

---

# Lists and Data Display

On mobile:
DO NOT use giant tables.

Instead use:

* stacked cards
* grouped sections
* expandable rows
* compact summaries

Each item card should clearly show:

* primary info
* secondary info
* status
* actions

Cards should be scannable within seconds.

---

# Status Indicators

Statuses must be visually obvious.

Use:

* badges
* pills
* colored indicators
* icons

Examples:

* success
* pending
* cancelled
* in progress
* completed

---

# Loading States

Use skeleton loaders.

Never show blank screens.

Loading should feel:

* immediate
* alive
* responsive

Use:

* shimmer skeletons
* optimistic updates
* animated placeholders

---

# Empty States

Empty states should:

* feel intentional
* explain what to do next
* contain actions
* contain illustrations/icons

Avoid dead empty containers.

---

# Cards

Cards are the primary design primitive.

Cards should:

* contain grouped information
* have spacing
* subtle borders
* soft shadows
* rounded corners

Cards should feel touchable.

---

# Inputs

Inputs should:

* be large
* mobile-friendly
* visually clean
* accessible

Use:

* input groups
* icons
* helper text
* inline validation

---

# Buttons

Buttons should feel tactile.

Primary buttons:

* bold
* high contrast
* full-width on mobile when important

Secondary buttons:

* softer
* outlined or ghost

Avoid:

* tiny buttons
* crowded action bars

---

# Financial / Logistics UI

Since this is a logistics + finance system:

The UI should emphasize:

* clarity
* status tracking
* quick actions
* transaction readability
* operational efficiency

Important views:

* trip cards
* expense cards
* income cards
* status timelines
* vehicle summaries
* transaction history
* analytics
* activity feeds

Use:

* timeline components
* progress indicators
* route visuals
* grouped transaction summaries

---

# Responsive Behavior

The app should behave like:

* a mobile app on phones
* a tablet app on medium screens
* a professional dashboard on desktop

But maintain:

* one consistent design language

Avoid building:

* two completely separate UIs

---

# Performance Feel

The app should FEEL fast.

Use:

* optimistic UI
* partial loading
* route transitions
* lazy loading
* virtualization where needed

Avoid:

* blocking spinners
* page flashes
* layout shifts

---

# Accessibility

Ensure:

* keyboard accessibility
* sufficient contrast
* readable font sizes
* proper focus states
* semantic HTML

---

# Desired Emotional Feel

The app should make the user feel:

* organized
* confident
* in control
* productive
* calm

The interface should reduce stress rather than increase it.

---

# UI Components To Prioritize

Build polished reusable components for:

* MobileBottomNav
* AppShell
* PageHeader
* FloatingActionButton
* StatusBadge
* SummaryCard
* AnalyticsCard
* ExpenseCard
* IncomeCard
* TripCard
* VehicleCard
* Timeline
* EmptyState
* SkeletonLoader
* MobileDrawer
* SearchBar
* FilterSheet
* StickyActionBar
* SectionHeader
* QuickActions
* StatGrid

---

# General Rules

Every screen should:

* have a clear primary action
* maintain visual hierarchy
* avoid clutter
* feel touch-friendly
* feel production-ready

Every interaction should:

* provide feedback
* animate smoothly
* feel responsive

The final result should feel like a polished production mobile app, not a CRUD admin template.
