import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ChangePassword from './ChangePassword';
import axios from 'axios';

// Mock axios
vi.mock('axios');

// Mock useAuth hook
vi.mock('../context/AuthContext', () => ({
  useAuth: vi.fn(() => ({
    changePassword: vi.fn()
  }))
}));

import { useAuth } from '../context/AuthContext';

describe('ChangePassword Modal', () => {
  let mockOnClose;

  beforeEach(() => {
    vi.clearAllMocks();
    mockOnClose = vi.fn();
  });

  it('should render the modal with all form elements', () => {
    render(<ChangePassword onClose={mockOnClose} />);

    expect(screen.getByText('Change Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Current Password')).toBeInTheDocument();
    expect(screen.getByLabelText('New Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Confirm New Password')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /change password/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
  });

  it('should have input fields with correct types', () => {
    render(<ChangePassword onClose={mockOnClose} />);

    const currentPasswordInput = screen.getByPlaceholderText('Enter current password');
    const newPasswordInput = screen.getByPlaceholderText('Enter new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm new password');

    expect(currentPasswordInput).toHaveAttribute('type', 'password');
    expect(newPasswordInput).toHaveAttribute('type', 'password');
    expect(confirmPasswordInput).toHaveAttribute('type', 'password');
  });

  it('should update form state when user types in input fields', async () => {
    const user = userEvent.setup();
    render(<ChangePassword onClose={mockOnClose} />);

    const currentPasswordInput = screen.getByPlaceholderText('Enter current password');
    const newPasswordInput = screen.getByPlaceholderText('Enter new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm new password');

    await user.type(currentPasswordInput, 'OldPassword123!');
    await user.type(newPasswordInput, 'NewPassword456!');
    await user.type(confirmPasswordInput, 'NewPassword456!');

    expect(currentPasswordInput).toHaveValue('OldPassword123!');
    expect(newPasswordInput).toHaveValue('NewPassword456!');
    expect(confirmPasswordInput).toHaveValue('NewPassword456!');
  });

  it('should display password validation indicators for new password', async () => {
    const user = userEvent.setup();
    render(<ChangePassword onClose={mockOnClose} />);

    const newPasswordInput = screen.getByPlaceholderText('Enter new password');

    // Initially no validation indicators
    expect(screen.queryByText(/at least 8 characters/i)).not.toBeInTheDocument();

    // Type only 5 characters
    await user.type(newPasswordInput, 'test');
    expect(screen.getByText(/at least 8 characters/i)).toBeInTheDocument();
    expect(screen.getByText(/one special character/i)).toBeInTheDocument();

    // Clear and type valid password
    await user.clear(newPasswordInput);
    await user.type(newPasswordInput, 'ValidPass123!');

    // Check for validation success indicators
    const checkmarks = screen.getAllByText('✓');
    expect(checkmarks.length).toBeGreaterThan(0);
  });

  it('should show password match feedback', async () => {
    const user = userEvent.setup();
    render(<ChangePassword onClose={mockOnClose} />);

    const newPasswordInput = screen.getByPlaceholderText('Enter new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm new password');

    await user.type(newPasswordInput, 'ValidPass123!');
    await user.type(confirmPasswordInput, 'ValidPass123!');

    expect(screen.getByText(/passwords match/i)).toBeInTheDocument();
  });

  it('should display error when passwords do not match', async () => {
    const user = userEvent.setup();
    render(<ChangePassword onClose={mockOnClose} />);

    const newPasswordInput = screen.getByPlaceholderText('Enter new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm new password');
    const submitButton = screen.getByRole('button', { name: /change password/i });

    await user.type(newPasswordInput, 'ValidPass123!');
    await user.type(confirmPasswordInput, 'DifferentPass456!');
    await user.click(submitButton);

    expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();
  });

  it('should display error for missing current password', async () => {
    const user = userEvent.setup();
    render(<ChangePassword onClose={mockOnClose} />);

    const newPasswordInput = screen.getByPlaceholderText('Enter new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm new password');
    const submitButton = screen.getByRole('button', { name: /change password/i });

    await user.type(newPasswordInput, 'ValidPass123!');
    await user.type(confirmPasswordInput, 'ValidPass123!');
    await user.click(submitButton);

    expect(screen.getByText(/current password is required/i)).toBeInTheDocument();
  });

  it('should display error when new password is missing', async () => {
    const user = userEvent.setup();
    render(<ChangePassword onClose={mockOnClose} />);

    const currentPasswordInput = screen.getByPlaceholderText('Enter current password');
    const submitButton = screen.getByRole('button', { name: /change password/i });

    await user.type(currentPasswordInput, 'OldPassword123!');
    await user.click(submitButton);

    expect(screen.getByText(/new password is required/i)).toBeInTheDocument();
  });

  it('should display error when new password lacks special character', async () => {
    const user = userEvent.setup();
    render(<ChangePassword onClose={mockOnClose} />);

    const currentPasswordInput = screen.getByPlaceholderText('Enter current password');
    const newPasswordInput = screen.getByPlaceholderText('Enter new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm new password');
    const submitButton = screen.getByRole('button', { name: /change password/i });

    await user.type(currentPasswordInput, 'OldPassword123!');
    await user.type(newPasswordInput, 'NoSpecialChar');
    await user.type(confirmPasswordInput, 'NoSpecialChar');
    await user.click(submitButton);

    expect(screen.getByText(/must be 8\+ characters with at least one special character/i)).toBeInTheDocument();
  });

  it('should display error when new password is same as current', async () => {
    const user = userEvent.setup();
    render(<ChangePassword onClose={mockOnClose} />);

    const currentPasswordInput = screen.getByPlaceholderText('Enter current password');
    const newPasswordInput = screen.getByPlaceholderText('Enter new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm new password');
    const submitButton = screen.getByRole('button', { name: /change password/i });

    const samePassword = 'SamePassword123!';
    await user.type(currentPasswordInput, samePassword);
    await user.type(newPasswordInput, samePassword);
    await user.type(confirmPasswordInput, samePassword);
    await user.click(submitButton);

    expect(screen.getByText(/new password must be different from current password/i)).toBeInTheDocument();
  });

  it('should call onClose when cancel button is clicked', async () => {
    const user = userEvent.setup();
    render(<ChangePassword onClose={mockOnClose} />);

    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await user.click(cancelButton);

    expect(mockOnClose).toHaveBeenCalled();
  });

  it('should render lock icons for password fields', () => {
    render(<ChangePassword onClose={mockOnClose} />);

    const lockIcons = screen.getAllByText('🔒');
    expect(lockIcons.length).toBe(3); // Current, new, and confirm password fields
  });

  it('should have white modal card with shadow', () => {
    const { container } = render(<ChangePassword onClose={mockOnClose} />);

    const modalCard = container.querySelector('.bg-white');
    expect(modalCard).toBeInTheDocument();
    expect(modalCard).toHaveClass('rounded-xl', 'shadow-lg');
  });

  it('should have dark semi-transparent backdrop', () => {
    const { container } = render(<ChangePassword onClose={mockOnClose} />);

    const backdrop = container.querySelector('.bg-black');
    expect(backdrop).toBeInTheDocument();
    expect(backdrop).toHaveClass('bg-opacity-50');
  });

  it('should disable submit button initially', () => {
    render(<ChangePassword onClose={mockOnClose} />);

    const submitButton = screen.getByRole('button', { name: /change password/i });
    expect(submitButton).toBeDisabled();
  });

  it('should show loading state when submitting', async () => {
    const user = userEvent.setup();
    const mockChangePassword = vi.fn(() =>
      new Promise(resolve => setTimeout(() => resolve({ success: true, message: 'Password changed' }), 100))
    );

    useAuth.mockReturnValue({
      changePassword: mockChangePassword
    });

    render(<ChangePassword onClose={mockOnClose} />);

    const currentPasswordInput = screen.getByPlaceholderText('Enter current password');
    const newPasswordInput = screen.getByPlaceholderText('Enter new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm new password');
    const submitButton = screen.getByRole('button', { name: /change password/i });

    await user.type(currentPasswordInput, 'OldPassword123!');
    await user.type(newPasswordInput, 'NewPassword456!');
    await user.type(confirmPasswordInput, 'NewPassword456!');
    await user.click(submitButton);

    // Wait for the loading state
    await waitFor(() => {
      expect(screen.getByRole('button', { name: /changing/i })).toBeInTheDocument();
    });
  });

  it('should clear form fields on successful password change', async () => {
    const user = userEvent.setup();
    const mockChangePassword = vi.fn(() =>
      Promise.resolve({ success: true, message: 'Password changed successfully' })
    );

    useAuth.mockReturnValue({
      changePassword: mockChangePassword
    });

    render(<ChangePassword onClose={mockOnClose} />);

    const currentPasswordInput = screen.getByPlaceholderText('Enter current password');
    const newPasswordInput = screen.getByPlaceholderText('Enter new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm new password');
    const submitButton = screen.getByRole('button', { name: /change password/i });

    await user.type(currentPasswordInput, 'OldPassword123!');
    await user.type(newPasswordInput, 'NewPassword456!');
    await user.type(confirmPasswordInput, 'NewPassword456!');
    await user.click(submitButton);

    await waitFor(() => {
      expect(currentPasswordInput).toHaveValue('');
      expect(newPasswordInput).toHaveValue('');
      expect(confirmPasswordInput).toHaveValue('');
    });
  });

  it('should display success message on successful password change', async () => {
    const user = userEvent.setup();
    const successMessage = 'Password changed successfully';
    const mockChangePassword = vi.fn(() =>
      Promise.resolve({ success: true, message: successMessage })
    );

    useAuth.mockReturnValue({
      changePassword: mockChangePassword
    });

    render(<ChangePassword onClose={mockOnClose} />);

    const currentPasswordInput = screen.getByPlaceholderText('Enter current password');
    const newPasswordInput = screen.getByPlaceholderText('Enter new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm new password');
    const submitButton = screen.getByRole('button', { name: /change password/i });

    await user.type(currentPasswordInput, 'OldPassword123!');
    await user.type(newPasswordInput, 'NewPassword456!');
    await user.type(confirmPasswordInput, 'NewPassword456!');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(successMessage)).toBeInTheDocument();
    });
  });

  it('should display error message on failed password change', async () => {
    const user = userEvent.setup();
    const errorMessage = 'Current password is incorrect';
    const mockChangePassword = vi.fn(() =>
      Promise.resolve({ success: false, message: errorMessage })
    );

    useAuth.mockReturnValue({
      changePassword: mockChangePassword
    });

    render(<ChangePassword onClose={mockOnClose} />);

    const currentPasswordInput = screen.getByPlaceholderText('Enter current password');
    const newPasswordInput = screen.getByPlaceholderText('Enter new password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm new password');
    const submitButton = screen.getByRole('button', { name: /change password/i });

    await user.type(currentPasswordInput, 'WrongPassword123!');
    await user.type(newPasswordInput, 'NewPassword456!');
    await user.type(confirmPasswordInput, 'NewPassword456!');
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(errorMessage)).toBeInTheDocument();
    });
  });
});
