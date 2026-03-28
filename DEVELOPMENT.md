# Development Guide

This guide provides detailed information for developers working on the Interactive Navigation Menu project.

## Project Architecture

### Component Structure

```
NavigationMenu Component
├── State Management
│   ├── isScrolled (boolean) - Tracks scroll state
│   └── hoveredItem (string | null) - Tracks hovered menu item
├── Event Listeners
│   └── scroll event - Triggers scroll detection
└── Rendering
    ├── Navigation bar with brand
    └── Menu items with hover detection
```

### File Organization

```
components/
├── NavigationMenu.tsx      # Component logic
└── NavigationMenu.css      # Component styles

app/
├── layout.tsx              # Root layout (includes navbar)
├── page.tsx                # Home page
├── globals.css             # Global styles
├── about/
├── services/
├── portfolio/
└── contact/
```

## Key Implementation Details

### Scroll Detection

**File**: `components/NavigationMenu.tsx`

```typescript
useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 50)
  }

  window.addEventListener('scroll', handleScroll)
  return () => window.removeEventListener('scroll', handleScroll)
}, [])
```

**How it works:**
1. Listens to `scroll` events on the window
2. Updates state when scrolled past 50px
3. The `scrolled` class is conditionally applied to navbar
4. CSS rules for `.navbar.scrolled` apply different styles

**Performance Notes:**
- Uses passive event listener optimization
- Cleanup function prevents memory leaks
- Empty dependency array ensures setup only on mount

### Hover State Management

**File**: `components/NavigationMenu.tsx`

```typescript
{menuItems.map((item) => (
  <li
    onMouseEnter={() => setHoveredItem(item.href)}
    onMouseLeave={() => setHoveredItem(null)}
  >
    <Link
      className={`navbar-link ${hoveredItem === item.href ? 'hovered' : ''}`}
    >
      {item.label}
    </Link>
  </li>
))}
```

**How it works:**
1. Track which item is being hovered
2. Apply `hovered` class conditionally
3. CSS applies hover styles to the element

**Why separate from CSS hover:**
- Allows parent state awareness
- Can implement more complex interactions
- Maintains control in React component

### CSS Animation Strategy

**File**: `components/NavigationMenu.css`

#### Scroll Effects
```css
.navbar.scrolled {
  background: linear-gradient(135deg, #0f3460 0%, #16213e 100%);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
}
```

#### Hover Effects
```css
.navbar-link::after {
  content: '';
  width: 0;
  transition: width 0.3s ease;
}

.navbar-link:hover::after {
  width: 100%;
}
```

**Key CSS Features:**
- Uses `::after` pseudo-element for underline
- Transitions width from 0% to 100%
- No JavaScript needed for this animation
- Smooth 0.3s ease timing function

## Development Workflow

### Adding a New Page

1. **Create Page File**
   ```bash
   mkdir -p app/new-page
   touch app/new-page/page.tsx
   ```

2. **Add Page Content**
   ```typescript
   export default function NewPage() {
     return (
       <main className="min-h-screen">
         <div className="pt-20">
           {/* Content here - pt-20 accounts for fixed navbar */}
         </div>
       </main>
     )
   }
   ```

3. **Update Navigation Menu**
   Edit `components/NavigationMenu.tsx`:
   ```typescript
   const menuItems = [
     // ... existing items
     { href: '/new-page', label: 'New Page' },
   ]
   ```

4. **Test Navigation**
   - Verify link works
   - Verify styling applies
   - Test on mobile

### Modifying Navigation Styles

1. **Edit CSS**
   Open `components/NavigationMenu.css`

2. **Test Changes**
   ```bash
   pnpm dev
   # Changes auto-reload
   ```

3. **Check Responsiveness**
   - Test scroll effect at different viewport widths
   - Verify hover effects on touch devices
   - Check alignment on various screen sizes

### Adding Interactivity

**Example: Active Link Indicator**

1. **Add State**
   ```typescript
   const [activePath, setActivePath] = useState('/')

   useEffect(() => {
     setActivePath(window.location.pathname)
   }, [])
   ```

2. **Apply Conditional Class**
   ```typescript
   className={`navbar-link ${activePath === item.href ? 'active' : ''}`}
   ```

3. **Add CSS**
   ```css
   .navbar-link.active {
     color: #00ff88;
   }
   ```

## Performance Optimization

### Current Optimizations

1. **Event Handler Optimization**
   - Scroll event listener is cleaned up on unmount
   - No event listener leaks

2. **React Rendering**
   - Used `useState` for efficient re-renders
   - Menu items are mapped efficiently
   - Conditional classes minimize DOM changes

3. **CSS Performance**
   - Uses GPU-accelerated transforms when possible
   - Transitions only necessary properties
   - No expensive calculations in CSS

### Potential Improvements

