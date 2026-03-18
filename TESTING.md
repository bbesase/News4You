# Testing Guide

This project uses **Vitest** and **React Testing Library** for unit testing React components.

## Setup

Testing dependencies have been installed:
- `vitest` - Fast unit test framework (Vite-native)
- `@testing-library/react` - React component testing utilities
- `@testing-library/jest-dom` - Custom Jest matchers for DOM assertions
- `@testing-library/user-event` - User interaction simulation
- `jsdom` - DOM implementation for Node.js

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm test -- --watch
```

### Run tests with UI
```bash
npm test:ui
```

### Run specific test file
```bash
npm test -- Login.test.jsx
```

### Generate coverage report
```bash
npm test:coverage
```

## Test Files

### `src/pages/Login.test.jsx`
Tests for the Login form component, including:
- ✅ Form rendering with all elements (heading, inputs, button)
- ✅ Email and password input field types
- ✅ User input handling and state updates
- ✅ Form validation icons (✉ and 🔒)
- ✅ Sign up navigation link
- ✅ Styling validation (background color, card styling, input styling)
- ✅ Error message display

### `src/pages/Signup.test.jsx`
Tests for the Signup form component, including:
- ✅ Form rendering with all fields (username, email, password, confirm password)
- ✅ User input handling across multiple fields
- ✅ Password validation feedback (8+ chars, 1+ special character)
- ✅ Real-time validation indicator display
- ✅ Password match confirmation message
- ✅ Sign in navigation link
- ✅ Form styling and button appearance
- ✅ All label rendering

## Test Structure

Each test file follows this pattern:

```javascript
import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('Component Name', () => {
  beforeEach(() => {
    // Setup before each test
  });

  it('should do something', () => {
    // Test implementation
  });
});
```

## Testing Best Practices Used

1. **Query by semantic role** - Uses `screen.getByRole()` for better accessibility
2. **Query by label text** - Uses `screen.getByLabelText()` to find form inputs
3. **User event simulation** - Uses `userEvent` instead of `fireEvent` for realistic interactions
4. **Provider wrapping** - Custom `renderWithProviders()` for Router and AuthContext
5. **Cleanup** - Automatic cleanup after each test

## Common Testing Patterns

### Testing form input
```javascript
const user = userEvent.setup();
const input = screen.getByPlaceholderText('Enter your email');
await user.type(input, 'test@example.com');
expect(input).toHaveValue('test@example.com');
```

### Testing visibility
```javascript
expect(screen.getByText('Welcome back')).toBeInTheDocument();
expect(screen.queryByRole('alert')).not.toBeInTheDocument();
```

### Testing styling
```javascript
const input = screen.getByPlaceholderText('Enter your email');
expect(input).toHaveClass('bg-gray-50', 'rounded-lg');
```

## Extending Tests

To add more tests:

1. Create a new test file: `ComponentName.test.jsx`
2. Import testing utilities and your component
3. Use the custom `renderWithProviders` function
4. Write descriptive test cases with clear assertions

## Mocking

Currently, axios is mocked globally. To mock specific API responses:

```javascript
import { vi } from 'vitest';
import axios from 'axios';

vi.mock('axios');

// In your test:
axios.post.mockResolvedValue({ data: { /* response */ } });
```

## Configuration Files

- **`vitest.config.js`** - Vitest configuration with jsdom environment and setup files
- **`src/test/setup.js`** - Test environment setup and global mocks
- **`src/test/testUtils.js`** - Reusable test utilities and test data

## Continuous Integration

These tests can be integrated into CI/CD pipelines by running:
```bash
npm test -- --run
```

This will run tests once and exit (no watch mode), suitable for GitHub Actions, GitLab CI, etc.
