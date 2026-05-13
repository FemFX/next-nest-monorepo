import type { KeyboardEvent, MouseEvent } from 'react';

import type { NumberInputProps, NumberInputSize } from '../types';
import { b } from '../utils';
import { NumberInputChevron } from './number-input-chevron';

export function NumberInputControls({
	endContent,
	hideControls,
	readOnly,
	size,
	disabled,
	_value,
	max,
	min,
	onStep,
	onStepDone,
}: Pick<
	NumberInputProps,
	'endContent' | 'hideControls' | 'disabled' | 'max' | 'min'
> & {
	_value: string | number;
	readOnly?: boolean;
	onStep: (
		event: MouseEvent<HTMLElement> | KeyboardEvent<HTMLElement>,
		isIncrement: boolean,
	) => void;
	onStepDone: () => void;
	size: NumberInputSize;
}) {
	if (hideControls ?? readOnly) {
		return endContent;
	}

	return (
		<div
			className={b('controls', {
				size,
			})}
		>
			<button
				aria-hidden
				tabIndex={-1}
				type="button"
				className={b('left-control', {
					size,
				})}
				disabled={
					disabled ??
					(typeof _value === 'number' && max !== undefined && _value >= max)
				}
				onMouseDown={(event) => event.preventDefault()}
				onPointerLeave={onStepDone}
				onPointerUp={onStepDone}
				onPointerDown={(event) => {
					onStep(event, true);
				}}
			>
				<NumberInputChevron direction="up" size={size} />
			</button>
			<button
				aria-hidden
				tabIndex={-1}
				type="button"
				className={b('right-control', {
					size,
				})}
				disabled={
					disabled ??
					(typeof _value === 'number' && min !== undefined && _value <= min)
				}
				onMouseDown={(event) => event.preventDefault()}
				onPointerLeave={onStepDone}
				onPointerUp={onStepDone}
				onPointerDown={(event) => {
					onStep(event, false);
				}}
			>
				<NumberInputChevron direction="down" size={size} />
			</button>
		</div>
	);
}
