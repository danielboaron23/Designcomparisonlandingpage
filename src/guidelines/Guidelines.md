# Personal Loan Comparison Landing Page - Design Guidelines

<!--
This guidelines file defines the design system, component patterns, and code standards 
for the Personal Loan Comparison Landing Page project.

Created: December 2025
Project: Best Personal Loan Lenders Comparison
-->

---

## General Guidelines

### Code Structure
* **Use shadcn/ui components** from `@/components/ui` for all UI elements
* **Icons**: Only use lucide-react icons - no custom SVGs unless absolutely necessary
* **Styling**: Use Tailwind CSS utility classes exclusively - no inline styles or CSS modules
* **Layout**: Use Flexbox and CSS Grid for responsive layouts - avoid absolute positioning unless required for specific elements (badges, overlays)
* **Component Organization**: 
  - Keep components modular and reusable
  - Extract repeated patterns into separate components
  - Maximum 350 lines per component file
* **TypeScript**: All components must use TypeScript with proper type definitions
* **Responsive Design**: Mobile-first approach using Tailwind breakpoints (sm:, md:, lg:, xl:)

### File Organization
```
/components
  /ui           → shadcn/ui base components
  /figma        → Figma-specific helpers
  [Feature].tsx → Main feature components
/styles
  globals.css   → Global styles and CSS variables
```

---

## Design System Guidelines

### Color Palette

#### Primary Colors
* **Primary Green**: `#16CA92` - Main CTA buttons, badges, success states
* **Primary Text**: `#191919` - Main headings and body text
* **Secondary Text**: `#4C4C4C` - Supporting text, descriptions
* **Tertiary Text**: `#717182` - Muted text, metadata

#### Semantic Colors
* **Success Green**: `#0E8806` - Promoted labels, positive indicators
* **Success Background**: `#E8F5F1` - Light green backgrounds
* **Info Blue**: `#106197` - Icons, informational elements
* **TrustPilot Green**: `#00B67A` - TrustPilot branding

#### UI Colors
* **Background**: `#FFFFFF` - Main background
* **Card Background**: `#FFFFFF` - Cards and surfaces
* **Border Light**: `#F0F0F0` - Subtle dividers
* **Border Default**: `#D6D6D6` - Card borders
* **Border Strong**: `#E5E5E5` - Prominent borders
* **Shadow**: `rgba(0,0,0,0.1)` - Card shadows

#### Special Colors
* **Rank Badge**: `#171717` - Black badge background
* **Link Hover**: `#0000EE` - Standard link hover color

### Typography

#### Font Family
* **Base Font**: System font stack (default Tailwind)
* **Base Size**: 16px (1rem)

#### Heading Hierarchy
```css
/* Heading 1 - Page Title */
font-size: 48px (3rem)
font-weight: 700 (Bold)
line-height: 1.2
color: #191919
margin-bottom: 16px

/* Heading 2 - Section Title */
font-size: 42px (2.625rem)
font-weight: 700 (Bold)
line-height: 1.2
color: #191919
margin-bottom: 12px

/* Heading 3 - Component Title */
font-size: 27px (1.6875rem)
font-weight: 700 (Bold)
line-height: 1.3
color: #191919
```

#### Text Sizes
```css
/* Large Body */
text-[24px] - Prominent CTAs
font-weight: 600

/* Base Body */
text-[21px] - Main body text
font-weight: 400

/* Medium Text */
text-[20px] - Lender card titles
font-weight: 700

/* Small Body */
text-[14px] - Supporting text, descriptions
font-weight: 400 / 600

/* Caption */
text-[12px] - Labels, metadata
font-weight: 600
```

### Spacing System

#### Padding Standards
```css
/* Cards */
p-6 (24px) - Standard card padding
p-4 (16px) - Compact card padding

/* Sections */
py-8 (32px) - Section vertical padding
py-12 (48px) - Large section padding
px-4 / px-6 - Section horizontal padding

/* Components */
p-3 (12px) - Button padding
py-1 (4px) / px-3 (12px) - Small button/badge padding
```

