export const FORM_CONFIG = {
  validation: {
    emailPattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
    passwordMinLength: 8,
    passwordMaxLength: 128,
  },
  errorMessages: {
    requiredField: 'This field is required.',
    invalidEmail: 'Please enter a valid email address.',
    passwordLength: 'Password must be between 8 and 128 characters.',
  }
};

export function getFormConfig() {
  return FORM_CONFIG;
}
