/**
 * Alpine.js initialization and custom directives
 * @module alpine-init
 */

import Alpine from 'alpinejs';

declare global {
  interface Window {
    Alpine: typeof Alpine;
  }
}

// Make Alpine available globally
window.Alpine = Alpine;

/**
 * Theme store for managing light/dark mode
 */
(Alpine as any).store('theme', {
  dark: false,

  /**
   * Initialize theme based on user preference or system setting
   */
  init() {
    const stored = localStorage.getItem('theme');
    if (stored) {
      this.dark = stored === 'dark';
    } else {
      this.dark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    this.apply();
  },

  /**
   * Toggle between light and dark themes
   */
  toggle() {
    this.dark = !this.dark;
    localStorage.setItem('theme', this.dark ? 'dark' : 'light');
    this.apply();
  },

  /**
   * Apply the current theme to the document
   */
  apply() {
    document.documentElement.setAttribute('data-theme', this.dark ? 'dark' : 'light');
  },
});

/**
 * Modal store for managing modal state
 */
(Alpine as any).store('modal', {
  open: false,
  mentorId: null as string | null,

  /**
   * Open modal with mentor details
   * @param id - Mentor ID to display
   */
  show(id: string) {
    this.mentorId = id;
    this.open = true;
    document.body.style.overflow = 'hidden';
  },

  /**
   * Close the modal
   */
  close() {
    this.open = false;
    this.mentorId = null;
    document.body.style.overflow = '';
  },
});

// Start Alpine
(Alpine as any).start();

export {};