#### Margins & Gaps
```css
/* Section Spacing */
mb-8 (32px) - Between major sections
mb-6 (24px) - Between sub-sections
mb-4 (16px) - Between elements
mb-3 (12px) - Between related items
mb-1 (4px) - Between tightly coupled items

/* Flexbox Gaps */
gap-6 (24px) - Large gaps in flex containers
gap-4 (16px) - Medium gaps
gap-2 (8px) - Small gaps
gap-1 (4px) - Tight gaps
```

### Border & Shadow Standards

```css
/* Borders */
border-[1px] - Standard borders
border-t-2 - Emphasized top border
border-[#D6D6D6] - Default border color
border-[#F0F0F0] - Subtle border color

/* Border Radius */
rounded-lg (8px) - Cards, buttons
rounded-md (6px) - Medium elements
rounded-full - Circular badges, avatars
rounded-b-md - Bottom-only radius (promoted labels)

/* Shadows */
shadow-[0px_4px_8px_rgba(0,0,0,0.1)] - Standard card shadow
```

---

## Component Guidelines

### 1. Lender Card

**Purpose**: Display lender information with ranking, details, and CTA

#### Structure
```tsx
<LenderCard>
  - Rank Badge (absolute positioned)
  - Promoted Label (conditional, absolute)
  - Logo Area (140px width, centered)
  - Info Section (flexible grow)
    - Title + Verification Icon
    - Tagline (optional)
    - APR Information
    - Feature List (checkmarks)
  - CTA Section (220px width)
    - Score Display + Stars
    - TrustPilot Logo
    - "Get My Rate" Button
    - Review Count + Stars
</LenderCard>
```

#### Visual Specifications
```css
/* Container */
.lender-card {
  position: relative;
  background: #FFFFFF;
  border: 1px solid #D6D6D6;
  border-radius: 8px;
  box-shadow: 0px 4px 8px rgba(0,0,0,0.1);
  padding: 24px;
  display: flex;
  gap: 24px;
}

/* Rank Badge */
.rank-badge {
  position: absolute;
  top: -12px;
  left: -12px;
  width: 32px;
  height: 32px;
  background: #171717;
  color: white;
  border-radius: 50%;
  font-weight: 700;
  font-size: 14px;
  z-index: 10;
}

/* Promoted Label */
.promoted-label {
  position: absolute;
  top: -1px;
  left: 32px;
  background: #E8F5F1;
  color: #0E8806;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 0 0 6px 6px;
  border-top: 2px solid #16CA92;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
```

#### Logo Area
```css
width: 140px (fixed on desktop)
height: 174px
border-right: 1px solid #F0F0F0
padding-right: 16px
display: flex
align-items: center
justify-content: center

/* Logo Text */
font-size: 32px (2rem)
font-weight: 700
```

#### Info Section
```css
/* Title */
.lender-title {
  font-size: 20px;
  font-weight: 700;
  color: #191919;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Verification Icon (green checkmark) */
width: 16px
height: 16px
color: #16CA92

/* Tagline */
font-size: 14px;
font-weight: 600;
color: #191919;
margin-bottom: 12px;

/* APR Text */
font-size: 14px;
color: #4C4C4C;
font-weight: 400 (value is regular weight)

/* Feature List Items */
display: flex
align-items: center
gap: 8px
font-size: 14px
color: #4C4C4C

/* Blue Checkmark Icon */
width: 16px
height: 16px
color: #106197
```

#### CTA Section
```css
width: 220px (fixed on desktop)

/* Score Display */
.score-display {
  font-size: 32px (2rem);
  font-weight: 700;
  color: #191919;
}

/* Star Rating */
.star-container {
  display: flex;
  gap: 0;
}

.star {
  width: 12px;
  height: 12px;
  color: gold; /* Use appropriate star color */
}

/* "Review Score" Label */
font-size: 15px (0.9375rem)
color: #191919
font-weight: 400

/* TrustPilot Logo */
display: flex
align-items: center
gap: 4px
margin-top: 12px

.trustpilot-icon {
  width: 20px;
  height: 20px;
}

.trustpilot-text {
  font-size: 12px;
  font-weight: 600;
  color: #191919;
}
```

