import { initAll } from '../src/index.js';

const { toaster } = initAll();

// 1. Theme Switcher (System / Light / Dark)
const themeButtons = document.querySelectorAll('[data-theme-value]');
const savedTheme = localStorage.getItem('ui-primitives-theme') || 'system';

const applyTheme = (theme) => {
  if (theme === 'system') {
    document.documentElement.removeAttribute('data-theme');
  } else {
    document.documentElement.dataset.theme = theme;
  }

  themeButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(btn.dataset.themeValue === theme));
  });

  localStorage.setItem('ui-primitives-theme', theme);
};

applyTheme(savedTheme);

themeButtons.forEach((btn) => {
  btn.addEventListener('click', () => applyTheme(btn.dataset.themeValue));
});

// 2. Demo Toast Triggers
const toastPresets = {
  default: {
    title: 'Configuration saved',
    message: 'Your repository settings were updated.',
    variant: 'default',
  },
  success: {
    title: 'Deployment live',
    message: 'Production build rolled out to eu-west-2.',
    variant: 'success',
  },
  danger: {
    title: 'Webhook failed',
    message: 'Endpoint returned HTTP 503 after 3 retries.',
    variant: 'danger',
  },
};

document.querySelectorAll('[data-toast-demo]').forEach((button) => {
  button.addEventListener('click', () => {
    const preset = toastPresets[button.dataset.toastDemo];
    if (preset) toaster?.notify(preset);
  });
});
