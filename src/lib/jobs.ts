/**
* Pure, side-effect-free helpers for working with job postings.
*
* These operate on plain `Job[]` arrays (already loaded from the content
* collection by the calling page) so they can be unit tested without the Astro
* content runtime or a database.
*/
import type { Job } from '../types/job';

/** Return jobs sorted by posted date, newest first (does not mutate input). */
export function sortByNewest(jobs: Job[]): Job[] {
  return [...jobs].sort(
    (a, b) => new Date(b.postedDate).getTime() - new Date(a.postedDate).getTime(),
  );
}

/** Optional department and location constraints for filtering roles. */
export interface JobFilters {
  department?: string;
  location?: string;
}

/** Return jobs matching all selected filters without mutating the input. */
export function filterJobs(jobs: Job[], filters: JobFilters): Job[] {
  return jobs.filter(
    (job) =>
      (!filters.department || job.department === filters.department) &&
      (!filters.location || job.location === filters.location),
  );
}

/** Return unique, alphabetically sorted values for a job field. */
export function getUniqueJobValues(
  jobs: Job[],
  field: 'department' | 'location',
): string[] {
  return [...new Set(jobs.map((job) => job[field]))].sort((a, b) =>
    a.localeCompare(b),
  );
}

/**
 * Format an ISO-8601 date as a human-readable posted date,
 * e.g. "January 5, 2027". Falls back to the raw value if unparseable.
 */
export function formatPostedDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