#### Get My Rate Button
```css
width: 203px (full width of container)
height: 48px
background: #16CA92
color: white
font-size: 24px
font-weight: 600
border-radius: 4px
border: none
cursor: pointer
transition: background 0.2s ease

&:hover {
  background: #14B584;
}
```

#### Review Count
```css
/* Star Icons (smaller) */
width: 10px
height: 10px
gap: 12px (between stars)

/* Review Text */
font-size: 18px
color: #191919
font-weight: 400
text-align: center
margin-top: 12px
```

#### Responsive Behavior
```css
/* Mobile (< 640px) */
@media (max-width: 640px) {
  .lender-card {
    flex-direction: column;
  }
  
  .logo-area {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid #F0F0F0;
    padding-bottom: 16px;
  }
  
  .cta-section {
    width: 100%;
  }
}
```

---

### 2. Filter Dropdown

**Purpose**: Allow users to filter loan results

#### Structure
```tsx
<FilterDropdown>
  - Icon (left, 20x20)
  - Label Text
  - Dropdown Icon (right, chevron down)
</FilterDropdown>
```

#### Visual Specifications
```css
width: 285px
height: 54px
border: 1px solid #D6D6D6
border-radius: 8px
background: #FFFFFF
padding: 15px 17px
display: flex
align-items: center
justify-content: space-between
cursor: pointer

&:hover {
  border-color: #16CA92;
  background: #F9FFFD;
}

/* Icon (left) */
width: 20px
height: 20px
color: #4C4C4C

/* Label */
font-size: 24px
font-weight: 400
color: #191919
margin-left: 12px

/* Chevron Icon */
width: 16px
height: 16px
color: #4C4C4C
```

#### Filter Options
```
Loan Amount:
- $5,000
- $10,000
- $15,000
- $25,000
- $35,000+

Credit Score:
- Poor (300-579)
- Fair (580-669)
- Good (670-739)
- Excellent (740-850)

Loan Term:
- 1-2 years
- 3-5 years
- 5+ years

APR Range:
- Under 10%
- 10-20%
- 20-30%
- 30%+
```

---

### 3. Calculator Component

**Purpose**: Loan refinance calculator with inputs and results

#### Structure
```tsx
<Calculator>
  <Header>
    - Title (H2)
    - Description
    - Last Updated
  </Header>
  
  <CalculatorBody>
    <InputSection>
      - Current Loan Inputs
      - New Loan Inputs
      - Expandable Options
    </InputSection>
    
    <ResultsSection>
      - New Total Payment (prominent)
      - Comparison Metrics
      - Savings Summary
      - CTA Banner
    </ResultsSection>
  </CalculatorBody>
  
  <Disclaimer />
</Calculator>
```

#### Visual Specifications

**Container**
```css
border: 1px solid #D6D6D6
border-radius: 8px
background: #FFFFFF
box-shadow: 0px 2px 4px rgba(0,0,0,0.08)
overflow: hidden
```

**Header**
```css
padding: 32px
background: #F9FAFB

.title {
  font-size: 42px;
  font-weight: 700;
  color: #191919;
  margin-bottom: 8px;
}

.description {
  font-size: 27px;
  font-weight: 400;
  color: #4C4C4C;
  margin-bottom: 12px;
}

.last-updated {
  font-size: 18px;
  font-weight: 400;
  color: #717182;
}
```

