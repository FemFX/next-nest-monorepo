import type React from 'react';

export interface ForProps<T> {
	/**
	 * The array to iterate over
	 */
	each: T[] | undefined;
	/**
	 * The fallback content to render when the array is empty
	 */
	fallback?: React.ReactNode;
	/**
	 * The render function to render each item in the array
	 */
	children: (item: T, index: number) => React.ReactNode;
}

export function For<T>(props: ForProps<T>): React.ReactNode {
	const { each, fallback, children } = props;

	if (each?.length === 0) {
		return fallback || null;
	}

	return each?.map(children);
}
