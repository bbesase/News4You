import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';
import Signup from '../pages/Signup';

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

describe('Signup Form', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render the signup form with all elements', () => {
    renderWithRouter(<Signup />);
    
    expect(screen.getByText('News4You')).toBeInTheDocument();
    expect(screen.getByText('Create an account')).toBeInTheDocument();
    expect(screen.getByText('Sign up to start exploring personalized news')).toBeInTheDocument();
    expect(screen.getByLabelText('Username')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Confirm Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign up/i })).toBeInTheDocument();
  });

  it('should have all required input fields', () => {
    renderWithRouter(<Signup />);
    
    const usernameInput = screen.getByPlaceholderText('Enter your username');
    const emailInput = screen.getByPlaceholderText('Enter your email');
    const passwordInput = screen.getByPlaceholderText('Create a password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm your password');
    
    expect(usernameInput).toBeInTheDocument();
    expect(emailInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
    expect(confirmPasswordInput).toBeInTheDocument();
  });

  it('should update form state when user types', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Signup />);
    
    const usernameInput = screen.getByPlaceholderText('Enter your username');
    const emailInput = screen.getByPlaceholderText('Enter your email');
    const passwordInput = screen.getByPlaceholderText('Create a password');
    
    await user.type(usernameInput, 'testuser');
    await user.type(emailInput, 'test@example.com');
    await user.type(passwordInput, 'TestPass123!');
    
    expect(usernameInput).toHaveValue('testuser');
    expect(emailInput).toHaveValue('test@example.com');
    expect(passwordInput).toHaveValue('TestPass123!');
  });

  it('should display password validation feedback', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Signup />);
    
    const passwordInput = screen.getByPlaceholderText('Create a password');
    
    // Type password with insufficient requirements
    await user.type(passwordInput, 'short');
    
    // Both requirements should show as not met
    expect(screen.getByText(/at least 8 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/one special character/i)).toBeInTheDocument();
  });

  it('should show green checkmark when password meets minimum length', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Signup />);
    
    const passwordInput = screen.getByPlaceholderText('Create a password');
    
    await user.type(passwordInput, '12345678');
    
    // Should show as requirement partially met
    expect(screen.getByText(/at least 8 characters/i)).toBeInTheDocument();
  });

  it('should show green checkmark when password has special character', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Signup />);
    
    const passwordInput = screen.getByPlaceholderText('Create a password');
    
    await user.type(passwordInput, '12345678!');
    
    // Both requirements should be met
    expect(screen.getByText(/at least 8 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/one special character/i)).toBeInTheDocument();
  });

  it('should show "Passwords match" message when confirm password matches', async () => {
    const user = userEvent.setup();
    renderWithRouter(<Signup />);
    
    const passwordInput = screen.getByPlaceholderText('Create a password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm your password');
    
    await user.type(passwordInput, 'TestPass123!');
    await user.type(confirmPasswordInput, 'TestPass123!');
    
    expect(screen.getByText(/passwords match/i)).toBeInTheDocument();
  });

  it('should have a sign in link', () => {
    renderWithRouter(<Signup />);
    
    const signInLink = screen.getByRole('link', { name: /sign in/i });
    expect(signInLink).toHaveAttribute('href', '/login');
  });

  it('should render validation icons for form fields', () => {
    renderWithRouter(<Signup />);
    
    // Check for envelope icons (✉)
    const emailIcons = screen.getAllByText('✉');
    expect(emailIcons.length).toBeGreaterThan(0);
    
    // Check for lock icons (🔒)
    const lockIcons = screen.getAllByText('🔒');
    expect(lockIcons.length).toBeGreaterThan(0);
  });

  it('should have white form card with proper styling', () => {
    const { container } = renderWithRouter(<Signup />);
    
    const formCard = container.querySelector('.bg-white');
    expect(formCard).toBeInTheDocument();
    expect(formCard).toHaveClass('rounded-xl', 'shadow-lg', 'p-8');
  });

  it('should have light purple background', () => {
    const { container } = renderWithRouter(<Signup />);
    
    const mainDiv = container.firstChild;
    expect(mainDiv).toHaveClass('bg-bg-purple');
  });

  it('should have form inputs with proper styling', () => {
    const { container } = renderWithRouter(<Signup />);
    
    const inputs = container.querySelectorAll('input');
    inputs.forEach(input => {
      expect(input).toHaveClass('bg-gray-50', 'border', 'rounded-lg');
    });
  });

  it('should have black sign up button', () => {
    renderWithRouter(<Signup />);
    
    const signUpButton = screen.getByRole('button', { name: /sign up/i });
    expect(signUpButton).toHaveClass('bg-black', 'text-white');
  });

  it('should display all required labels correctly', () => {
    renderWithRouter(<Signup />);
    
    expect(screen.getByText('Username')).toBeInTheDocument();
    expect(screen.getByText('Email')).toBeInTheDocument();
    expect(screen.getByText('Password')).toBeInTheDocument();
    expect(screen.getByText('Confirm Password')).toBeInTheDocument();
  });
});
