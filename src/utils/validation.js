
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


const isRequired = (value) => {
  if (value === null || value === undefined) return false;
  if (typeof value === 'string') return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
};


const isValidEmail = (email) => {
  if (!email || typeof email !== 'string') return false;
  return EMAIL_REGEX.test(email.trim().toLowerCase());
};

/**
 * Validate minimum length
 */
const hasMinLength = (value, minLength) => {
  if (!value || typeof value !== 'string') return false;
  return value.trim().length >= minLength;
};

/**
 * Validate maximum length
 */
const hasMaxLength = (value, maxLength) => {
  if (!value || typeof value !== 'string') return false;
  return value.trim().length <= maxLength;
};

/**
 * Validate contact form
 * @param {Object} formData - Form data {name, email, subject, message}
 * @returns {Object} Validation result {isValid, errors}
 */
export const validateContactForm = (formData) => {
  const errors = {};

  // Name validation
  if (!isRequired(formData.name)) {
    errors.name = 'Name is required';
  } else if (!hasMinLength(formData.name, 2)) {
    errors.name = 'Name must be at least 2 characters';
  } else if (!hasMaxLength(formData.name, 50)) {
    errors.name = 'Name must not exceed 50 characters';
  }

  // Email validation
  if (!isRequired(formData.email)) {
    errors.email = 'Email is required';
  } else if (!isValidEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Subject validation
  if (!isRequired(formData.subject)) {
    errors.subject = 'Subject is required';
  } else if (!hasMinLength(formData.subject, 5)) {
    errors.subject = 'Subject must be at least 5 characters';
  } else if (!hasMaxLength(formData.subject, 100)) {
    errors.subject = 'Subject must not exceed 100 characters';
  }

  // Message validation
  if (!isRequired(formData.message)) {
    errors.message = 'Message is required';
  } else if (!hasMinLength(formData.message, 10)) {
    errors.message = 'Message must be at least 10 characters';
  } else if (!hasMaxLength(formData.message, 1000)) {
    errors.message = 'Message must not exceed 1000 characters';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export default { validateContactForm };
