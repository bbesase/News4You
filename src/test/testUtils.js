import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';

/**
 * Custom render function that wraps components with necessary providers
 * for testing components that depend on Router and AuthContext
 */
export const renderWithProviders = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {component}
      </AuthProvider>
    </BrowserRouter>
  );
};

/**
 * Common test data for form testing
 */
export const testData = {
  validUser: {
    username: 'testuser123',
    email: 'test@example.com',
    password: 'TestPassword123!',
    passwordConfirm: 'TestPassword123!',
  },
  invalidPassword: 'short',
  invalidEmail: 'notanemail',
  shortUsername: 'ab',
};

/**
 * Password validation patterns
 */
export const passwordPatterns = {
  minLength: /^.{8,}$/,
  specialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/,
  validPassword: /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/,
};
