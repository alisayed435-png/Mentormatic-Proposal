/**
 * Feature flag system for Mentormatic
 * Uses environment variables with safe defaults
 * @module flags
 */

/**
 * Available feature flags in the application
 */
export type FeatureFlag =
  | 'PRICING_TOGGLE'
  | 'MENTOR_MODAL'
  | 'THEME_TOGGLE';

/**
 * Feature flag configuration with descriptions
 */
export interface FeatureFlagConfig {
  /** The environment variable key */
  envKey: string;
  /** Human-readable description */
  description: string;
  /** Default value if not set */
  defaultValue: boolean;
}

/**
 * Registry of all feature flags with their configuration
 */
export const FLAG_REGISTRY: Record<FeatureFlag, FeatureFlagConfig> = {
  PRICING_TOGGLE: {
    envKey: 'PUBLIC_FEATURE_PRICING_TOGGLE',
    description: 'Enable monthly/yearly pricing toggle',
    defaultValue: false,
  },
  MENTOR_MODAL: {
    envKey: 'PUBLIC_FEATURE_MENTOR_MODAL',
    description: 'Enable mentor detail modal on click',
    defaultValue: false,
  },
  THEME_TOGGLE: {
    envKey: 'PUBLIC_FEATURE_THEME_TOGGLE',
    description: 'Enable theme toggle button in header',
    defaultValue: false,
  },
};

/**
 * Check if a feature flag is enabled
 * 
 * @param flag - The feature flag to check
 * @returns Whether the feature is enabled
 * 
 * @example
 * ```ts
 * if (isEnabled('PRICING_TOGGLE')) {
 *   // Show pricing toggle
 * }
 * ```
 */
export function isEnabled(flag: FeatureFlag): boolean {
  const config = FLAG_REGISTRY[flag];
  if (!config) {
    console.warn(`Unknown feature flag: ${flag}`);
    return false;
  }

  // In browser context, check import.meta.env
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    const envValue = import.meta.env[config.envKey];
    if (envValue !== undefined) {
      return envValue === 'true' || envValue === true;
    }
  }

  // Check process.env for Node.js context (testing)
  if (typeof process !== 'undefined' && process.env) {
    const envValue = process.env[config.envKey];
    if (envValue !== undefined) {
      return envValue === 'true';
    }
  }

  return config.defaultValue;
}

/**
 * Get all enabled feature flags
 * 
 * @returns Array of enabled feature flag names
 * 
 * @example
 * ```ts
 * const enabled = getEnabledFlags();
 * // ['THEME_TOGGLE', 'MENTOR_MODAL']
 * ```
 */
export function getEnabledFlags(): FeatureFlag[] {
  return (Object.keys(FLAG_REGISTRY) as FeatureFlag[]).filter(isEnabled);
}

/**
 * Get all feature flags with their current status
 * Useful for debugging and the Labs section
 * 
 * @returns Array of flag info objects
 */
export function getAllFlags(): Array<{
  name: FeatureFlag;
  enabled: boolean;
  description: string;
}> {
  return (Object.keys(FLAG_REGISTRY) as FeatureFlag[]).map((name) => ({
    name,
    enabled: isEnabled(name),
    description: FLAG_REGISTRY[name].description,
  }));
}

/**
 * Check if running in development mode
 * 
 * @returns Whether the app is in dev mode
 */
export function isDev(): boolean {
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    return import.meta.env.DEV === true;
  }
  if (typeof process !== 'undefined' && process.env) {
    return process.env.NODE_ENV === 'development';
  }
  return false;
}
