import { currentFirst, getPeriod, japanDate, type DateRange, type Period } from './date';

interface Entry {
  id: string;
  data: DateRange;
}

function sortDate({ data, period }: Entry & { period?: Period }) {
  return period?.current ? data.date : (data.endDate ?? data.date);
}

export function sortWorks<T extends Entry>(works: readonly T[], now = new Date()) {
  const today = japanDate.format(now);
  return works
    .map((work) => ({ ...work, period: getPeriod(work.data, today) }))
    .sort(
      (a, b) =>
        currentFirst(a.period, b.period) ||
        sortDate(b).localeCompare(sortDate(a)) ||
        a.id.localeCompare(b.id, 'ja'),
    );
}