**Input Sections**
```css
/* Section Container */
padding: 17px
border: 1px solid #E5E5E5
border-radius: 8px
background: #FFFFFF

/* Section Title */
font-size: 24px
font-weight: 700
color: #191919
padding: 17px
margin-bottom: 16px

/* Input Group */
padding: 17px
display: flex
align-items: center
gap: 12px

/* Icon */
width: 18.5625px
height: 18.5625px
color: #106197

/* Label */
font-size: 18px
font-weight: 400
color: #191919
margin-bottom: 4px

/* Input Field */
font-size: 21px
font-weight: 400
color: #191919
border: none
border-bottom: 1px solid #E5E5E5
padding: 4px 0
background: transparent

&:focus {
  outline: none;
  border-bottom-color: #16CA92;
}
```

**Results Section**
```css
padding: 17px

/* Main Result */
.new-total-payment {
  font-size: 36px;
  font-weight: 700;
  color: #191919;
  text-align: right;
}

/* Comparison Rows */
.comparison-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #F0F0F0;
}

.comparison-label {
  font-size: 24px;
  font-weight: 400;
  color: #191919;
}

.comparison-value {
  font-size: 24px;
  font-weight: 400;
  color: #191919;
  text-align: right;
}

/* Positive Change (Green) */
.positive-change {
  color: #0E8806;
  font-weight: 600;
}

/* Negative Change (Red) */
.negative-change {
  color: #D4183D;
  font-weight: 600;
}
```

**CTA Banner**
```css
background: #FFF9EB
border: 1px solid #FFE4A3
border-radius: 8px
padding: 17px
display: flex
align-items: center
justify-content: space-between
margin-top: 24px

/* Icon */
width: 40px
height: 40px
color: #F59E0B

/* Title */
font-size: 24px
font-weight: 700
color: #191919

/* Description */
font-size: 21px
font-weight: 400
color: #4C4C4C

/* Button */
background: transparent
border: 2px solid #191919
color: #191919
font-size: 24px
font-weight: 600
padding: 12px 24px
border-radius: 4px

&:hover {
  background: #191919;
  color: white;
}
```

**Disclaimer**
```css
padding: 17px
background: #F9FAFB
border-top: 1px solid #E5E5E5

font-size: 21px
font-weight: 400
color: #717182
text-align: center
line-height: 1.4
```

---

### 4. Button Component

**Purpose**: Primary call-to-action buttons

#### Variants

**Primary (Get My Rate)**
```css
background: #16CA92
color: white
font-size: 24px
font-weight: 600
height: 48px
padding: 12px 24px
border-radius: 4px
border: none
cursor: pointer
width: 100% (in fixed containers) or auto

&:hover {
  background: #14B584;
}

&:active {
  background: #12A378;
}
```

**Secondary (Outlined)**
```css
background: transparent
border: 2px solid #191919
color: #191919
font-size: 24px
font-weight: 600
height: 48px
padding: 12px 24px
border-radius: 4px

&:hover {
  background: #191919;
  color: white;
}
```

**Text Only**
```css
background: transparent
border: none
color: #191919
font-size: 21px
font-weight: 400
text-decoration: underline
cursor: pointer

&:hover {
  color: #16CA92;
}
```

---

### 5. Header Component

**Purpose**: Site navigation and branding

#### Structure
```tsx
<Header>
  <TopBar>
    - Disclaimer Text (centered)
  </TopBar>
  
  <Navigation>
    <Logo />
    <MainNav>
      - Purchase
      - Refinance
      - Best for (dropdown)
      - Reviews
      - Learn
    </MainNav>
    <ContactInfo>
      - Phone Icon + Number
    </ContactInfo>
  </Navigation>
  
  <HeroSection>
    - Last Updated Badge
    - Main Heading (H1)
    - Subheading (H2)
    - Description
    - Advertising Disclosure Link
    - Filter Section
  </HeroSection>
</Header>
```

#### Visual Specifications

**Top Bar**
```css
height: 38px
background: #F9FAFB
border-bottom: 1px solid #E5E5E5
display: flex
align-items: center
justify-content: center

font-size: 21px
font-weight: 400
color: #4C4C4C
text-align: center
padding: 8px 16px
```

