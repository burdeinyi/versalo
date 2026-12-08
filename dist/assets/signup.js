'use strict';

window.dataLayer = window.dataLayer || [];

const form = document.getElementById('signup-form');
const nameField = document.getElementById('name');
const emailField = document.getElementById('email');
const success = document.getElementById('signup-success');
let submitted = false;

function showError(field, message) {
  field.setAttribute('aria-invalid', String(Boolean(message)));
  document.getElementById(`${field.id}-error`).textContent = message;
}

function validateName() {
  const valid = nameField.value.trim().length > 0;
  showError(nameField, valid ? '' : 'Please enter your name.');
  return valid;
}

function validateEmail() {
  const value = emailField.value.trim();
  emailField.value = value;
  const valid = value.length > 0 && emailField.validity.valid && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  showError(emailField, valid ? '' : 'Please enter a valid email address.');
  return valid;
}

nameField.addEventListener('input', () => {
  if (nameField.hasAttribute('aria-invalid')) validateName();
});
emailField.addEventListener('input', () => {
  if (emailField.hasAttribute('aria-invalid')) validateEmail();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (submitted) return;
  const nameValid = validateName();
  const emailValid = validateEmail();
  if (!nameValid || !emailValid) {
    (nameValid ? emailField : nameField).focus();
    return;
  }
  submitted = true;
  window.dataLayer.push({event: "generate_lead", plan: "starter"});
  form.hidden = true;
  success.hidden = false;
  success.focus();
});
