# GuruKrupa Bird Netting Services - Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from service marketplace platforms like UrbanClap/TaskRabbit and local service business websites. Focus on trust-building through professional presentation, visible social proof, and clear service offerings.

## Core Design Principles
- **Trust & Professionalism**: Clean, organized layouts that inspire confidence in service quality
- **Action-Oriented**: Prominent CTAs for phone calls and WhatsApp contact
- **Visual Proof**: Gallery-driven to showcase actual installation work
- **Mobile-First**: Most customers will browse and call from mobile devices

## Typography System
**Font Families**: 
- Headings: Inter (bold, professional, modern)
- Body: Inter (clean, readable)

**Hierarchy**:
- Hero Headline: text-5xl md:text-6xl font-bold
- Section Titles: text-3xl md:text-4xl font-bold
- Service/Feature Titles: text-xl font-semibold
- Body Text: text-base md:text-lg
- Small Print/Labels: text-sm

## Layout & Spacing System
**Tailwind Units**: Consistent use of 4, 6, 8, 12, 16, 20, 24 for spacing (p-4, gap-6, my-8, py-12, etc.)

**Container Strategy**:
- Full-width sections with inner max-w-7xl mx-auto px-4
- Content sections: py-16 md:py-24
- Component gaps: gap-6 to gap-12

## Page Structure & Sections

### Navigation Header
- Sticky navigation with business logo/name
- Mobile hamburger menu
- Prominent phone number displayed on desktop
- Quick links: Home, About, Services, Gallery, Contact
- "Call Now" CTA button in header

### Hero Section
**Layout**: Full-width hero with professional installation photo background (use provided balcony/building net installation image)
- Large headline emphasizing safety and quality
- Key services badges (Balcony | Window | Pigeon Net | Invisible Grill)
- Prominent offer callout: "50% Discount | 5 Years Warranty | Free Rappling"
- Dual CTAs: "Call Now: 7798857558" + "WhatsApp" button with blurred backgrounds
- Height: min-h-screen on mobile, 80vh on desktop

### Key Offers Bar
**Layout**: Full-width strip below hero, 3-column grid (stacks on mobile)
- Three highlighted benefits with icons: "5 Years Warranty" | "50% Discount" | "Same Day Installation"
- py-8, centered text, icon + text combination

### Services Section
**Layout**: 2-column grid on tablet, 3-column on desktop (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Service cards with icon/image, title, brief description
- 6 services: Balcony Net, Window Net, Pigeon Net, Invisible Grill, Sports Net, Bird Spikes
- Each card: p-6, rounded-lg, hover lift effect
- gap-8 between cards

### Why Choose Us Section
**Layout**: 2-column grid (md:grid-cols-2)
- 8 benefit points with checkmark icons
- Each benefit: icon + bold title + brief description
- Alternating layout for visual interest

### About Us Section
**Layout**: Single column, max-w-4xl centered
- Heading + company story
- Feature list with bullet points highlighting experience and quality
- py-16 md:py-24

### Gallery Section
**Layout**: Masonry-style grid showcasing installation photos
- 2 columns on mobile, 3-4 on desktop (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- All 7 provided installation photos displayed
- Images: rounded-lg, hover zoom effect
- Caption overlay on hover with project type
- gap-4

### Contact Section
**Layout**: 2-column split (stacks on mobile)
- Left: Contact form (Name, Phone, Service Interest, Message)
- Right: Contact details card with:
  - Phone number (large, clickable)
  - WhatsApp button
  - Email
  - Business hours
  - Location (Alandi, Pune)
  - Map placeholder/icon
- Both columns: p-8, equal height

### Footer
**Layout**: 3-column grid (stacks on mobile)
- Column 1: Business name, tagline, brief description
- Column 2: Quick links (Services, About, Gallery, Contact)
- Column 3: Contact info + social media placeholders
- Bottom bar: Copyright, "Developed by" credit
- py-12

## Component Design

### Buttons
**Primary CTA** (Call/WhatsApp): px-8 py-4, rounded-full, text-lg font-semibold
**Secondary**: px-6 py-3, rounded-lg, font-medium
**Blurred backgrounds** when on hero image: backdrop-blur-sm bg-white/20

### Cards (Services, Features)
- Rounded corners: rounded-xl
- Padding: p-6 to p-8
- Shadow on hover: hover:shadow-xl transition
- Border treatment for definition

### Icons
- **Library**: Heroicons via CDN
- Service icons: 48px (w-12 h-12)
- Feature checkmarks: 24px (w-6 h-6)
- Contact icons: 32px (w-8 h-8)

## Images Strategy
**Hero**: Use IMG_20250729_182148557.jpg (balcony installation) - full-width background
**Gallery**: Display all 7 provided installation photos in masonry grid
**About Section**: Optional small image of team/work if space allows

## Mobile Responsiveness
- Stack all multi-column layouts to single column
- Reduce padding: py-12 on mobile vs py-24 on desktop
- Hamburger menu for navigation
- Full-width CTAs on mobile
- Touch-friendly button sizes (min 44px height)

## Accessibility
- Clickable phone numbers: `<a href="tel:7798857558">`
- WhatsApp links: `<a href="https://wa.me/917798857558">`
- Proper heading hierarchy (h1 → h2 → h3)
- Alt text for all installation photos describing work type
- Focus states for all interactive elements

## Animation Guidelines
**Minimal, purposeful animations only**:
- Fade-in on scroll for sections (subtle)
- Hover lift on service cards (transform: translateY(-4px))
- Image zoom on gallery hover (scale: 1.05)
- No distracting parallax or continuous animations

## Priority Hierarchy
1. Hero with clear value proposition + CTAs
2. Services showcase (core offering)
3. Gallery (social proof through work)
4. Contact section (conversion point)
5. About/Why Choose Us (trust building)