**Navigation Bar**
```css
height: 54px
padding: 0 112px
background: white
border-bottom: 1px solid #E5E5E5
display: flex
align-items: center
justify-content: space-between

/* Logo */
.logo {
  height: 24px;
  width: auto;
}

/* Nav Links */
.nav-link {
  font-size: 24px;
  font-weight: 400;
  color: #191919;
  text-decoration: none;
  padding: 0 16px;
  
  &:hover {
    color: #16CA92;
  }
}

/* Active Link */
.nav-link.active {
  color: #0E8806;
  font-weight: 600;
}

/* Phone Number */
.phone {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 21px;
  font-weight: 400;
  color: #191919;
}

.phone-icon {
  width: 10px;
  height: 10px;
}
```

**Hero Section**
```css
padding: 48px 112px
background: linear-gradient(180deg, #F9FFFD 0%, #FFFFFF 100%);

/* Last Updated Badge */
.last-updated {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.clock-icon {
  width: 16px;
  height: 16px;
  color: #717182;
}

.update-label {
  font-size: 21px;
  font-weight: 400;
  color: #4C4C4C;
}

.update-date {
  font-size: 21px;
  font-weight: 600;
  color: #191919;
}

/* Main Heading */
h1 {
  font-size: 48px;
  line-height: 1.1;
  font-weight: 700;
  color: #191919;
  margin-bottom: 8px;
}

/* Highlighted Text in H1 */
.highlight {
  color: #0E8806;
  background: linear-gradient(180deg, transparent 60%, #E8F5F1 60%);
}

/* Subheading */
h2 {
  font-size: 42px;
  line-height: 1.2;
  font-weight: 700;
  color: #191919;
  margin-bottom: 12px;
}

/* Description */
p {
  font-size: 21px;
  line-height: 1.4;
  font-weight: 400;
  color: #4C4C4C;
  max-width: 840px;
  margin-bottom: 24px;
}

/* Advertising Disclosure Link */
.disclosure-link {
  position: absolute;
  top: -12px;
  right: 0;
  font-size: 16px;
  font-weight: 400;
  color: #4C4C4C;
  text-decoration: underline;
  
  &:hover {
    color: #191919;
  }
}
```

**Filter Section**
```css
border: 1px solid #D6D6D6
border-radius: 8px
background: white
padding: 20px
margin-top: 32px

/* Filter Header */
.filter-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

/* Filter Icon + Title */
.filter-title {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 27px;
  font-weight: 700;
  color: #191919;
}

.filter-icon {
  width: 14px;
  height: 15px;
  color: #191919;
}

/* Results Count */
.results-count {
  font-size: 21px;
  font-weight: 400;
  color: #717182;
}

/* Reset Button */
.reset-button {
  font-size: 21px;
  font-weight: 400;
  color: #4C4C4C;
  text-decoration: underline;
  background: none;
  border: none;
  cursor: pointer;
  
  &:hover {
    color: #191919;
  }
}

/* Filter Dropdowns Container */
.filters-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  margin-bottom: 16px;
}

/* Helper Text */
.helper-text {
  font-size: 18px;
  font-weight: 400;
  color: #717182;
}
```

---

### 6. Sidebar Component

**Purpose**: Secondary content, scores, and related articles

#### Structure
```tsx
<Sidebar>
  <PromoCard />
  <ScoreBreakdown />
  <Divider />
  <MustReads />
</Sidebar>
```

#### Visual Specifications

**Container**
```css
width: 306px
position: sticky
top: 32px
```

**Promo Card**
```css
border: 1px solid #D6D6D6
border-radius: 8px
padding: 25px
background: white
margin-bottom: 32px

/* Title */
font-size: 30px
font-weight: 700
color: #191919
line-height: 1.2
margin-bottom: 12px
max-width: 170px

/* Description */
font-size: 21px (approx 35CH)
font-weight: 400
color: #4C4C4C
line-height: 1.4
max-width: 170px

/* Image/Illustration */
width: 70px
height: 80px
position: absolute
right: 25px
top: 36px
```

