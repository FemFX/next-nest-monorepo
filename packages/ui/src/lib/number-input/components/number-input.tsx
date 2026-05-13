import { TextInput } from '@gravity-ui/uikit';
import { NumericFormat } from 'react-number-format';

import { useMergedRef } from '../hooks/use-merged-ref';
import { useNumberInput } from '../hooks/use-number-input';
import '../styles.scss';
import { RefObject } from 'react';
import type { NumberInputProps } from '../types';
import { b } from '../utils';
import { NumberInputControls } from './controls';

export const NumberInput = ({
	priceFormat,
	suffix,
	...props
}: NumberInputProps) => {
	const {
		_value,
		inputRef,
		onBlur,
		isAllowed,
		onStepDone,
		onStep,
		handleKeyDown,
		handleValueChange,
		size,
		hideControls,
		allowDecimal,
		disabled,
		className,
		allowLeadingZeros,
		controlProps,
		endContent,
		errorPlacement,
		allowNegative,
		max,
		min,
		decimalScale,
		onUpdate,
		...others
	} = useNumberInput(props);

	const ref = useMergedRef(
		props.controlRef as RefObject<HTMLInputElement>,
		inputRef,
	);

	return (
		<NumericFormat
			allowNegative={allowNegative}
			className={b({}, className)}
			customInput={TextInput}
			errorPlacement={errorPlacement}
			size={size}
			{...others}
			allowLeadingZeros={allowLeadingZeros}
			allowedDecimalSeparators={[',', '.']}
			controlProps={controlProps}
			controlRef={ref}
			decimalScale={allowDecimal ? decimalScale : 0}
			disabled={disabled}
			getInputRef={ref}
			isAllowed={isAllowed}
			value={_value}
			thousandSeparator={priceFormat ? ' ' : undefined}
			suffix={priceFormat ? ' ₽' : suffix}
			endContent={
				<NumberInputControls
					_value={_value}
					disabled={disabled}
					endContent={endContent}
					hideControls={hideControls}
					max={max}
					min={min}
					readOnly={controlProps?.readOnly}
					size={size}
					onStep={onStep}
					onStepDone={onStepDone}
				/>
			}
			onBlur={onBlur}
			onKeyDown={handleKeyDown}
			onValueChange={(values, sourceInfo) => {
				handleValueChange?.(values, sourceInfo);
				onUpdate?.(values.value);
			}}
		/>
	);
};
