# Verba Design System - Usage Guide

Complete design system extracted from the modern blog platform. Use these files to maintain consistent styling across your projects.

---

## 📦 What's Included

### 1. **design-system.css** - Complete CSS Framework
- CSS variables for colors, typography, spacing
- Animations and keyframes
- Utility classes (buttons, cards, inputs, badges, etc.)
- Layout utilities (grid, stack, flexbox)
- Background effects (glass, gradients, noise)
- Responsive utilities

### 2. **design-components.jsx** - React Component Library
- Pre-built React components with full styling
- Interactive states and animations built-in
- Customizable via props
- TypeScript-ready (add your own types)

### 3. **design-tokens.js** - Design Configuration
- JavaScript object with all design values
- Theme generator functions
- Helper utilities
- Easy to customize and extend

---

## 🚀 Quick Start

### Option 1: Use the Complete CSS File

```html
<!-- In your HTML or index.html -->
<link rel="stylesheet" href="design-system.css">
```

```jsx
// In React
import './design-system.css';

function App() {
  return (
    <div className="container">
      <div className="card fade-up">
        <h1 className="text-display-lg">Hello World</h1>
        <p className="text-muted">Beautiful design system</p>
        <button className="btn btn-primary">Get Started</button>
      </div>
    </div>
  );
}
```

### Option 2: Use React Components

```jsx
import { Button, Card, Input, Badge, Avatar } from './design-components';

function App() {
  return (
    <Card hoverable>
      <h1>Welcome</h1>
      <Input placeholder="Enter your email" />
      <Button variant="primary">
        Subscribe
      </Button>
      <Badge variant="accent">NEW</Badge>
    </Card>
  );
}
```

### Option 3: Use Design Tokens Only

```jsx
import { designTokens, generateCSSVariables } from './design-tokens';

// Inject CSS variables into your app
const root = document.documentElement;
root.style.cssText = generateCSSVariables('dark');

// Or use tokens directly in styled-components, emotion, etc.
const Button = styled.button`
  background: ${designTokens.colors.dark.accent};
  padding: ${designTokens.spacing.md};
  border-radius: ${designTokens.radius.full};
`;
```

---

## 🎨 Design Philosophy

### Color Palette
- **Gold Accent** (`#e8c547`) - Primary actions, highlights
- **Purple** (`#7c6fff`) - Secondary accent, creative elements
- **Red/Coral** (`#ff6b6b`) - Alerts, important markers
- **Teal** (`#4ecdc4`) - Cool accents, data viz
- **Green** (`#a8ff78`) - Success, growth

### Typography
- **Playfair Display** - Headlines, hero text, dramatic moments
- **DM Sans** - Body copy, UI text, clean and modern
- **DM Mono** - Code, labels, technical details

### Animation Principles
- **Fade Up** - Primary entrance animation (0.6s smooth)
- **Slide In** - Secondary entrance from left/right
- **Float** - Subtle continuous motion for visual interest
- **Pulse Ring** - Live indicators, attention grabbers
- **Hover Lift** - Interactive elements rise on hover

---

## 📚 Component Reference

### Button
```jsx
<Button variant="primary" size="md" icon={<Icon />} iconPosition="right">
  Click Me
</Button>

// Variants: primary, secondary, ghost, outline
// Sizes: sm, md, lg
```

### Card
```jsx
<Card hoverable className="custom-class" style={{ maxWidth: 400 }}>
  Content goes here
</Card>

// hoverable: enables hover lift animation
```

### Input
```jsx
<Input 
  placeholder="Search..." 
  icon={<SearchIcon />}
  iconPosition="left"
  onChange={(e) => console.log(e.target.value)}
/>
```

### Badge
```jsx
<Badge variant="accent">NEW</Badge>

// Variants: accent, accent2, accent3, accent4, accent5
```

### Tag (Filter/Category)
```jsx
<Tag active={activeTag === 'design'} onClick={() => setActive('design')}>
  Design
</Tag>
```

### Avatar
```jsx
<Avatar initials="JD" size="md" color="#7c6fff" />
<Avatar image="/path/to/image.jpg" size="lg" />

// Sizes: sm, md, lg
```

### LiveDot
```jsx
<LiveDot label="LIVE" />
```

### GlassContainer
```jsx
<GlassContainer>
  Frosted glass effect background
</GlassContainer>
```

### StatDisplay
```jsx
<StatDisplay label="Total Users" value="24,891" icon="👥" />
```

### Grid & Stack Layouts
```jsx
<Grid columns={3} gap="var(--space-lg)">
  <Card>Item 1</Card>
  <Card>Item 2</Card>
  <Card>Item 3</Card>
</Grid>

<Stack direction="column" gap="var(--space-md)" align="center">
  <h1>Heading</h1>
  <p>Paragraph</p>
  <Button>CTA</Button>
</Stack>
```

---

## 🎯 CSS Utility Classes

### Layout
```html
<div class="container">       <!-- Max-width 1400px, auto margins -->
<div class="stack stack-md">  <!-- Vertical flex with medium gap -->
<div class="row row-lg">      <!-- Horizontal flex with large gap -->
<div class="grid grid-3 grid-gap-md">  <!-- 3-column grid -->
```

