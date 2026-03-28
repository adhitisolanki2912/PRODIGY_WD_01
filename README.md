# Interactive Navigation Menu

An elegant and responsive navigation menu built with HTML, CSS, and JavaScript that changes color and style when scrolled or when hovering over menu items. This project demonstrates modern web development practices with a fixed navigation that remains visible across all pages.

![Navigation Menu Demo](https://img.shields.io/badge/Status-Complete-brightgreen)
![License](https://img.shields.io/badge/License-MIT-blue)

## 📋 Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [How It Works](#how-it-works)
- [Customization](#customization)
- [Browser Support](#browser-support)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Core Functionality
- **Scroll Detection**: Navigation menu changes styling when user scrolls past 50px
- **Hover Effects**: Menu items respond with color transitions and animated underlines
- **Fixed Positioning**: Navigation stays visible at the top of the viewport on all pages
- **Smooth Transitions**: CSS3 transitions provide polished animations
- **Responsive Design**: Fully mobile-optimized with adaptive layouts

### Visual Effects
- Dynamic background color changes on scroll
- Color gradients in scrolled state
- Animated underline effects on menu item hover
- Text shadow effects for enhanced visibility
- Subtle item lift animations on hover

### Multi-page Support
- Home page with hero section and features
- About page with project details
- Services page showcasing offerings
- Portfolio page displaying projects
- Contact page with form and information

## 🛠 Technologies Used

| Technology | Version | Purpose |
|-----------|---------|---------|
| **Next.js** | 16.2.0 | React framework for production applications |
| **React** | 19.2.4 | UI library for building components |
| **TypeScript** | 5.7.3 | Type-safe JavaScript |
| **Tailwind CSS** | 4.2.0 | Utility-first CSS framework |
| **CSS3** | Latest | Styling and animations |
| **JavaScript** | ES6+ | Interactivity and event handling |

## 📁 Project Structure

```
interactive-nav/
├── app/
│   ├── layout.tsx          # Root layout with navigation
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── services/
│   │   └── page.tsx        # Services page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   └── contact/
│       └── page.tsx        # Contact page
├── components/
│   ├── NavigationMenu.tsx   # Navigation component (React)
│   └── NavigationMenu.css   # Navigation styles
├── public/                  # Static assets
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── tailwind.config.ts      # Tailwind configuration
└── README.md               # This file
```

## 🚀 Installation & Setup

### Prerequisites
- **Node.js** 18.17 or higher
- **npm**, **pnpm**, or **yarn** package manager

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/interactive-nav.git
cd interactive-nav
```

### Step 2: Install Dependencies
```bash
# Using pnpm (recommended)
pnpm install

# Or using npm
npm install

# Or using yarn
yarn install
```

### Step 3: Run Development Server
```bash
pnpm dev
# or
npm run dev
```

The application will be available at `http://localhost:3000`

### Step 4: Build for Production
```bash
pnpm build
pnpm start
```

## 📖 Usage

### How to Navigate
1. **Open the Application**: Navigate to `http://localhost:3000`
2. **Test Scroll Effects**: Scroll down the page to see the navigation bar change colors
3. **Test Hover Effects**: Hover over menu items to see color changes and underline animations
4. **Navigate Pages**: Use the fixed navigation menu to navigate between different pages

### Menu Items
- **Home** - Landing page with hero section
- **About** - Information about the project
- **Services** - Available services
- **Portfolio** - Showcase of projects
- **Contact** - Contact form and information

## 🔧 How It Works

### Scroll Detection
The navigation menu uses React's `useEffect` hook to detect scroll events:

```typescript
useEffect(() => {
  const handleScroll = () => {
    setIsScrolled(window.scrollY > 50)
  }
  
  window.addEventListener('scroll', handleScroll)
  return () => window.removeEventListener('scroll', handleScroll)
}, [])
```

When the user scrolls past 50px, the `scrolled` class is applied, triggering CSS changes:
- Background color changes to gradient
- Box shadow becomes more prominent
- Text colors shift for better contrast
- Brand name changes color and gains text shadow

### Hover Effects
React state tracks hovered menu items:

```typescript
const [hoveredItem, setHoveredItem] = useState<string | null>(null)
```

When hovering over a menu item, the `hovered` class is applied, triggering:
- Color transitions to accent colors (#00d4ff or #00ff88)
- Animated underline expands from 0% to 100% width
- Item lifts slightly (translateY: -2px)

### CSS Styling Strategy
- **Position**: `position: fixed` keeps navigation at top
- **Z-Index**: `z-index: 1000` ensures it stays above content
- **Transitions**: `transition: all 0.3s ease` for smooth animations
- **Pseudo-elements**: `::after` creates animated underlines
- **Responsive**: Media queries adjust for mobile devices

## 🎨 Customization

### Change Colors
Edit `components/NavigationMenu.css`:

```css
.navbar {
  background-color: #1a1a2e;  /* Change navbar background */
  color: #ffffff;              /* Change text color */
}

.navbar-brand {
  color: #00d4ff;              /* Change brand color */
}

.navbar-link:hover::after {
  background-color: #00d4ff;   /* Change hover underline */
}
```

### Adjust Scroll Threshold
Edit `components/NavigationMenu.tsx`:

```typescript
const handleScroll = () => {
  setIsScrolled(window.scrollY > 50)  // Change 50 to desired pixel value
}
```

### Add Menu Items
Update the `menuItems` array in `NavigationMenu.tsx`:

```typescript
const menuItems = [
  { href: '/', label: 'Home' },
  { href: '/new-page', label: 'New Page' },
  // Add more items here
]
```

### Modify Spacing
Edit `components/NavigationMenu.css`:

```css
.navbar-menu {
  gap: 2rem;  /* Adjust spacing between items */
}

.navbar-container {
  padding: 0 2rem;  /* Adjust horizontal padding */
}
```

## 🌐 Browser Support

| Browser | Status |
|---------|--------|
| Chrome | ✅ Full Support |
| Firefox | ✅ Full Support |
| Safari | ✅ Full Support |
| Edge | ✅ Full Support |
| IE 11 | ❌ Not Supported |

## 📱 Responsive Breakpoints

- **Mobile**: 0px - 767px (single column, adjusted spacing)
- **Tablet**: 768px - 1023px (two columns)
- **Desktop**: 1024px+ (full layout)

## 🤝 Contributing

Contributions are welcome! Here's how to contribute:

1. **Fork the repository**
   ```bash
   git clone https://github.com/yourusername/interactive-nav.git
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the existing code style
   - Add comments for complex logic
   - Update README if needed

4. **Commit your changes**
   ```bash
   git commit -m "Add your descriptive message"
   ```

5. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Describe your changes clearly
   - Reference any related issues

## 📝 Code Standards

- **JavaScript**: ES6+ syntax, no `var` declarations
- **React**: Functional components with hooks
- **TypeScript**: Type all function parameters and returns
- **CSS**: BEM naming convention, comments for sections
- **Commits**: Clear, descriptive commit messages

## 🐛 Troubleshooting

### Navigation not appearing
- Check that `NavigationMenu` is imported in `layout.tsx`
- Verify CSS file is in the same directory as component
- Clear browser cache and refresh

### Scroll effects not working
- Ensure JavaScript is enabled in browser
- Check browser console for errors
- Verify `window.scrollY` is supported (all modern browsers)

### Styling issues
- Clear `.next` cache: `rm -rf .next`
- Restart dev server: `pnpm dev`
- Check Tailwind CSS compilation

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [CSS3 Transitions](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Transitions)
- [Tailwind CSS Guide](https://tailwindcss.com/docs)
- [JavaScript Event Handling](https://developer.mozilla.org/en-US/docs/Web/Events)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

```
MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, and sublicense, and to permit
persons to whom the Software is furnished to do so, subject to the following
conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

## 👨‍💻 Author

Created as an internship project demonstrating modern web development practices.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- React community for best practices
- CSS3 for modern styling capabilities
- All contributors and supporters

---

**Last Updated**: 2024
**Version**: 1.0.0

For questions or support, please open an issue in the repository.
