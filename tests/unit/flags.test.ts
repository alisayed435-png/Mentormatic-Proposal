/**
 * Unit tests for feature flag system
 * @module flags.test
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { isEnabled, getEnabledFlags, getAllFlags, FLAG_REGISTRY } from '../../src/lib/flags';

describe('Feature Flags', () => {
  const originalEnv = process.env;

  beforeEach(() => {
    // Reset process.env before each test
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  describe('isEnabled', () => {
    it('should return false for unknown flag', () => {
      // @ts-expect-error Testing invalid flag
      const result = isEnabled('UNKNOWN_FLAG');
      expect(result).toBe(false);
    });

    it('should return default value when env not set', () => {
      delete process.env.PUBLIC_FEATURE_PRICING_TOGGLE;
      expect(isEnabled('PRICING_TOGGLE')).toBe(false);
    });

    it('should return true when env is "true"', () => {
      process.env.PUBLIC_FEATURE_PRICING_TOGGLE = 'true';
      expect(isEnabled('PRICING_TOGGLE')).toBe(true);
    });

    it('should return false when env is "false"', () => {
      process.env.PUBLIC_FEATURE_PRICING_TOGGLE = 'false';
      expect(isEnabled('PRICING_TOGGLE')).toBe(false);
    });

    it('should return false for non-boolean string values', () => {
      process.env.PUBLIC_FEATURE_MENTOR_MODAL = 'yes';
      expect(isEnabled('MENTOR_MODAL')).toBe(false);
    });

    it('should handle THEME_TOGGLE flag', () => {
      process.env.PUBLIC_FEATURE_THEME_TOGGLE = 'true';
      expect(isEnabled('THEME_TOGGLE')).toBe(true);
    });
  });

  describe('getEnabledFlags', () => {
    it('should return empty array when no flags enabled', () => {
      Object.keys(FLAG_REGISTRY).forEach((key) => {
        const config = FLAG_REGISTRY[key as keyof typeof FLAG_REGISTRY];
        process.env[config.envKey] = 'false';
      });
      expect(getEnabledFlags()).toEqual([]);
    });

    it('should return array of enabled flags', () => {
      process.env.PUBLIC_FEATURE_PRICING_TOGGLE = 'true';
      process.env.PUBLIC_FEATURE_MENTOR_MODAL = 'true';
      process.env.PUBLIC_FEATURE_THEME_TOGGLE = 'false';
      
      const enabled = getEnabledFlags();
      expect(enabled).toContain('PRICING_TOGGLE');
      expect(enabled).toContain('MENTOR_MODAL');
      expect(enabled).not.toContain('THEME_TOGGLE');
    });
  });

  describe('getAllFlags', () => {
    it('should return all flags with their status', () => {
      process.env.PUBLIC_FEATURE_PRICING_TOGGLE = 'true';
      process.env.PUBLIC_FEATURE_MENTOR_MODAL = 'false';
      
      const flags = getAllFlags();
      
      expect(flags).toHaveLength(Object.keys(FLAG_REGISTRY).length);
      
      const pricingFlag = flags.find((f) => f.name === 'PRICING_TOGGLE');
      expect(pricingFlag).toBeDefined();
      expect(pricingFlag?.enabled).toBe(true);
      expect(pricingFlag?.description).toBe('Enable monthly/yearly pricing toggle');
      
      const modalFlag = flags.find((f) => f.name === 'MENTOR_MODAL');
      expect(modalFlag?.enabled).toBe(false);
    });
  });

  describe('FLAG_REGISTRY', () => {
    it('should have all required flags defined', () => {
      expect(FLAG_REGISTRY.PRICING_TOGGLE).toBeDefined();
      expect(FLAG_REGISTRY.MENTOR_MODAL).toBeDefined();
      expect(FLAG_REGISTRY.THEME_TOGGLE).toBeDefined();
    });

    it('should have proper structure for each flag', () => {
      Object.values(FLAG_REGISTRY).forEach((config) => {
        expect(config).toHaveProperty('envKey');
        expect(config).toHaveProperty('description');
        expect(config).toHaveProperty('defaultValue');
        expect(typeof config.envKey).toBe('string');
        expect(typeof config.description).toBe('string');
        expect(typeof config.defaultValue).toBe('boolean');
      });
    });
  });
});
