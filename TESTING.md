# Testing Guide

This project uses **Vitest** and **React Testing Library** for unit testing.

## Installation

All testing dependencies are already installed:
- `vitest` - Fast unit test framework
- `@testing-library/react` - React component testing utilities
- `@testing-library/jest-dom` - Custom Jest matchers

## Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test Button.test.tsx
```

## File Structure

```
src/
├── tests/
│   ├── components/
│   │   ├── Button.test.tsx
│   │   ├── Hero.test.tsx
│   │   └── Navigation.test.tsx
│   ├── test-utils.tsx      # Custom render with providers
│   └── setupTests.ts       # Test setup/configuration
```

## Writing Tests

### Basic Component Test

```typescript
import { render, screen } from '@testing-library/react';
import { Button } from '@mui/material';
import { describe, it, expect } from 'vitest';

describe('Button component', () => {
  it('renders button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText(/click me/i)).toBeInTheDocument();
  });
});
```

### Using Custom Render (with providers)

For components that use ThemeProvider or i18n, use the custom render from test-utils:

```typescript
import { render, screen } from '../test-utils';
import { MyComponent } from '@/components/MyComponent';
import { describe, it, expect } from 'vitest';

describe('MyComponent', () => {
  it('renders with theme context', () => {
    render(<MyComponent />);
    expect(screen.getByText(/some text/i)).toBeInTheDocument();
  });
});
```

### Mocking Functions

```typescript
import { vi } from 'vitest';

const handleClick = vi.fn();
render(<Button onClick={handleClick}>Click</Button>);
button.click();
expect(handleClick).toHaveBeenCalledOnce();
```

## Common Testing Patterns

### Query Elements
```typescript
screen.getByText(/text/i)           // Throws if not found
screen.queryByText(/text/i)         // Returns null if not found
screen.findByText(/text/i)          // Async, waits for element
screen.getByRole('button')          // Find by ARIA role
screen.getAllByRole('button')       // Get all matching elements
```

### Assertions
```typescript
expect(element).toBeInTheDocument()
expect(element).toBeDisabled()
expect(element).toHaveClass('className')
expect(element).toHaveTextContent('text')
expect(fn).toHaveBeenCalledOnce()
expect(fn).toHaveBeenCalledWith(args)
```

### User Interactions
```typescript
button.click()                       // Direct click
element.focus()                      // Focus element
element.blur()                       // Blur element
input.value = 'text'                // Set input value
```

## Testing Best Practices

✅ **DO:**
- Test user behavior, not implementation details
- Use semantic queries (`getByRole`, `getByText`, `getByLabelText`)
- Test accessibility (ARIA roles, semantic HTML)
- Keep tests simple and focused
- Use descriptive test names

❌ **DON'T:**
- Test internal component state
- Use `querySelector` (use screen queries instead)
- Mock everything - test real implementations
- Write tests that are tightly coupled to component structure
- Test third-party libraries

## CI/CD Integration

Add to your GitHub Actions workflow:

```yaml
- name: Run tests
  run: npm test -- --run
```

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Best Practices](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
