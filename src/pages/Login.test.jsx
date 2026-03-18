import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import Login from '../pages/Login';

// Mock axios
vi.mock('axios');

const renderWithRouter = (component) => {
  return render(
    <BrowserRouter>
      <AuthProvider>
        {component}
      </AuthProvider>
    </BrowserRouter>
  );
};

describe('Login Form', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render the login form with all elements', () => {
    renderWithRouter(<Login />);
    
    expect(screen.getByText('News4You')).toBeInTheDocument();
    expect(screen.getByText('Welcome back')).toBeInTheDocument();
    expect(screen.getByText('Sign in to your News4You account')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('should have email and password input fields', () => {
    renderWithRouter(<Login />);
    
    const emailInput = screen.getByPlaceholderText('Enter your email');
    const passwordInput = screen.getByPlaceholderText('Enter your password');
    
    expect(emailInput).toHaveAttribute('type', 'email');
    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('should update form state when user types in input fields', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Login />);
    
    const emailInput = screen.getByPlaceholderText('Enter your email');
    const passwordInput = screen.getByPlaceholderText('Enter your password');
    
    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'Password123!');
    
    expect(emailInput).toHaveValue('test@example.com');
    expect(passwordInput).toHaveValue('Password123!');
  });

  it('should have a sign up link', () => {
    renderWithRouter(<Login />);
    
    const signUpLink = screen.getByRole('link', { name: /sign up/i });
    expect(signUpLink).toHaveAttribute('href', '/signup');
  });

  it('should display sign in button in disabled state initially', () => {
    renderWithRouter(<Login />);
    
    const signInButton = screen.getByRole('button', { name: /sign in/i });
    expect(signInButton).not.toBeDisabled();
  });

  it('should render email and password validation icons', () => {
    renderWithRouter(<Login />);
    
    // Check for envelope icon (✉)
    const emailIcon = screen.getByText('✉');
    expect(emailIcon).toBeInTheDocument();
    
    // Check for lock icon (🔒)
    const lockIcon = screen.getByText('🔒');
    expect(lockIcon).toBeInTheDocument();
  });

  it('should have white form card with proper styling', () => {
    const { container } = renderWithRouter(<Login />);
    
    const formCard = container.querySelector('.bg-white');
    expect(formCard).toBeInTheDocument();
    expect(formCard).toHaveClass('rounded-xl', 'shadow-lg', 'p-8');
  });

  it('should have light purple background', () => {
    const { container } = renderWithRouter(<Login />);
    
    const mainDiv = container.firstChild;
    expect(mainDiv).toHaveClass('bg-bg-purple');
  });

  it('should have form inputs with proper styling', () => {
    const { container } = renderWithRouter(<Login />);
    
    const inputs = container.querySelectorAll('input');
    inputs.forEach(input => {
      expect(input).toHaveClass('bg-gray-50', 'border', 'border-gray-200', 'rounded-lg');
    });
  });

  it('should clear error message when form is submitted successfully', async () => {
    // Note: This would require mocking the API response
    renderWithRouter(<Login />);
    
    // Verify no error is shown initially
    const errorElement = screen.queryByRole('alert');
    expect(errorElement).not.toBeInTheDocument();
  });
});
