import dayjs from 'dayjs';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import 'dayjs/locale/ru';
dayjs.locale('ru');

export function formatPhoneNumber(value: string) {
	const phoneNumberObj = parsePhoneNumberFromString(value, 'RU');

	if (phoneNumberObj) {
		const formattedNumber = phoneNumberObj.formatInternational();

		return formattedNumber.replace(
			/(\+7)(\s)(\d{3})(\s)(\d{3})(\s)(\d{2})(\s)(\d{2})/,
			'$1 ($3) $5-$7-$9',
		);
	}

	return value;
}
export function formatDateDefault(
	input: string | Date | undefined | null | number,
) {
	return input ? dayjs(input).format('DD.MM.YYYY') : '—';
}
export function formatDate(
	input: string | Date | number,
	options?: { includeTime?: boolean; showExactTime?: boolean },
) {
	const date = dayjs(input);

	let format =
		date.year() === dayjs().year() && !options?.showExactTime
			? 'DD MMMM'
			: 'DD MMMM YYYY';

	if (options?.includeTime) {
		format += ', HH:mm';
	}

	return date.format(format).replaceAll('.', '');
}

const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;
const THREE_HOURS_IN_MILLISECONDS = 3 * 60 * 60 * 1000;

export function formatTimeAgo(input: string | Date | number) {
	const date = new Date(input);
	const now = Date.now();
	const unixTime = date.getTime();
	const today = new Date().setHours(0, 0, 0, 0);
	const yesterday = today - DAY_IN_MILLISECONDS;

	const delta = now - unixTime;

	if (delta <= THREE_HOURS_IN_MILLISECONDS) {
		const lastHours = formatLastHours(delta);

		if (lastHours) {
			return lastHours;
		}
	} else if (unixTime >= yesterday) {
		const relativeDay = formatRelativeDay(delta, now, today, yesterday);

		if (relativeDay) {
			const time = dayjs(date).format('HH:mm');

			return `${relativeDay} в ${time}`;
		}
	}

	return formatDate(date, { includeTime: true });
}
function formatRelativeDay(
	delta: number,
	now: number,
	today: number,
	yesterday: number,
): string | undefined {
	let day: number | undefined;

	if (delta <= now - today) {
		day = 0;
	} else if (delta <= now - yesterday) {
		day = -1;
	}

	return formatIntlRelativeTime(day, 'day');
}
const measures: { decrement: number; measure: Intl.RelativeTimeFormatUnit }[] =
	[
		{ measure: 'second', decrement: 1000 },
		{ measure: 'minute', decrement: 60 },
		{ measure: 'hour', decrement: 60 },
	];
function formatLastHours(delta: number): string | undefined {
	if (delta >= DAY_IN_MILLISECONDS) {
		return undefined;
	}

	let value = delta;
	let lastMeasure: Intl.RelativeTimeFormatUnit | undefined;

	for (const { measure, decrement } of measures) {
		const unrounded = value / decrement;

		if (unrounded < 1) {
			break;
		}

		value = Math.round(unrounded);
		lastMeasure = measure;
	}

	return formatIntlRelativeTime(-value, lastMeasure);
}
function formatIntlRelativeTime(
	value: number | undefined,
	unit: Intl.RelativeTimeFormatUnit | undefined,
) {
	if (!Intl.RelativeTimeFormat || value === undefined || unit === undefined) {
		return undefined;
	}

	return new Intl.RelativeTimeFormat('ru', {
		numeric: 'auto',
		style: 'long',
	}).format(value, unit);
}

export function formatPrice(price: number, options?: Intl.NumberFormatOptions) {
	const formatter = Intl.NumberFormat('ru', {
		style: 'currency',
		currency: 'RUB',
		maximumFractionDigits: 0,
		...options,
	});

	return formatter.format(price);
}

/**
 * Форматирование объема данных в читаемый вид.
 *
 * @param bytes - Количество байт.
 * @param si - Использовать метрическую систему (SI, единицы измерения кратные 1000) или нет.
 *             При значении false используется двоичная система (IEC, единицы кратные 1024).
 * @param dp - Количество знаков после запятой.
 */
export function formatFileSize(bytes: number | bigint, si = true, dp = 1) {
	const thresh = si ? 1000 : 1024;

	if (bytes < thresh) {
		return `${bytes.toString()} B`;
	}

	const units = si
		? ['КБ', 'МБ', 'ГБ', 'ТБ', 'ПБ', 'EB', 'ZB', 'YB']
		: ['KiB', 'MiB', 'GiB', 'TiB', 'PiB', 'EiB', 'ZiB', 'YiB'];
	let u = -1;
	let numBytes = Number(bytes);
	const r = 10 ** dp;

	do {
		numBytes /= thresh;
		++u;
	} while (Math.round(numBytes * r) / r >= thresh && u < units.length - 1);

	return `${numBytes.toFixed(dp)} ${units[u] ?? ''}`;
}