### Typography
```html
<h1 class="text-display-lg">Large Display</h1>
<h2 class="text-display-md">Medium Display</h2>
<span class="text-mono">LABEL TEXT</span>
<p class="text-muted">Muted paragraph</p>
```

### Animations
```html
<div class="fade-up">Fades up on load</div>
<div class="fade-up delay-2">Fades up with 0.2s delay</div>
<div class="slide-in delay-1">Slides in from left</div>
<div class="float">Floats continuously</div>
```

### Components
```html
<button class="btn btn-primary">Primary Button</button>
<button class="btn btn-ghost">Ghost Button</button>
<input class="input" placeholder="Type here">
<span class="badge badge-accent">NEW</span>
<div class="card">Card content</div>
```

### Effects
```html
<div class="glass">Frosted glass background</div>
<div class="bg-gradient-mesh">Gradient mesh background</div>
<div class="noise-overlay">Subtle noise texture</div>
<div class="grid-overlay">Grid pattern overlay</div>
<div class="glow-accent">Glowing accent</div>
```

### Hover Effects
```html
<div class="hover-lift">Lifts on hover</div>
<div class="hover-glow">Glows on hover</div>
<div class="hover-scale">Scales on hover</div>
```

---

## 🎨 Customization

### Changing Colors
```css
:root {
  --accent: #your-color;
  --accent2: #another-color;
  --bg: #your-background;
}
```

### Adding Custom Animations
```css
@keyframes myAnimation {
  from { opacity: 0; }
  to { opacity: 1; }
}

.my-element {
  animation: myAnimation 0.5s ease;
}
```

### Extending Components
```jsx
import { Button } from './design-components';

function CustomButton(props) {
  return (
    <Button 
      {...props}
      style={{ 
        ...props.style, 
        textTransform: 'uppercase' 
      }}
    />
  );
}
```

---

## 📱 Responsive Design

The design system includes mobile-first responsive utilities:

```css
/* Grids stack on mobile */
@media (max-width: 768px) {
  .grid-2, .grid-3, .grid-4 {
    grid-template-columns: 1fr;
  }
}
```

**Breakpoints:**
- `xs`: 480px
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## 🌓 Dark/Light Theme Toggle

### Using CSS
```jsx
// Toggle theme
document.documentElement.setAttribute('data-theme', 'light');
document.documentElement.setAttribute('data-theme', 'dark');
```

### Using Design Tokens
```jsx
import { generateCSSVariables } from './design-tokens';

function toggleTheme(theme) {
  const root = document.documentElement;
  root.style.cssText = generateCSSVariables(theme);
}
```

---

## 💡 Best Practices

1. **Use CSS Variables** - They enable easy theming and consistency
2. **Combine Utilities** - Mix and match classes for complex layouts
3. **Animate Sparingly** - One well-placed animation > many scattered ones
4. **Maintain Hierarchy** - Use the typography scale consistently
5. **Test Responsiveness** - Always check mobile viewports
6. **Accessibility** - Ensure sufficient color contrast
7. **Performance** - Use `will-change` sparingly, prefer CSS transforms

---

## 🔧 Integration Examples

### With Tailwind CSS
```jsx
// Use design system alongside Tailwind
<div className="card p-4">  <!-- design-system.css -->
  <div className="flex items-center gap-4">  <!-- Tailwind -->
    <Avatar initials="AK" />  <!-- React component -->
  </div>
</div>
```

### With Styled Components
```jsx
import styled from 'styled-components';
import { designTokens } from './design-tokens';

const StyledCard = styled.div`
  background: ${designTokens.colors.dark.surface};
  border: 1px solid ${designTokens.colors.dark.border};
  border-radius: ${designTokens.radius.lg};
  padding: ${designTokens.spacing.lg};
`;
```

### With CSS Modules
```css
/* styles.module.css */
.myComponent {
  composes: card from './design-system.css';
  max-width: 600px;
}
```

---

## 🎭 Example Projects

### Simple Landing Page
```jsx
import './design-system.css';
import { Button, Badge, AnimatedContainer } from './design-components';

function Landing() {
  return (
    <div className="container" style={{ paddingTop: '120px' }}>
      <AnimatedContainer animation="fadeUp">
        <Badge variant="accent">BETA</Badge>
        <h1 className="text-display-lg" style={{ margin: '24px 0' }}>
          Welcome to the Future
        </h1>
        <p className="text-muted" style={{ marginBottom: '32px' }}>
          Beautiful design, simple implementation
        </p>
        <Button variant="primary" size="lg">
          Get Started
        </Button>
      </AnimatedContainer>
    </div>
  );
}
```

### Dashboard Layout
```jsx
<div className="container">
  <div className="grid grid-3 grid-gap-lg">
    <Card className="fade-up">
      <StatDisplay label="Users" value="24.8k" />
    </Card>
    <Card className="fade-up delay-1">
      <StatDisplay label="Revenue" value="$142k" />
    </Card>
    <Card className="fade-up delay-2">
      <StatDisplay label="Growth" value="+23%" />
    </Card>
  </div>
</div>
```

---

## 📄 License

This design system is extracted from the Verba blog platform project. Free to use and customize for your projects.

---

## 🤝 Support

For questions or customization help, refer to the source files:
- `design-system.css` - Full documentation in comments
- `design-components.jsx` - Component implementation details
- `design-tokens.js` - Token configuration and helpers

**Happy building! 🚀**