/**
 * Unit tests for mentor filtering and utilities
 * @module mentors.test
 */

import { describe, it, expect } from 'vitest';
import {
  filterMentors,
  getInitials,
  getAvailabilityBadgeClass,
  sortByAvailability,
  getUniqueIndustries,
  getUniqueStages,
  type Mentor,
  type MentorFilters,
} from '../../src/lib/mentors';

const mockMentors: Mentor[] = [
  {
    id: '1',
    name: 'Alice Smith',
    role: 'CEO',
    company: 'TechCorp',
    expertise: ['Leadership', 'Strategy'],
    industries: ['SaaS', 'Technology'],
    stages: ['Seed', 'Series A'],
    availability: 'Available',
    bio: 'Experienced tech leader',
    yearsExperience: 15,
  },
  {
    id: '2',
    name: 'Bob Johnson',
    role: 'CTO',
    company: 'HealthStart',
    expertise: ['Engineering', 'AI/ML'],
    industries: ['Healthcare', 'AI/ML'],
    stages: ['Pre-seed', 'Seed'],
    availability: 'Limited',
    bio: 'AI expert in healthcare',
    yearsExperience: 10,
  },
  {
    id: '3',
    name: 'Carol Williams',
    role: 'VP Sales',
    company: 'SalesForce',
    expertise: ['Sales', 'Go-to-Market'],
    industries: ['Enterprise', 'SaaS'],
    stages: ['Series A', 'Series B+'],
    availability: 'Waitlist',
    bio: 'Enterprise sales expert',
    yearsExperience: 12,
  },
];

describe('Mentor Utilities', () => {
  describe('filterMentors', () => {
    it('should return all mentors with empty filters', () => {
      const filters: MentorFilters = {
        search: '',
        industry: '',
        stage: '',
        availability: '',
      };
      expect(filterMentors(mockMentors, filters)).toHaveLength(3);
    });

    it('should filter by search term in name', () => {
      const filters: MentorFilters = {
        search: 'Alice',
        industry: '',
        stage: '',
        availability: '',
      };
      const result = filterMentors(mockMentors, filters);
      expect(result).toHaveLength(1);
      expect(result[0]?.name).toBe('Alice Smith');
    });

    it('should filter by search term in role', () => {
      const filters: MentorFilters = {
        search: 'CTO',
        industry: '',
        stage: '',
        availability: '',
      };
      const result = filterMentors(mockMentors, filters);
      expect(result).toHaveLength(1);
      expect(result[0]?.name).toBe('Bob Johnson');
    });

    it('should filter by search term in expertise', () => {
      const filters: MentorFilters = {
        search: 'AI/ML',
        industry: '',
        stage: '',
        availability: '',
      };
      const result = filterMentors(mockMentors, filters);
      expect(result).toHaveLength(1);
      expect(result[0]?.name).toBe('Bob Johnson');
    });

    it('should filter by search term case-insensitively', () => {
      const filters: MentorFilters = {
        search: 'LEADERSHIP',
        industry: '',
        stage: '',
        availability: '',
      };
      const result = filterMentors(mockMentors, filters);
      expect(result).toHaveLength(1);
    });

    it('should filter by industry', () => {
      const filters: MentorFilters = {
        search: '',
        industry: 'Healthcare',
        stage: '',
        availability: '',
      };
      const result = filterMentors(mockMentors, filters);
      expect(result).toHaveLength(1);
      expect(result[0]?.name).toBe('Bob Johnson');
    });

    it('should filter by stage', () => {
      const filters: MentorFilters = {
        search: '',
        industry: '',
        stage: 'Series B+',
        availability: '',
      };
      const result = filterMentors(mockMentors, filters);
      expect(result).toHaveLength(1);
      expect(result[0]?.name).toBe('Carol Williams');
    });

    it('should filter by availability', () => {
      const filters: MentorFilters = {
        search: '',
        industry: '',
        stage: '',
        availability: 'Available',
      };
      const result = filterMentors(mockMentors, filters);
      expect(result).toHaveLength(1);
      expect(result[0]?.name).toBe('Alice Smith');
    });

    it('should combine multiple filters', () => {
      const filters: MentorFilters = {
        search: '',
        industry: 'SaaS',
        stage: 'Seed',
        availability: '',
      };
      const result = filterMentors(mockMentors, filters);
      expect(result).toHaveLength(1);
      expect(result[0]?.name).toBe('Alice Smith');
    });

    it('should return empty array when no matches', () => {
      const filters: MentorFilters = {
        search: 'xyz123',
        industry: '',
        stage: '',
        availability: '',
      };
      expect(filterMentors(mockMentors, filters)).toHaveLength(0);
    });
  });

  describe('getInitials', () => {
    it('should return two initials for full name', () => {
      expect(getInitials('John Doe')).toBe('JD');
    });

    it('should return single initial for single name', () => {
      expect(getInitials('Alice')).toBe('A');
    });

    it('should handle multiple middle names', () => {
      expect(getInitials('John Paul Smith Jr')).toBe('JJ');
    });

    it('should handle empty string', () => {
      expect(getInitials('')).toBe('');
    });

    it('should handle whitespace', () => {
      expect(getInitials('  John   Doe  ')).toBe('JD');
    });

    it('should uppercase initials', () => {
      expect(getInitials('john doe')).toBe('JD');
    });
  });

  describe('getAvailabilityBadgeClass', () => {
    it('should return success class for Available', () => {
      expect(getAvailabilityBadgeClass('Available')).toBe('badge-success');
    });

    it('should return warning class for Limited', () => {
      expect(getAvailabilityBadgeClass('Limited')).toBe('badge-warning');
    });

    it('should return error class for Waitlist', () => {
      expect(getAvailabilityBadgeClass('Waitlist')).toBe('badge-error');
    });
  });

  describe('sortByAvailability', () => {
    it('should sort Available first, then Limited, then Waitlist', () => {
      const unsorted: Mentor[] = [mockMentors[2]!, mockMentors[1]!, mockMentors[0]!];
      const sorted = sortByAvailability(unsorted);
      
      expect(sorted[0]?.availability).toBe('Available');
      expect(sorted[1]?.availability).toBe('Limited');
      expect(sorted[2]?.availability).toBe('Waitlist');
    });

    it('should not mutate original array', () => {
      const original = [...mockMentors];
      sortByAvailability(mockMentors);
      expect(mockMentors).toEqual(original);
    });
  });

  describe('getUniqueIndustries', () => {
    it('should return unique industries sorted', () => {
      const industries = getUniqueIndustries(mockMentors);
      expect(industries).toContain('SaaS');
      expect(industries).toContain('Healthcare');
      expect(industries).toContain('Technology');
      expect(new Set(industries).size).toBe(industries.length);
    });
  });

  describe('getUniqueStages', () => {
    it('should return unique stages', () => {
      const stages = getUniqueStages(mockMentors);
      expect(stages).toContain('Seed');
      expect(stages).toContain('Series A');
      expect(stages).toContain('Pre-seed');
      expect(new Set(stages).size).toBe(stages.length);
    });
  });
});
