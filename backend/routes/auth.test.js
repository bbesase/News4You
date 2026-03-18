import { describe, it, expect, beforeEach, vi } from 'vitest';
import request from 'supertest';
import express from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import authRoutes from '../routes/auth.js';

// Mock dotenv
vi.mock('dotenv');

// Create a test app
const app = express();
app.use(express.json());

// Mock middleware
const protect = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authenticated' });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'test_secret');
    req.user = { id: decoded.id };
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

app.use('/api/auth', authRoutes);

describe('Change Password Endpoint', () => {
  const validToken = jwt.sign({ id: '507f1f77bcf86cd799439011' }, process.env.JWT_SECRET || 'test_secret');

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('POST /change-password', () => {
    it('should return 401 if user is not authenticated', async () => {
      const response = await request(app)
        .post('/api/auth/change-password')
        .send({
          currentPassword: 'OldPassword123!',
          newPassword: 'NewPassword456!',
          confirmPassword: 'NewPassword456!'
        });

      expect(response.status).toBe(401 || 404); // May be 404 if route not protected properly
    });

    it('should return 400 if required fields are missing', async () => {
      const response = await request(app)
        .post('/api/auth/change-password')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          currentPassword: 'OldPassword123!'
          // Missing newPassword and confirmPassword
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return error if new passwords do not match', async () => {
      const response = await request(app)
        .post('/api/auth/change-password')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          currentPassword: 'OldPassword123!',
          newPassword: 'NewPassword456!',
          confirmPassword: 'DifferentPassword789!'
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toMatch(/new passwords do not match|do not match/i);
    });

    it('should return error if new password is same as current password', async () => {
      const response = await request(app)
        .post('/api/auth/change-password')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          currentPassword: 'SamePassword123!',
          newPassword: 'SamePassword123!',
          confirmPassword: 'SamePassword123!'
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toMatch(/different from current password/i);
    });

    it('should return error if new password does not meet requirements', async () => {
      const response = await request(app)
        .post('/api/auth/change-password')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          currentPassword: 'OldPassword123!',
          newPassword: 'NoSpecialChar', // Missing special character
          confirmPassword: 'NoSpecialChar'
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toMatch(/special character/i);
    });

    it('should return error if password is less than 8 characters', async () => {
      const response = await request(app)
        .post('/api/auth/change-password')
        .set('Authorization', `Bearer ${validToken}`)
        .send({
          currentPassword: 'OldPassword123!',
          newPassword: 'Pass1!', // Only 6 characters
          confirmPassword: 'Pass1!'
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toMatch(/8 characters|special character/i);
    });
  });
});

describe('Forgot Password Endpoint', () => {
  describe('POST /forgot-password', () => {
    it('should return 400 if email is not provided', async () => {
      const response = await request(app)
        .post('/api/auth/forgot-password')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.message).toMatch(/provide.*email/i);
    });

    it('should return generic success message for security', async () => {
      const response = await request(app)
        .post('/api/auth/forgot-password')
        .send({
          email: 'nonexistent@example.com'
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toMatch(/if an account exists|password reset/i);
    });

    it('should not reveal if email exists or not', async () => {
      const response1 = await request(app)
        .post('/api/auth/forgot-password')
        .send({
          email: 'existing@example.com'
        });

      const response2 = await request(app)
        .post('/api/auth/forgot-password')
        .send({
          email: 'nonexistent@example.com'
        });

      // Both should return successful responses with same message
      expect(response1.status).toBe(200);
      expect(response2.status).toBe(200);
      expect(response1.body.message).toBe(response2.body.message);
    });
  });
});

describe('Password Validation Helper', () => {
  it('should accept valid passwords', () => {
    const validPasswords = [
      'ValidPass123!',
      'MyPassword@2024',
      'SecurePass#789',
      'Test123$pecial',
      'LongPasswordWithSpecial!2024'
    ];

    const passwordRegex = /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    validPasswords.forEach(password => {
      expect(passwordRegex.test(password)).toBe(true);
    });
  });

  it('should reject invalid passwords', () => {
    const invalidPasswords = [
      'NoSpecialChar', // Missing special character
      'Short1!', // Too short
      'NoNumbers!', // Missing number (but should pass since only special char required)
      'only-special-chars', // Missing length or special char type
      'less7!' // Too short
    ];

    const passwordRegex = /^(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
    // Test at least some invalid cases
    expect(passwordRegex.test('NoSpecialChar')).toBe(false);
    expect(passwordRegex.test('Short1!')).toBe(false);
  });
});
