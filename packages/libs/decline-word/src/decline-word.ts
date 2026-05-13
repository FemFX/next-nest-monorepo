export interface DeclineWordConfig {
	base?: string;
	one?: string;
	two?: string;
	five?: string;
}

export function declineWord(count: number, config: DeclineWordConfig) {
	const n = Math.abs(count);
	const lastTwoDigits = n % 100;
	const lastDigit = n % 10;

	const pluralSuffix = config.two ?? (config.base?.match(/[a-z]/i) ? 's' : '');

	if (lastTwoDigits > 10 && lastTwoDigits < 20) {
		return `${config.base ?? ''}${config.five ?? pluralSuffix}`;
	}

	if (lastDigit === 1) {
		return `${config.base ?? ''}${config.one ?? ''}`;
	}

	if (lastDigit >= 2 && lastDigit <= 4) {
		return `${config.base ?? ''}${config.two ?? pluralSuffix}`;
	}

	return `${config.base ?? ''}${config.five ?? pluralSuffix}`;
}

export const declineWrapper = (config: DeclineWordConfig) => (n: number) =>
	declineWord(n, config);
