/**
 * Form validation utilities for contact form and other inputs
 * @module validation
 */

/**
 * Validation result object
 */
export interface ValidationResult {
  /** Whether the field is valid */
  valid: boolean;
  /** Error message if invalid */
  message: string;
}

/**
 * Validation rules for different field types
 */
export interface ValidationRules {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  customMessage?: string;
}

/**
 * Email regex pattern (RFC 5322 simplified)
 */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate an email address
 * 
 * @param email - The email to validate
 * @returns Validation result
 * 
 * @example
 * ```ts
 * const result = validateEmail('user@example.com');
 * // { valid: true, message: '' }
 * ```
 */
export function validateEmail(email: string): ValidationResult {
  if (!email || email.trim() === '') {
    return { valid: false, message: 'Email is required' };
  }
  
  if (!EMAIL_PATTERN.test(email.trim())) {
    return { valid: false, message: 'Please enter a valid email address' };
  }
  
  return { valid: true, message: '' };
}

/**
 * Validate a name field
 * 
 * @param name - The name to validate
 * @param fieldName - The field label for error messages
 * @returns Validation result
 * 
 * @example
 * ```ts
 * const result = validateName('John Doe', 'Full name');
 * // { valid: true, message: '' }
 * ```
 */
export function validateName(name: string, fieldName = 'Name'): ValidationResult {
  if (!name || name.trim() === '') {
    return { valid: false, message: `${fieldName} is required` };
  }
  
  if (name.trim().length < 2) {
    return { valid: false, message: `${fieldName} must be at least 2 characters` };
  }
  
  if (name.trim().length > 100) {
    return { valid: false, message: `${fieldName} must be less than 100 characters` };
  }
  
  return { valid: true, message: '' };
}

/**
 * Validate a message/textarea field
 * 
 * @param message - The message to validate
 * @param minLength - Minimum required length
 * @param maxLength - Maximum allowed length
 * @returns Validation result
 * 
 * @example
 * ```ts
 * const result = validateMessage('Hello world', 10, 1000);
 * // { valid: true, message: '' }
 * ```
 */
export function validateMessage(
  message: string,
  minLength = 10,
  maxLength = 1000
): ValidationResult {
  if (!message || message.trim() === '') {
    return { valid: false, message: 'Message is required' };
  }
  
  const trimmed = message.trim();
  
  if (trimmed.length < minLength) {
    return { 
      valid: false, 
      message: `Message must be at least ${minLength} characters` 
    };
  }
  
  if (trimmed.length > maxLength) {
    return { 
      valid: false, 
      message: `Message must be less than ${maxLength} characters` 
    };
  }
  
  return { valid: true, message: '' };
}

/**
 * Validate a field with custom rules
 * 
 * @param value - The value to validate
 * @param rules - Validation rules to apply
 * @returns Validation result
 * 
 * @example
 * ```ts
 * const result = validateField('test', {
 *   required: true,
 *   minLength: 3,
 *   pattern: /^[a-z]+$/
 * });
 * ```
 */
export function validateField(value: string, rules: ValidationRules): ValidationResult {
  const trimmed = value?.trim() ?? '';
  
  if (rules.required && trimmed === '') {
    return { 
      valid: false, 
      message: rules.customMessage ?? 'This field is required' 
    };
  }
  
  // Skip other validations if field is empty and not required
  if (trimmed === '' && !rules.required) {
    return { valid: true, message: '' };
  }
  
  if (rules.minLength && trimmed.length < rules.minLength) {
    return { 
      valid: false, 
      message: rules.customMessage ?? `Must be at least ${rules.minLength} characters` 
    };
  }
  
  if (rules.maxLength && trimmed.length > rules.maxLength) {
    return { 
      valid: false, 
      message: rules.customMessage ?? `Must be less than ${rules.maxLength} characters` 
    };
  }
  
  if (rules.pattern && trimmed !== '' && !rules.pattern.test(trimmed)) {
    return { 
      valid: false, 
      message: rules.customMessage ?? 'Invalid format' 
    };
  }
  
  return { valid: true, message: '' };
}

/**
 * Form data interface for contact form
 */
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Form errors interface
 */
export interface ContactFormErrors {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Validate entire contact form
 * 
 * @param data - Form data to validate
 * @returns Object with errors for each field (empty string if valid)
 * 
 * @example
 * ```ts
 * const errors = validateContactForm({
 *   name: 'John',
 *   email: 'john@example.com',
 *   subject: 'Hello',
 *   message: 'This is my message'
 * });
 * ```
 */
export function validateContactForm(data: ContactFormData): ContactFormErrors {
  return {
    name: validateName(data.name, 'Name').message,
    email: validateEmail(data.email).message,
    subject: validateName(data.subject, 'Subject').message,
    message: validateMessage(data.message, 10, 1000).message,
  };
}

/**
 * Check if form has any errors
 * 
 * @param errors - Form errors object
 * @returns Whether the form is valid (no errors)
 */
export function isFormValid(errors: ContactFormErrors): boolean {
  return Object.values(errors).every((error) => error === '');
}