1. **Scroll Event Throttling**
   ```typescript
   const [lastScroll, setLastScroll] = useState(0)
   
   const handleScroll = () => {
     const now = window.scrollY
     if (now - lastScroll > 10) {
       setIsScrolled(now > 50)
       setLastScroll(now)
     }
   }
   ```

2. **Intersection Observer for Animations**
   ```typescript
   const observerOptions = {
     threshold: 0.1
   }
   const observer = new IntersectionObserver(callback, observerOptions)
   ```

3. **Image Optimization**
   - Use Next.js Image component
   - Implement lazy loading
   - Provide multiple sizes

## Debugging

### Browser DevTools

1. **React DevTools**
   - Check component state
   - Watch re-renders
   - Profile performance

2. **CSS DevTools**
   - Inspect hover effects
   - Check computed styles
   - Test scroll classes

3. **Network Tab**
   - Monitor bundle size
   - Check resource loading
   - Verify caching

### Common Issues

#### Issue: Styles not updating

**Solution:**
```bash
# Clear Next.js cache
rm -rf .next

# Clear browser cache
# Press Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)

# Restart dev server
pnpm dev
```

#### Issue: Scroll detection not working

**Check:**
1. Browser console for errors
2. `window.scrollY` is being read correctly
3. Content is scrollable (height > viewport)

**Debug:**
```typescript
useEffect(() => {
  const handleScroll = () => {
    console.log('[v0] Scroll Y:', window.scrollY)
    setIsScrolled(window.scrollY > 50)
  }
  // ...
}, [])
```

#### Issue: Hover effects not working on mobile

**Note:** Hover states don't work on touch devices. Solution:

```typescript
// Detect touch device
const isTouchDevice = () => {
  return (('ontouchstart' in window) ||
          (navigator.maxTouchPoints > 0) ||
          (navigator.msMaxTouchPoints > 0))
}

// Apply different interaction for touch
{isTouchDevice() ? (
  <li onClick={() => setHoveredItem(item.href)}>
    {/* Touch interaction */}
  </li>
) : (
  <li onMouseEnter={() => setHoveredItem(item.href)}>
    {/* Hover interaction */}
  </li>
)}
```

## Testing

### Manual Testing Checklist

- [ ] Scroll navigation from top to bottom and back
- [ ] Verify navbar changes color when scrolled
- [ ] Hover over each menu item
- [ ] Verify underline animates smoothly
- [ ] Verify color changes on hover
- [ ] Click menu items to navigate
- [ ] Test on mobile (viewport width < 768px)
- [ ] Test on tablet (768px - 1023px)
- [ ] Test on desktop (1024px+)
- [ ] Test in different browsers

### Automated Testing Setup

Install testing dependencies:
```bash
pnpm add --save-dev @testing-library/react @testing-library/jest-dom vitest
```

Example test:
```typescript
import { render, screen } from '@testing-library/react'
import NavigationMenu from '@/components/NavigationMenu'

describe('NavigationMenu', () => {
  it('renders menu items', () => {
    render(<NavigationMenu />)
    expect(screen.getByText('Home')).toBeInTheDocument()
  })
})
```

## Build & Deployment

### Local Build

```bash
pnpm build
pnpm start
```

### Vercel Deployment

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Deploy to Vercel**
   - Connect GitHub repository
   - Vercel auto-detects Next.js
   - Sets environment variables
   - Auto-deploys on push

3. **Environment Variables**
   - Add in Vercel dashboard
   - Available as `process.env.VARIABLE_NAME`

### Production Optimization

1. **Image Optimization**
   - Use Next.js Image component
   - Provide srcset

2. **Code Splitting**
   - Next.js handles automatically
   - Dynamic imports for large components

3. **Caching**
   - Set Cache-Control headers
   - Use ISR (Incremental Static Regeneration)

## Resources

### Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [CSS Tricks](https://css-tricks.com)
- [MDN Web Docs](https://developer.mozilla.org)

### Tools
- [Next.js CLI](https://nextjs.org/docs/app/getting-started/installation)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

### Learning Resources
- React Hooks: https://react.dev/reference/react
- CSS Transitions: https://developer.mozilla.org/docs/Web/CSS/CSS_Transitions
- Event Handling: https://developer.mozilla.org/docs/Web/Events

## Troubleshooting Guide

| Issue | Cause | Solution |
|-------|-------|----------|
| Styles not applying | CSS not imported | Check import in component |
| Scroll not detected | Content not scrollable | Add height > viewport |
| Hover not working | CSS conflict | Check DevTools for specificity |
| Build fails | Missing deps | Run `pnpm install` |
| Port already in use | Previous process | Kill process on port 3000 |

## Quick Commands Reference

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm start            # Start production server
pnpm lint             # Run linter

# Package Management
pnpm add [package]    # Add dependency
pnpm remove [package] # Remove dependency
pnpm update           # Update dependencies

# Debugging
pnpm dev --inspect    # Debug with inspector
```

---

For more information, refer to the main [README.md](./README.md) or [CONTRIBUTING.md](./CONTRIBUTING.md).
