import type { ReactNode } from 'react';

import { Text } from '@gravity-ui/uikit';

import { EmptyColumnSymbol } from './constants';

export function BaseColumn<T>({
	value,
	renderValue,
}: {
	value: T | null | undefined;
	renderValue: (value: T) => ReactNode;
}) {
	if (Array.isArray(value) && value.length === 0) {
		return <Text variant="body-1">{EmptyColumnSymbol}</Text>;
	}
	if (!Array.isArray(value) && !value) {
		return <Text variant="body-1">{EmptyColumnSymbol}</Text>;
	}

	return renderValue(value);
}
