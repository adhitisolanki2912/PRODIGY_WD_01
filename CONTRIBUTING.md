# Contributing to Interactive Navigation Menu

Thank you for your interest in contributing to this project! We welcome contributions from everyone. This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on constructive feedback
- Report any violations to the project maintainers

## Getting Started

1. **Fork the Repository**
   - Click the "Fork" button on GitHub
   - Clone your fork locally:
   ```bash
   git clone https://github.com/your-username/interactive-nav.git
   cd interactive-nav
   ```

2. **Set Up Development Environment**
   ```bash
   pnpm install
   pnpm dev
   ```

3. **Create a Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

## Making Changes

### Code Style Guidelines

#### JavaScript/TypeScript
- Use ES6+ syntax
- Use meaningful variable names
- Add comments for complex logic
- No `var` declarations - use `const` or `let`
- Functions should have a single responsibility

Example:
```typescript
// ✅ Good
const handleNavClick = (itemId: string): void => {
  updateActiveMenu(itemId)
  trackEvent('menu_clicked', { id: itemId })
}

// ❌ Avoid
const h = (id) => {
  var a = id
  console.log(a)
}
```

#### CSS
- Use BEM naming convention: `.block__element--modifier`
- Add comments for major sections
- Group related styles
- Use variables for colors and spacing

Example:
```css
/* ✅ Good */
.navbar__link--active {
  color: #00d4ff;
}

/* ❌ Avoid */
.nav-link.active {
  color: #00d4ff;
}
```

#### Comments & Documentation
- Comment on "why", not "what"
- Keep comments up-to-date with code changes
- Use JSDoc for complex functions

### Commit Messages

Follow these guidelines for clear commit messages:

```
[type]([scope]): [subject]

[body]

[footer]
```

**Types:**
- `feat:` A new feature
- `fix:` A bug fix
- `docs:` Documentation only
- `style:` Changes that don't affect code meaning
- `refactor:` Code change without feature/bug changes
- `perf:` Performance improvements
- `test:` Adding or updating tests

**Examples:**
```
feat(nav): add dark mode toggle to navigation menu
fix(scroll): correct scroll detection threshold on mobile
docs: update README with installation steps
style(css): improve hover animation smoothness
```

## Testing Changes

Before submitting a pull request:

1. **Test Locally**
   ```bash
   pnpm dev
   # Open http://localhost:3000
   ```

2. **Check Responsiveness**
   - Test on desktop browsers (Chrome, Firefox, Safari)
   - Test on mobile using DevTools
   - Test on different screen sizes

3. **Verify Functionality**
   - Scroll detection works
   - Hover effects display correctly
   - Navigation links work
   - All pages are accessible

4. **Build for Production**
   ```bash
   pnpm build
   pnpm start
   ```

## Submitting Changes

### Creating a Pull Request

1. **Push Your Changes**
   ```bash
   git push origin feature/your-feature-name
   ```

2. **Create Pull Request on GitHub**
   - Go to your fork on GitHub
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR template

3. **PR Template**
   ```markdown
   ## Description
   Brief description of your changes

   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   - [ ] Documentation update

   ## Related Issues
   Closes #(issue number)

   ## Changes Made
   - List specific changes
   - Keep it concise

   ## Testing
   Describe how you tested:
   - [ ] Tested on desktop
   - [ ] Tested on mobile
   - [ ] Verified scroll effects
   - [ ] Verified hover effects

   ## Screenshots (if applicable)
   Add screenshots or GIFs showing the changes
   ```

### PR Checklist

Before submitting, ensure:
- [ ] Code follows style guidelines
- [ ] Comments added for complex logic
- [ ] Updated README if needed
- [ ] Tested on multiple browsers
- [ ] Responsive design maintained
- [ ] No console errors or warnings
- [ ] Commit messages are descriptive

## Review Process

1. **Automated Checks**
   - Code style verification
   - Build check

2. **Code Review**
   - A maintainer will review your PR
   - We may request changes
   - Discussion happens in comments

3. **Approval**
   - After approval, your PR will be merged

## Common Issues & Solutions

### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
pnpm install

# Try again
pnpm build
```

### Styling Issues
```bash
# Clear Tailwind cache
rm -rf .next
pnpm dev
```

### Type Errors
```bash
# Check TypeScript
npx tsc --noEmit
```

## Adding New Features

### Feature: New Menu Item

1. Update `NavigationMenu.tsx`
2. Create corresponding page in `app/[page]/page.tsx`
3. Add styling if needed
4. Update README with new route

### Feature: New Page

1. Create `app/[page-name]/page.tsx`
2. Add menu item to navigation
3. Style using Tailwind classes
4. Test navigation works

### Feature: Visual Changes

1. Update CSS in `NavigationMenu.css`
2. Test scroll effects work
3. Test hover effects work
4. Test responsive design

## Documentation

When adding features, update:
- **README.md** - Add feature description
- **Code comments** - Explain complex logic
- **Commit messages** - Clear description of changes

## Questions?

- Check existing issues and discussions
- Ask in a new issue with clear details
- Tag with `question` or `help wanted`

## Recognition

Contributors will be:
- Listed in README (with permission)
- Mentioned in release notes
- Credited for their work

Thank you for contributing! 🎉
