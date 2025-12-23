/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

/**
 * Environment variable type definitions
 */
interface ImportMetaEnv {
  /** Enable pricing toggle (monthly/yearly) */
  readonly PUBLIC_FEATURE_PRICING_TOGGLE: string;
  /** Enable mentor detail modal */
  readonly PUBLIC_FEATURE_MENTOR_MODAL: string;
  /** Enable theme toggle button */
  readonly PUBLIC_FEATURE_THEME_TOGGLE: string;
  /** Development mode flag */
  readonly DEV: boolean;
  /** Production mode flag */
  readonly PROD: boolean;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/**
 * Alpine.js global store types
 */
declare module 'alpinejs' {
  interface Stores {
    theme: {
      dark: boolean;
      init(): void;
      toggle(): void;
      apply(): void;
    };
    modal: {
      open: boolean;
      mentorId: string | null;
      show(id: string): void;
      close(): void;
    };
  }
}
