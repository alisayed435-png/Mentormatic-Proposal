/**
 * Mentor data types and utilities
 * @module mentors
 */

/**
 * Industry categories for mentors
 */
export type Industry =
  | 'Technology'
  | 'Finance'
  | 'Healthcare'
  | 'E-commerce'
  | 'SaaS'
  | 'AI/ML'
  | 'Consumer'
  | 'Enterprise';

/**
 * Startup stage categories
 */
export type StartupStage =
  | 'Idea'
  | 'Pre-seed'
  | 'Seed'
  | 'Series A'
  | 'Series B+'
  | 'Growth';

/**
 * Availability status
 */
export type Availability = 'Available' | 'Limited' | 'Waitlist';

/**
 * Mentor profile interface
 */
export interface Mentor {
  /** Unique identifier */
  id: string;
  /** Full name */
  name: string;
  /** Current role/title */
  role: string;
  /** Company name */
  company: string;
  /** Areas of expertise */
  expertise: string[];
  /** Industry focus */
  industries: Industry[];
  /** Startup stages they mentor */
  stages: StartupStage[];
  /** Current availability */
  availability: Availability;
  /** Short bio */
  bio: string;
  /** Years of experience */
  yearsExperience: number;
}

/**
 * Filter options for mentor search
 */
export interface MentorFilters {
  search: string;
  industry: Industry | '';
  stage: StartupStage | '';
  availability: Availability | '';
}

/**
 * Filter mentors based on search criteria
 * 
 * @param mentors - Array of mentors to filter
 * @param filters - Filter criteria
 * @returns Filtered array of mentors
 * 
 * @example
 * ```ts
 * const filtered = filterMentors(mentors, {
 *   search: 'product',
 *   industry: 'SaaS',
 *   stage: '',
 *   availability: 'Available'
 * });
 * ```
 */
export function filterMentors(mentors: Mentor[], filters: MentorFilters): Mentor[] {
  return mentors.filter((mentor) => {
    // Search filter (name, role, expertise, bio)
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const searchMatch =
        mentor.name.toLowerCase().includes(searchLower) ||
        mentor.role.toLowerCase().includes(searchLower) ||
        mentor.company.toLowerCase().includes(searchLower) ||
        mentor.bio.toLowerCase().includes(searchLower) ||
        mentor.expertise.some((exp) => exp.toLowerCase().includes(searchLower));
      
      if (!searchMatch) return false;
    }

    // Industry filter
    if (filters.industry && !mentor.industries.includes(filters.industry)) {
      return false;
    }

    // Stage filter
    if (filters.stage && !mentor.stages.includes(filters.stage)) {
      return false;
    }

    // Availability filter
    if (filters.availability && mentor.availability !== filters.availability) {
      return false;
    }

    return true;
  });
}

/**
 * Get initials from a mentor's name
 * 
 * @param name - Full name
 * @returns Two-letter initials
 * 
 * @example
 * ```ts
 * getInitials('John Doe'); // 'JD'
 * getInitials('Alice'); // 'A'
 * ```
 */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0]?.charAt(0).toUpperCase() ?? '';
  }
  return (
    (parts[0]?.charAt(0).toUpperCase() ?? '') +
    (parts[parts.length - 1]?.charAt(0).toUpperCase() ?? '')
  );
}

/**
 * Get availability badge color class
 * 
 * @param availability - Mentor's availability status
 * @returns Tailwind/daisyUI badge class
 */
export function getAvailabilityBadgeClass(availability: Availability): string {
  switch (availability) {
    case 'Available':
      return 'badge-success';
    case 'Limited':
      return 'badge-warning';
    case 'Waitlist':
      return 'badge-error';
    default:
      return 'badge-neutral';
  }
}

/**
 * Sort mentors by availability (Available first)
 * 
 * @param mentors - Array of mentors
 * @returns Sorted array
 */
export function sortByAvailability(mentors: Mentor[]): Mentor[] {
  const order: Record<Availability, number> = {
    Available: 0,
    Limited: 1,
    Waitlist: 2,
  };
  
  return [...mentors].sort((a, b) => order[a.availability] - order[b.availability]);
}

/**
 * Get unique industries from mentor list
 * 
 * @param mentors - Array of mentors
 * @returns Array of unique industries
 */
export function getUniqueIndustries(mentors: Mentor[]): Industry[] {
  const industries = new Set<Industry>();
  mentors.forEach((m) => m.industries.forEach((i) => industries.add(i)));
  return Array.from(industries).sort();
}

/**
 * Get unique stages from mentor list
 * 
 * @param mentors - Array of mentors
 * @returns Array of unique stages
 */
export function getUniqueStages(mentors: Mentor[]): StartupStage[] {
  const stages = new Set<StartupStage>();
  mentors.forEach((m) => m.stages.forEach((s) => stages.add(s)));
  return Array.from(stages);
}