**Score Breakdown**
```css
/* Section Title */
font-size: 27px
font-weight: 700
color: #191919
margin-bottom: 12px

/* Description */
font-size: 21px
font-weight: 400
color: #4C4C4C
line-height: 1.5
margin-bottom: 24px

/* Score Accordion Items */
.score-item {
  border: 1px solid #E5E5E5;
  border-radius: 4px;
  margin-bottom: 2px;
}

/* Score Header */
.score-header {
  padding: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  background: white;
  
  &:hover {
    background: #F9FAFB;
  }
}

/* Score Icon */
.score-icon {
  width: 20px;
  height: 20px;
  margin-right: 8px;
}

/* Score Label */
.score-label {
  font-size: 21px;
  font-weight: 400;
  color: #191919;
}

/* Chevron Icon */
.chevron {
  width: 8px;
  height: 5px;
  color: #4C4C4C;
  transition: transform 0.2s;
}

.chevron.open {
  transform: rotate(180deg);
}

/* Score Content (Expanded) */
.score-content {
  padding: 0 12px 12px 12px;
  font-size: 18px;
  font-weight: 400;
  color: #4C4C4C;
  line-height: 1.4;
}
```

**Divider**
```css
height: 1px
background: #E5E5E5
margin: 32px 0
```

**Must Reads Section**
```css
/* Section Title */
font-size: 27px
font-weight: 700
color: #191919
margin-bottom: 24px

/* Article Item */
.article-item {
  margin-bottom: 24px;
  padding-bottom: 24px;
  border-bottom: 1px solid #F0F0F0;
  
  &:last-child {
    border-bottom: none;
  }
}

/* Article Link */
.article-link {
  font-size: 21px;
  font-weight: 600;
  color: #191919;
  line-height: 1.3;
  text-decoration: none;
  display: block;
  margin-bottom: 8px;
  
  &:hover {
    color: #16CA92;
  }
}

/* Article Date */
.article-date {
  font-size: 18px;
  font-weight: 400;
  color: #717182;
}

/* View More Link */
.view-more {
  font-size: 21px;
  font-weight: 400;
  color: #191919;
  text-decoration: underline;
  margin-top: 24px;
  
  &:hover {
    color: #16CA92;
  }
}
```

---

## Layout Guidelines

### Main Container
```css
max-width: 1440px
margin: 0 auto
padding: 0 112px (desktop)
padding: 0 16px (mobile)

/* Content Grid */
display: grid
grid-template-columns: 1fr 306px (desktop)
gap: 24px

/* Mobile */
@media (max-width: 1024px) {
  grid-template-columns: 1fr;
}
```

### Section Spacing
```css
/* Between major sections */
margin-bottom: 64px

/* Between components */
margin-bottom: 32px

/* Between related elements */
margin-bottom: 16px
```

### Responsive Breakpoints
```css
/* Mobile First */
Base: 320px - 639px (mobile)
sm: 640px - 767px (large mobile)
md: 768px - 1023px (tablet)
lg: 1024px - 1279px (small desktop)
xl: 1280px+ (large desktop)
```

---

## Interaction Patterns

### Hover States
```css
/* Links */
text-decoration: underline
color: #16CA92

/* Buttons */
background: darken(10%)
transform: translateY(-1px)
box-shadow: 0px 6px 12px rgba(0,0,0,0.15)

/* Cards */
box-shadow: 0px 8px 16px rgba(0,0,0,0.15)
transform: translateY(-2px)
```

### Focus States
```css
/* Inputs */
outline: 2px solid #16CA92
outline-offset: 2px

/* Buttons */
outline: 2px solid #16CA92
outline-offset: 2px
```

### Active States
```css
/* Buttons */
transform: scale(0.98)
```

### Loading States
```css
/* Skeleton Screens */
background: linear-gradient(90deg, #F0F0F0 25%, #E5E5E5 50%, #F0F0F0 75%)
background-size: 200% 100%
animation: shimmer 1.5s infinite
```

---

## Accessibility Guidelines

### ARIA Labels
* All interactive elements must have descriptive aria-labels
* Icon-only buttons require aria-labels
* Form inputs require associated labels

