'use client';

import type { NumberInputProps as BaseNumberInputProps } from '@gravity-ui/uikit';
import { NumericFormat } from 'react-number-format';

import type { NumericFormatProps } from 'react-number-format';

export type NumberInputPin = BaseNumberInputProps['pin'];
export type NumberInputSize = BaseNumberInputProps['size'];
export type NumberInputView = BaseNumberInputProps['view'];

export type NumberInputProps = {
	/** Determines whether the value should be formatted as a price, including thousands separators and fixed decimal places. */
	priceFormat?: boolean;
} & BaseNumberInputProps &
	Pick<
		NumericFormatProps,
		| 'prefix'
		| 'suffix'
		| 'fixedDecimalScale'
		| 'decimalScale'
		| 'decimalSeparator'
		| 'allowedDecimalSeparators'
		| 'allowNegative'
		| 'isAllowed'
		| 'thousandsGroupStyle'
		| 'valueIsNumericString'
		| 'allowLeadingZeros'
		| 'onValueChange'
		| 'thousandSeparator'
	>;
import { NumberInput as BaseNumberInput } from '@gravity-ui/uikit';

export function NumberInput({
	priceFormat,
	allowedDecimalSeparators = [',', '.'],
	allowDecimal,
	decimalScale,
	onUpdate,
	onValueChange,
	...props
}: NumberInputProps) {
	return (
		<NumericFormat
			{...props}
			customInput={BaseNumberInput}
			decimalScale={allowDecimal ? decimalScale : 0}
			thousandSeparator={priceFormat ? ' ' : undefined}
			suffix={priceFormat ? ' ₽' : undefined}
			onValueChange={(values, sourceInfo) => {
				onValueChange?.(values, sourceInfo);
				onUpdate?.(values.floatValue ?? null);
			}}
		/>
	);
}
