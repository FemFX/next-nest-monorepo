import type { ComponentPropsWithoutRef } from 'react';

import { ChevronDown, ChevronUp } from '@gravity-ui/icons';

import type { NumberInputSize } from '../types';
import { b } from '../utils';

interface ChevronProps extends ComponentPropsWithoutRef<'svg'> {
	direction: 'up' | 'down';
	size: NumberInputSize;
}

export function NumberInputChevron({
	direction,
	style,
	size,
	...others
}: ChevronProps) {
	const chevronSizeMap: Record<NumberInputSize, number> = {
		s: 11,
		m: 12,
		l: 14,
		xl: 15,
	};

	if (direction === 'up') {
		return (
			<ChevronUp
				className={b('control-arrow')}
				style={{
					width: chevronSizeMap[size],
					height: chevronSizeMap[size],
					...style,
				}}
				{...others}
			/>
		);
	}

	return (
		<ChevronDown
			className={b('control-arrow')}
			style={{
				width: chevronSizeMap[size],
				height: chevronSizeMap[size],
				...style,
			}}
			{...others}
		/>
	);
}
