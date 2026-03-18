import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import axios from 'axios';
import { AuthProvider, useAuth } from './AuthContext';
import { useEffect, useState } from 'react';

// Mock axios
vi.mock('axios');

// Test component that uses the AuthContext
function TestComponent() {
  const { changePassword, user } = useAuth();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChangePassword = async (current, newPass, confirm) => {
    setLoading(true);
    const res = await changePassword(current, newPass, confirm);
    setResult(res);
    setLoading(false);
  };

  return (
    <div>
      <button onClick={() => handleChangePassword('old123!', 'new456!@', 'new456!@')}>
        Change Password
      </button>
      {loading && <div>Loading...</div>}
      {result?.success && <div>Success: {result.message}</div>}
      {result?.success === false && <div>Error: {result.message}</div>}
    </div>
  );
}

describe('AuthContext - changePassword', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it('should call the change-password endpoint with correct parameters', async () => {
    axios.post.mockResolvedValue({
      data: {
        success: true,
        message: 'Password changed successfully'
      }
    });

    const { container } = render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const button = screen.getByRole('button', { name: /change password/i });
    button.click();

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        expect.stringContaining('/auth/change-password'),
        expect.objectContaining({
          currentPassword: 'old123!',
          newPassword: 'new456!@',
          confirmPassword: 'new456!@'
        })
      );
    });
  });

  it('should return success response on successful password change', async () => {
    const successData = {
      success: true,
      message: 'Password changed successfully'
    };

    axios.post.mockResolvedValue({ data: successData });

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const button = screen.getByRole('button', { name: /change password/i });
    button.click();

    await waitFor(() => {
      expect(screen.getByText(/success: password changed successfully/i)).toBeInTheDocument();
    });
  });

  it('should return error response on failed password change', async () => {
    const errorMessage = 'Current password is incorrect';
    axios.post.mockRejectedValue({
      response: {
        data: {
          success: false,
          message: errorMessage
        }
      }
    });

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const button = screen.getByRole('button', { name: /change password/i });
    button.click();

    await waitFor(() => {
      expect(screen.getByText(new RegExp(`error: ${errorMessage}`, 'i'))).toBeInTheDocument();
    });
  });

  it('should return default error message if response error data is unavailable', async () => {
    axios.post.mockRejectedValue(new Error('Network error'));

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const button = screen.getByRole('button', { name: /change password/i });
    button.click();

    await waitFor(() => {
      expect(screen.getByText(/error: password change failed/i)).toBeInTheDocument();
    });
  });

  it('should use VITE_API_URL from environment if available', async () => {
    const originalEnv = import.meta.env;
    import.meta.env.VITE_API_URL = 'http://custom-api.com';

    axios.post.mockResolvedValue({
      data: { success: true, message: 'Changed' }
    });

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const button = screen.getByRole('button', { name: /change password/i });
    button.click();

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        expect.stringContaining('http://custom-api.com'),
        expect.any(Object)
      );
    });

    import.meta.env = originalEnv;
  });

  it('should use default API URL if VITE_API_URL not set', async () => {
    const originalEnv = import.meta.env;
    import.meta.env.VITE_API_URL = undefined;

    axios.post.mockResolvedValue({
      data: { success: true, message: 'Changed' }
    });

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );

    const button = screen.getByRole('button', { name: /change password/i });
    button.click();

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith(
        expect.stringContaining('http://localhost:5000/api'),
        expect.any(Object)
      );
    });

    import.meta.env = originalEnv;
  });
});
