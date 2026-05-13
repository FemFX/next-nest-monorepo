import dayjs from 'dayjs';

import 'dayjs/locale/ru';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import duration from 'dayjs/plugin/duration';
import isBetween from 'dayjs/plugin/isBetween';
import isToday from 'dayjs/plugin/isToday';
import isTomorrow from 'dayjs/plugin/isTomorrow';
import isoWeek from 'dayjs/plugin/isoWeek';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import minmax from 'dayjs/plugin/minMax';
import relativeTime from 'dayjs/plugin/relativeTime';
import timeZone from 'dayjs/plugin/timezone';
import toArray from 'dayjs/plugin/toArray';
import utc from 'dayjs/plugin/utc';
import weekOfYear from 'dayjs/plugin/weekOfYear';

dayjs.locale('ru');

dayjs.extend(relativeTime);
dayjs.extend(isoWeek);
dayjs.extend(weekOfYear);
dayjs.extend(customParseFormat);
dayjs.extend(isBetween);
dayjs.extend(isToday);
dayjs.extend(localizedFormat);
dayjs.extend(timeZone);
dayjs.extend(toArray);
dayjs.extend(utc);
dayjs.extend(minmax);
dayjs.extend(duration);
dayjs.extend(isTomorrow);

export function isThisWeek(date: Date) {
	const now = dayjs();
	const inputDate = dayjs(date);
	return now.week() === inputDate.week() && now.year() === inputDate.year();
}

export function isThisYear(date: Date) {
	return dayjs().year() === dayjs(date).year();
}

export function monthDiff(firstMonth: Date, lastMonth: Date) {
	return dayjs(lastMonth).diff(dayjs(firstMonth), 'month');
}

export function dayDiff(startDate: string | Date, endDate: string | Date) {
	return dayjs(endDate).diff(dayjs(startDate), 'day') + 1;
}

export function getDaysInMonth(year: number, month: number) {
	return dayjs(`${year}-${month}`, 'YYYY-MM').daysInMonth();
}

export function getDayOfWeek(year: number, month: number, day: number) {
	const daysOfTheWeekArr = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
	return daysOfTheWeekArr[dayjs(`${year}-${month}-${day}`).day()];
}

export function createFormattedDateFromStr(
	year: number,
	month: number,
	day: number,
) {
	return dayjs(`${year}-${month}-${day}`, 'YYYY-M-D').format('YYYY-MM-DD');
}

export function toShortDate(input: Date) {
	const date = dayjs(input);
	const currentYear = dayjs().year();
	const dateYear = date.year();

	return date.format(dateYear === currentYear ? 'DD MMM' : 'DD.MM.YY');
}

export function getDateDiff(start: Date, end: Date) {
	return dayjs(start).to(dayjs(end).add(1, 'day'), true);
}

export const monthNames = [
	'Январь',
	'Февраль',
	'Март',
	'Апрель',
	'Май',
	'Июнь',
	'Июль',
	'Август',
	'Сентябрь',
	'Октябрь',
	'Ноябрь',
	'Декабрь',
];

// export type Dayjs = dayjs.Dayjs;

export type { ConfigType } from 'dayjs';

// biome-ignore lint: reason
export default dayjs;
