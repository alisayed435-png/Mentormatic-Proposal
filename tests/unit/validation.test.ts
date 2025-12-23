/**
 * Unit tests for form validation utilities
 * @module validation.test
 */

import { describe, it, expect } from 'vitest';
import {
  validateEmail,
  validateName,
  validateMessage,
  validateField,
  validateContactForm,
  isFormValid,
} from '../../src/lib/validation';

describe('Validation Utilities', () => {
  describe('validateEmail', () => {
    it('should validate correct email', () => {
      const result = validateEmail('user@example.com');
      expect(result.valid).toBe(true);
      expect(result.message).toBe('');
    });

    it('should reject empty email', () => {
      const result = validateEmail('');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Email is required');
    });

    it('should reject whitespace-only email', () => {
      const result = validateEmail('   ');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Email is required');
    });

    it('should reject email without @', () => {
      const result = validateEmail('userexample.com');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Please enter a valid email address');
    });

    it('should reject email without domain', () => {
      const result = validateEmail('user@');
      expect(result.valid).toBe(false);
    });

    it('should accept email with subdomain', () => {
      const result = validateEmail('user@mail.example.com');
      expect(result.valid).toBe(true);
    });

    it('should accept email with plus sign', () => {
      const result = validateEmail('user+tag@example.com');
      expect(result.valid).toBe(true);
    });
  });

  describe('validateName', () => {
    it('should validate correct name', () => {
      const result = validateName('John Doe');
      expect(result.valid).toBe(true);
    });

    it('should reject empty name', () => {
      const result = validateName('');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Name is required');
    });

    it('should reject single character name', () => {
      const result = validateName('J');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Name must be at least 2 characters');
    });

    it('should accept 2 character name', () => {
      const result = validateName('Jo');
      expect(result.valid).toBe(true);
    });

    it('should use custom field name in error', () => {
      const result = validateName('', 'Full name');
      expect(result.message).toBe('Full name is required');
    });

    it('should reject name over 100 characters', () => {
      const longName = 'A'.repeat(101);
      const result = validateName(longName);
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Name must be less than 100 characters');
    });
  });

  describe('validateMessage', () => {
    it('should validate message within limits', () => {
      const result = validateMessage('This is a valid message with enough characters.');
      expect(result.valid).toBe(true);
    });

    it('should reject empty message', () => {
      const result = validateMessage('');
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Message is required');
    });

    it('should reject message shorter than minLength', () => {
      const result = validateMessage('Short', 10, 1000);
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Message must be at least 10 characters');
    });

    it('should reject message longer than maxLength', () => {
      const longMessage = 'A'.repeat(1001);
      const result = validateMessage(longMessage, 10, 1000);
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Message must be less than 1000 characters');
    });

    it('should accept message at exactly minLength', () => {
      const result = validateMessage('1234567890', 10, 1000);
      expect(result.valid).toBe(true);
    });

    it('should use custom limits', () => {
      const result = validateMessage('Hello', 5, 10);
      expect(result.valid).toBe(true);
    });
  });

  describe('validateField', () => {
    it('should validate with required rule', () => {
      const result = validateField('', { required: true });
      expect(result.valid).toBe(false);
      expect(result.message).toBe('This field is required');
    });

    it('should validate with minLength rule', () => {
      const result = validateField('ab', { minLength: 3 });
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Must be at least 3 characters');
    });

    it('should validate with maxLength rule', () => {
      const result = validateField('abcdef', { maxLength: 5 });
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Must be less than 5 characters');
    });

    it('should validate with pattern rule', () => {
      const result = validateField('abc123', { pattern: /^[a-z]+$/ });
      expect(result.valid).toBe(false);
      expect(result.message).toBe('Invalid format');
    });

    it('should pass pattern for matching value', () => {
      const result = validateField('abc', { pattern: /^[a-z]+$/ });
      expect(result.valid).toBe(true);
    });

    it('should use custom message', () => {
      const result = validateField('', { required: true, customMessage: 'Please fill this in' });
      expect(result.message).toBe('Please fill this in');
    });

    it('should pass empty value when not required', () => {
      const result = validateField('', { minLength: 3 });
      expect(result.valid).toBe(true);
    });
  });

  describe('validateContactForm', () => {
    it('should return no errors for valid form', () => {
      const errors = validateContactForm({
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Hello',
        message: 'This is a test message with enough content.',
      });
      expect(errors.name).toBe('');
      expect(errors.email).toBe('');
      expect(errors.subject).toBe('');
      expect(errors.message).toBe('');
    });

    it('should return errors for all invalid fields', () => {
      const errors = validateContactForm({
        name: '',
        email: 'invalid',
        subject: '',
        message: 'short',
      });
      expect(errors.name).not.toBe('');
      expect(errors.email).not.toBe('');
      expect(errors.subject).not.toBe('');
      expect(errors.message).not.toBe('');
    });
  });

  describe('isFormValid', () => {
    it('should return true when no errors', () => {
      const result = isFormValid({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
      expect(result).toBe(true);
    });

    it('should return false when any error exists', () => {
      const result = isFormValid({
        name: 'Name is required',
        email: '',
        subject: '',
        message: '',
      });
      expect(result).toBe(false);
    });
  });
});
