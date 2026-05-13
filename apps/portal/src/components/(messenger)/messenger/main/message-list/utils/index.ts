import { parseUserAgent } from '@manage-easy/user-agent';

type SenderGroup = {
	sender: { isOutgoing: boolean; name: string };
	messages: ApiMessage[];
};

export type MessageDateGroup = {
	originalDate: number;
	datetime: number;
	senderGroups: SenderGroup[];
};

export function groupMessages(messages: ApiMessage[]) {
	if (messages.length === 0) {
		return [];
	}

	let currentSenderGroup: SenderGroup = {
		sender: {
			isOutgoing: messages[0].isOutgoing,
			name: messages[0].senderName,
		},
		messages: [],
	};
	let currentDateGroup = {
		originalDate: messages[0].date,
		datetime: getDayStartAt(messages[0].date),
		senderGroups: [currentSenderGroup],
	};

	const dateGroups: MessageDateGroup[] = [currentDateGroup];

	messages.forEach((message, index) => {
		currentSenderGroup.messages.push(message);

		const nextMessage = messages[index + 1];
		if (nextMessage) {
			const nextMessageDayStartsAt = getDayStartAt(nextMessage.date);
			if (currentDateGroup.datetime !== nextMessageDayStartsAt) {
				currentDateGroup = {
					originalDate: nextMessage.date,
					datetime: nextMessageDayStartsAt,
					senderGroups: [],
				};
				dateGroups.push(currentDateGroup);

				currentSenderGroup = {
					sender: {
						isOutgoing: nextMessage.isOutgoing,
						name: nextMessage.senderName,
					},
					messages: [],
				};
				currentDateGroup.senderGroups.push(currentSenderGroup);
			} else if (
				// other sender
				message.senderId !== nextMessage.senderId ||
				// other in-out
				message.isOutgoing !== nextMessage.isOutgoing
			) {
				currentSenderGroup = {
					sender: {
						isOutgoing: nextMessage.isOutgoing,
						name: nextMessage.senderName,
					},
					messages: [],
				};
				currentDateGroup.senderGroups.push(currentSenderGroup);
			}
		}
	});

	return dateGroups;
}

function getDayStart(datetime: number | Date) {
	const date = new Date(datetime);
	date.setHours(0, 0, 0, 0);
	return date.getTime();
}

function getDayStartAt(datetime: number | Date) {
	return getDayStart(datetime);
}

export interface ApiMessage {
	id: number;
	content: {
		text: string;
	};
	date: number;
	isOutgoing: boolean;
	senderId: number;
	senderName: string;
	forwardInfo?: {
		fromId?: string;
	};
}

type OrderDirection = 'asc' | 'desc';

// biome-ignore lint: reason
type OrderCallback<T> = (_member: T) => any;

export function orderBy<T>(
	collection: T[],
	orderRule: keyof T | OrderCallback<T> | (keyof T | OrderCallback<T>)[],
	mode: OrderDirection | [OrderDirection, OrderDirection] = 'asc',
): T[] {
	function compareValues(
		a: T,
		b: T,
		currentOrderRule: keyof T | OrderCallback<T>,
		isAsc: boolean,
	) {
		const aValue =
			(typeof currentOrderRule === 'function'
				? currentOrderRule(a)
				: a[currentOrderRule]) || 0;
		const bValue =
			(typeof currentOrderRule === 'function'
				? currentOrderRule(b)
				: b[currentOrderRule]) || 0;

		return isAsc ? aValue - bValue : bValue - aValue;
	}

	if (Array.isArray(orderRule)) {
		const [mode1, mode2] = Array.isArray(mode) ? mode : [mode, mode];
		const [orderRule1, orderRule2] = orderRule;
		const isAsc1 = mode1 === 'asc';
		const isAsc2 = mode2 === 'asc';

		return collection.sort((a, b) => {
			return (
				compareValues(a, b, orderRule1, isAsc1) ||
				compareValues(a, b, orderRule2, isAsc2)
			);
		});
	}

	const isAsc = mode === 'asc';
	return collection.sort((a, b) => {
		return compareValues(a, b, orderRule, isAsc);
	});
}

function toIsoString(date: Date) {
	return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

export function formatHumanDate(
	datetime: number | Date,
	isShort = false,
	noWeekdays = false,
	isUpperFirst?: boolean,
) {
	const date = typeof datetime === 'number' ? new Date(datetime) : datetime;

	const today = new Date(getDayStart(new Date()));

	if (!noWeekdays) {
		if (toIsoString(date) === toIsoString(today)) {
			return (isUpperFirst || !isShort ? upperFirst : lowerFirst)('Сегодня');
		}

		const yesterday = new Date(today);
		yesterday.setDate(today.getDate() - 1);
		if (toIsoString(date) === toIsoString(yesterday)) {
			return (isUpperFirst || !isShort ? upperFirst : lowerFirst)('Вчера');
		}

		const weekAgo = new Date(today);
		const weekAhead = new Date(today);
		weekAgo.setDate(today.getDate() - 7);
		weekAhead.setDate(today.getDate() + 7);
		if (date >= weekAgo && date <= weekAhead) {
			const weekDayString = formatWeekday(date.getDay(), isShort);
			return (isUpperFirst || !isShort ? upperFirst : lowerFirst)(
				weekDayString,
			);
		}
	}

	const noYear = date.getFullYear() === today.getFullYear();
	const formattedDate = formatDateToString(
		date,
		'ru',
		noYear,
		isShort ? 'short' : 'long',
	);

	return (isUpperFirst || !isShort ? upperFirst : lowerFirst)(formattedDate);
}

function lowerFirst(str: string) {
	return `${str[0].toLowerCase()}${str.slice(1)}`;
}

function upperFirst(str: string) {
	return `${str[0].toUpperCase()}${str.slice(1)}`;
}

function formatDateToString(
	datetime: Date | number,
	locale = 'ru-RU',
	noYear = false,
	monthFormat: 'short' | 'long' | 'numeric' = 'short',
	noDay = false,
) {
	const date = typeof datetime === 'number' ? new Date(datetime) : datetime;
	const dayStartAt = getDayStartAt(date);

	return formatDayToStringWithCache(
		dayStartAt,
		locale,
		noYear,
		monthFormat,
		noDay,
	);
}

const formatDayToStringWithCache = (
	dayStartAt: number | Date,
	locale: string,
	noYear?: boolean,
	monthFormat: 'short' | 'long' | 'numeric' = 'short',
	noDay?: boolean,
) => {
	return new Date(dayStartAt).toLocaleString(locale, {
		year: noYear ? undefined : 'numeric',
		month: monthFormat,
		day: noDay ? undefined : 'numeric',
	});
};

const WEEKDAYS_FULL = [
	'Воскресенье',
	'Понедельник',
	'Вторник',
	'Среда',
	'Четверг',
	'Пятница',
	'Суббота',
];
const WEEKDAYS_SHORT = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];

function formatWeekday(day: number, isShort = false) {
	return isShort ? WEEKDAYS_SHORT[day] : WEEKDAYS_FULL[day];
}

export async function preventMessageInputBlur(
	e: React.MouseEvent<HTMLElement>,
	withBubbling = false,
) {
	const { platform } = await parseUserAgent();
	if (
		platform === 'ios' ||
		!document.activeElement ||
		document.activeElement.id !== 'editable-message-text' ||
		(!withBubbling && e.target !== e.currentTarget)
	) {
		return;
	}

	e.preventDefault();
}

export function formatTime(datetime: number | Date) {
	const date = typeof datetime === 'number' ? new Date(datetime) : datetime;

	return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}
