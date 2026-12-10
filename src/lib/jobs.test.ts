import { describe, it, expect } from 'vitest';
import {
  filterJobs,
  formatPostedDate,
  getUniqueJobValues,
  sortByNewest,
} from './jobs';
import type { Job } from '../types/job';

function makeJob(
  slug: string,
  postedDate: string,
  department = 'Technology',
  location = 'Remote',
): Job {
  return {
    slug,
    title: `Role ${slug}`,
    department,
    location,
    type: 'Full-time',
    remote: true,
    postedDate,
    summary: 'A role.',
  };
}

describe('sortByNewest', () => {
  it('orders jobs by posted date, newest first', () => {
    const jobs = [
      makeJob('a', '2027-01-01'),
      makeJob('b', '2027-03-15'),
      makeJob('c', '2027-02-10'),
    ];
    expect(sortByNewest(jobs).map((j) => j.slug)).toEqual(['b', 'c', 'a']);
  });

  it('does not mutate the input array', () => {
    const jobs = [makeJob('a', '2027-01-01'), makeJob('b', '2027-03-15')];
    const original = jobs.map((j) => j.slug);
    sortByNewest(jobs);
    expect(jobs.map((j) => j.slug)).toEqual(original);
  });
});

describe('filterJobs', () => {
  const jobs = [
    makeJob('technology-remote', '2027-01-01', 'Technology', 'Remote'),
    makeJob('technology-london', '2027-01-02', 'Technology', 'London'),
    makeJob('finance-remote', '2027-01-03', 'Finance', 'Remote'),
  ];

  it('filters by department', () => {
    expect(filterJobs(jobs, { department: 'Technology' }).map((job) => job.slug)).toEqual([
      'technology-remote',
      'technology-london',
    ]);
  });

  it('filters by location', () => {
    expect(filterJobs(jobs, { location: 'Remote' }).map((job) => job.slug)).toEqual([
      'technology-remote',
      'finance-remote',
    ]);
  });

  it('combines department and location with AND semantics', () => {
    expect(
      filterJobs(jobs, { department: 'Technology', location: 'London' }).map(
        (job) => job.slug,
      ),
    ).toEqual(['technology-london']);
  });

  it('returns all jobs when no filters are selected', () => {
    expect(filterJobs(jobs, {}).map((job) => job.slug)).toEqual([
      'technology-remote',
      'technology-london',
      'finance-remote',
    ]);
  });

  it('returns an empty array when no jobs match', () => {
    expect(filterJobs(jobs, { department: 'Research' })).toEqual([]);
  });

  it('does not mutate the input array', () => {
    const original = [...jobs];
    filterJobs(jobs, { location: 'Remote' });
    expect(jobs).toEqual(original);
  });
});

describe('getUniqueJobValues', () => {
  const jobs = [
    makeJob('a', '2027-01-01', 'Technology', 'Remote'),
    makeJob('b', '2027-01-02', 'Finance', 'London'),
    makeJob('c', '2027-01-03', 'Technology', 'Amsterdam'),
  ];

  it('deduplicates and sorts department values', () => {
    expect(getUniqueJobValues(jobs, 'department')).toEqual(['Finance', 'Technology']);
  });

  it('deduplicates and sorts location values', () => {
    expect(getUniqueJobValues(jobs, 'location')).toEqual([
      'Amsterdam',
      'London',
      'Remote',
    ]);
  });
});

describe('formatPostedDate', () => {
  it('formats an ISO date as a readable string', () => {
    expect(formatPostedDate('2027-01-05')).toBe('January 5, 2027');
  });

  it('returns the raw value when the date is unparseable', () => {
    expect(formatPostedDate('not-a-date')).toBe('not-a-date');
  });
});
