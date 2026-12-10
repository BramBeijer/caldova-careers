import { describe, it, expect } from 'vitest';
import { sortByNewest, formatPostedDate, summarizeJobs } from './jobs';
import type { Job } from '../types/job';

function makeJob(slug: string, postedDate: string, department = 'Technology'): Job {
    return {
        slug,
        title: `Role ${slug}`,
        department,
        location: 'Remote',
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

describe('summarizeJobs', () => {
    it('counts total roles and distinct departments', () => {
        const jobs = [
            makeJob('a', '2027-01-01', 'Engineering'),
            makeJob('b', '2027-01-02', 'Engineering'),
            makeJob('c', '2027-01-03', 'Finance'),
            makeJob('d', '2027-01-04', 'Sales'),
        ];
        expect(summarizeJobs(jobs)).toEqual({ totalRoles: 4, departmentCount: 3 });
    });

    it('returns zeros for an empty job list', () => {
        expect(summarizeJobs([])).toEqual({ totalRoles: 0, departmentCount: 0 });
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
