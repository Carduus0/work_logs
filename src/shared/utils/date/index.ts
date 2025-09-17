import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import 'dayjs/locale/ru';
import 'dayjs/locale/en';

dayjs.extend(utc);
dayjs.extend(timezone);

export const getUserTimeZone = () => {
  return Intl.DateTimeFormat().resolvedOptions().timeZone;
};

export const formatDateWithLocale = (
  date: dayjs.Dayjs | string | number | Date | null | undefined,
  format: string,
  locale: string = 'ru'
): string => {
  if (!date) {
    return '-';
  }
  return dayjs(date).locale(locale).format(format);
};

export const formatUTCDateWithUserTimezone = (
  date: dayjs.Dayjs | string | number | Date | null | undefined,
  format: string,
  locale: string = 'ru'
): string => {
  if (!date) {
    return '-';
  }
  const userTimeZone = getUserTimeZone();
  return dayjs.utc(date).tz(userTimeZone).locale(locale).format(format);
};

// Константы форматов
export const DATE_FORMAT_DD_MM_YYYY = 'DD.MM.YYYY';
export const DATE_FORMAT_YYYY_MM_DD_HH_MM = 'YYYY-MM-DD HH:mm';
export const DATE_FORMAT_DD_MM_YYYY_HH_MM = 'DD.MM.YYYY HH:mm';
export const DATE_FORMAT_MM_DD_YYYY = 'MM/DD/YYYY';
export const DATE_FORMAT_MM_DD_YYYY_HH_MM = 'MM/DD/YYYY HH:mm';

export const DDMMYYYY = (date: dayjs.Dayjs | string | number | Date | null | undefined): string => {
  return formatDateWithLocale(date, DATE_FORMAT_DD_MM_YYYY);
};
