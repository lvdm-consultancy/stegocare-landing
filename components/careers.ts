/** Locale-relative path of the careers page; prefix with `/${locale}`. */
export const CAREERS_PATH = "/careers";

export interface JobOpening {
  /** Stable key; also used for the translated `careersPage.jobs.<id>` strings. */
  id: string;
  /** Public LinkedIn job URL (jobs/view), not the recruiter "hiring/plan" link. */
  applyUrl: string;
}

/**
 * Open positions. The hero "we're hiring" pill only shows while this list is
 * non-empty; the careers page falls back to an open-application note.
 */
export const JOB_OPENINGS: JobOpening[] = [
  {
    id: "softwareEngineer",
    applyUrl: "https://www.linkedin.com/jobs/view/4500683415/",
  },
];
