import { DAYS_OF_WEEK } from "./constants";

export function sortDaysOfWeek(days: string[]): string[] {
  return [...days].sort((a, b) => {
    const indexA = DAYS_OF_WEEK.indexOf(a as (typeof DAYS_OF_WEEK)[number]);
    const indexB = DAYS_OF_WEEK.indexOf(b as (typeof DAYS_OF_WEEK)[number]);
    return indexA - indexB;
  });
}
