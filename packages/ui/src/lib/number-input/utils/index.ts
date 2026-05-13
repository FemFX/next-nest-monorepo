import { withNaming } from '@bem-react/classname';

const block = withNaming({ n: 'g-', e: '__', m: '_' });
export const b = block('number-input');

export function getDecrementedValue({
	value,
	min,
	step = 1,
	allowNegative,
}: {
	value: number;
	min: number | undefined;
	step: number | undefined;
	allowNegative: boolean | undefined;
}) {
	const nextValue = value - step;

	if (min !== undefined && nextValue < min) {
		return min;
	}

	if (!allowNegative && nextValue < 0 && min === undefined) {
		return value;
	}

	if (min !== undefined && min >= 0 && nextValue <= min) {
		return nextValue;
	}

	return nextValue;
}

export function isInRange(
	value: number | undefined,
	min: number | undefined,
	max: number | undefined,
) {
	if (value === undefined) {
		return true;
	}

	const minValid = min === undefined || value >= min;
	const maxValid = max === undefined || value <= max;

	return minValid && maxValid;
}

export function isValidNumber(
	value: number | string | undefined,
): value is number {
	return (
		(typeof value === 'number'
			? value < Number.MAX_SAFE_INTEGER
			: !Number.isNaN(Number(value))) && !Number.isNaN(value)
	);
}

export function clamp(
	value: number,
	min: number | undefined,
	max: number | undefined,
) {
	if (min === undefined && max === undefined) {
		return value;
	}

	if (min !== undefined && max === undefined) {
		return Math.max(value, min);
	}

	if (min === undefined && max !== undefined) {
		return Math.min(value, max);
	}

	// @ts-ignore
	return Math.min(Math.max(value, min), max);
}
