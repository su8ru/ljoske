import { z } from 'astro/zod';

export const japanDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' });

export const date = z.iso.date();
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, '年月は YYYY-MM 形式で指定してください');
const dateOrMonth = date.or(month);
export const dateRange = z
  .object({ date: dateOrMonth, endDate: dateOrMonth.nullish() })
  .refine(
    ({ date, endDate }) => endDate == null || (date.length === endDate.length && date <= endDate),
    {
      path: ['endDate'],
      message: '終了日は開始日と同じ形式で開始日以降を指定し、終了未定なら null にしてください',
    },
  );

export type DateRange = z.infer<typeof dateRange>;

export interface Period {
  endDate: string | null;
  current: boolean;
  futureEnd: boolean;
}

export function getPeriod({ date, endDate }: DateRange, today: string): Period | undefined {
  // 省略は単発の記録、null は終了未定の期間。
  if (endDate === undefined) return undefined;
  // 年月だけの期間は終了月の末日まで進行中とする。
  const asOf = today.slice(0, date.length);
  return {
    endDate,
    current: date <= asOf && (endDate === null || asOf <= endDate),
    futureEnd: endDate !== null && asOf < endDate,
  };
}

export function currentFirst(a?: Period, b?: Period) {
  return Number(b?.current ?? false) - Number(a?.current ?? false);
}

export function yearRange({ date, endDate }: DateRange) {
  const year = date.slice(0, 4);
  const endYear = endDate == null ? endDate : endDate.slice(0, 4);
  return { date: year, endDate: endYear === year ? undefined : endYear };
}