### Keyboard Navigation
* All interactive elements must be keyboard accessible
* Focus indicators must be clearly visible
* Tab order must follow logical flow

### Color Contrast
* Text on white: minimum 4.5:1 ratio
* Large text (24px+): minimum 3:1 ratio
* Interactive elements: minimum 3:1 ratio

### Screen Readers
* Use semantic HTML elements (nav, main, section, article)
* Provide alt text for all images
* Use proper heading hierarchy (h1 → h2 → h3)

---

## Performance Guidelines

### Image Optimization
```typescript
// Use next/image or ImageWithFallback component
<ImageWithFallback
  src="/assets/logo.png"
  alt="Company Logo"
  width={150}
  height={24}
  priority={true} // For above-fold images
/>
```

### Code Splitting
* Lazy load below-fold components
* Use dynamic imports for heavy components (Calculator, Modal)

### Bundle Size
* Keep component files under 350 lines
* Extract reusable utilities to separate files
* Tree-shake unused shadcn/ui components

---

## Data & Content Guidelines

### Number Formatting
```typescript
// APR: X.XX% - XX.XX%
"6.99% - 35.99%"

// Money: $X,XXX.XX
"$10,000.00"

// Loan Term: XX-XXX months
"12-144 months"

// Credit Score: Rating/Rating/Rating
"Poor/Fair/Good/Excellent"
```

### Date Formatting
```typescript
// Full Date: "Month DD, YYYY"
"August 2024"
"July 17, 2025"

// Short Date: "Mon DD"
"Aug 15"
```

### Review Counts
```typescript
// Format: "X,XXX Reviews"
"14,925 Reviews"
"8,336 Reviews"
```

### Score Display
```typescript
// Format: "X.X" (one decimal)
"9.8"
"9.2"
```

---

## Special Cases & Edge Cases

### Empty States
```css
padding: 48px
text-align: center
color: #717182
font-size: 21px

/* Icon */
width: 64px
height: 64px
margin-bottom: 16px
color: #D6D6D6
```

### Error States
```css
border-color: #D4183D
color: #D4183D

/* Error Message */
font-size: 18px
color: #D4183D
margin-top: 4px
```

### Loading States
```css
/* Spinner */
border: 3px solid #F0F0F0
border-top-color: #16CA92
border-radius: 50%
width: 24px
height: 24px
animation: spin 0.8s linear infinite
```

---

## Testing Guidelines

### Visual Regression
* Test all breakpoints (320px, 768px, 1024px, 1440px)
* Test all component states (default, hover, active, disabled)
* Test dark mode (if applicable)

### Accessibility Testing
* Run axe DevTools audit
* Test keyboard navigation
* Test with screen reader (NVDA/JAWS)

### Cross-Browser Testing
* Chrome (latest)
* Firefox (latest)
* Safari (latest)
* Edge (latest)

---

## Notes & Best Practices

### DO's ✅
* Use Tailwind utility classes
* Keep components modular and reusable
* Follow mobile-first responsive design
* Use semantic HTML
* Maintain consistent spacing
* Use lucide-react for all icons
* Extract repeated patterns into components
* Use TypeScript for type safety

### DON'Ts ❌
* Don't use inline styles
* Don't use arbitrary values without reason
* Don't exceed 350 lines per component
* Don't use !important unless absolutely necessary
* Don't nest components more than 3 levels deep
* Don't use custom SVGs (use lucide-react)
* Don't ignore accessibility best practices
* Don't hardcode colors (use Tailwind or CSS variables)

---

## Version History

**v1.0** - December 2025
- Initial guidelines created
- Based on Personal Loan Comparison Landing Page design
- Includes all major components and patterns

---

## Questions & Support

For questions about these guidelines or to suggest improvements:
1. Check existing component examples in `/src/components`
2. Review shadcn/ui documentation
3. Consult Tailwind CSS documentation
4. Refer to Figma design file for visual reference

**Last Updated**: December 3, 2025