import dayjs from 'dayjs';

export function prepareDate(value: Date | null | undefined): string | null {
	if (!value) {
		return null;
	}
	return dayjs(value).format('DD.MM.YYYY');
}
