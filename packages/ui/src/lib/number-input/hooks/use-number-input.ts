import type React from 'react';
import { useRef } from 'react';

import type { NumberFormatValues, OnValueChange } from 'react-number-format';

import {
	leadingZerosPattern,
	partialNegativeNumberPattern,
} from '../constants';
import type { NumberInputProps } from '../types';
import { clamp, getDecrementedValue, isInRange, isValidNumber } from '../utils';
import { assignRef } from './use-merged-ref';
import { useUncontrolled } from './use-uncontrolled';

export function useNumberInput(props: NumberInputProps) {
	const {
		onChange,
		onValueChange,
		value,
		defaultValue,
		max,
		min,
		step = 1,
		endContent,
		errorPlacement,
		hideControls = typeof endContent !== 'undefined' ||
			errorPlacement === 'inside',
		isAllowed: propIsAllowed,
		clampBehavior = 'blur',
		onBlur: propOnBlur,
		allowDecimal = true,
		onKeyDown,
		handlersRef,
		startValue = 0,
		allowNegative = true,
		stepHoldInterval,
		stepHoldDelay,
		allowLeadingZeros,
		controlProps,
		size = 'm',
		...others
	} = props;

	const [_value, setValue] = useUncontrolled({
		value,
		defaultValue,
		onChange,
	});

	const shouldUseStepInterval =
		stepHoldDelay !== undefined && stepHoldInterval !== undefined;
	const inputRef = useRef<HTMLInputElement>(null);
	const onStepTimeoutRef = useRef<number | null>(null);
	const stepCountRef = useRef<number>(0);

	const handleValueChange: OnValueChange = (payload, event) => {
		if (event.source === 'event') {
			setValue(
				isValidNumber(payload.floatValue) &&
					!partialNegativeNumberPattern.test(payload.value) &&
					!(allowLeadingZeros ? leadingZerosPattern.test(payload.value) : false)
					? payload.floatValue
					: payload.value,
			);
		}
		onValueChange?.(payload, event);
	};

	const incrementRef = useRef<() => void>(() => {
		if (typeof _value !== 'number' || Number.isNaN(_value)) {
			setValue(clamp(startValue, min, max));
		} else if (max === undefined) {
			setValue(_value + step);
		} else {
			setValue(_value + step <= max ? _value + step : max);
		}
	});

	const decrementRef = useRef<() => void>(() => {
		if (typeof _value !== 'number' || Number.isNaN(_value)) {
			setValue(clamp(startValue, min, max));
		} else {
			setValue(
				getDecrementedValue({ value: _value, min, step, allowNegative }),
			);
		}
	});

	const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
		onKeyDown?.(event);

		if (controlProps?.readOnly) {
			return;
		}

		if (event.key === 'ArrowUp') {
			event.preventDefault();
			if (incrementRef.current) {
				incrementRef.current();
			}
		}

		if (event.key === 'ArrowDown') {
			event.preventDefault();
			if (decrementRef.current) {
				decrementRef.current();
			}
		}
	};

	assignRef(handlersRef, {
		increment: incrementRef.current,
		decrement: decrementRef.current,
	});

	const onStepHandleChange = (isIncrement: boolean) => {
		if (isIncrement) {
			if (incrementRef.current) {
				incrementRef.current();
			}
		} else if (decrementRef.current) {
			decrementRef.current();
		}

		stepCountRef.current += 1;
	};

	const onStepLoop = (isIncrement: boolean) => {
		onStepHandleChange(isIncrement);

		if (shouldUseStepInterval) {
			const interval =
				typeof stepHoldInterval === 'number'
					? stepHoldInterval
					: stepHoldInterval(stepCountRef.current);
			onStepTimeoutRef.current = window.setTimeout(
				() => onStepLoop(isIncrement),
				interval,
			);
		}
	};

	const onStep = (
		event: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>,
		isIncrement: boolean,
	) => {
		event.preventDefault();
		inputRef.current?.focus();
		onStepHandleChange(isIncrement);
		if (shouldUseStepInterval) {
			onStepTimeoutRef.current = window.setTimeout(
				() => onStepLoop(isIncrement),
				stepHoldDelay,
			);
		}
	};

	const onStepDone = () => {
		if (onStepTimeoutRef.current) {
			window.clearTimeout(onStepTimeoutRef.current);
		}
		onStepTimeoutRef.current = null;
		stepCountRef.current = 0;
	};

	const isAllowed = (val: NumberFormatValues) => {
		if (clampBehavior === 'strict') {
			if (propIsAllowed) {
				return propIsAllowed(val) && isInRange(val.floatValue, min, max);
			}

			return isInRange(val.floatValue, min, max);
		}

		return propIsAllowed ? propIsAllowed(val) : true;
	};

	const onBlur = (event: React.FocusEvent<HTMLInputElement>) => {
		propOnBlur?.(event);
		if (clampBehavior === 'blur' && typeof _value === 'number') {
			const clampedValue = clamp(_value, min, max);
			if (clampedValue !== _value) {
				setValue(clamp(_value, min, max));
			}
		}
	};

	return {
		onBlur,
		isAllowed,
		onStepDone,
		onStep,
		handleKeyDown,
		handleValueChange,
		size,
		hideControls,
		allowDecimal,
		allowLeadingZeros,
		controlProps,
		endContent,
		errorPlacement,
		allowNegative,
		_value,
		max,
		min,
		inputRef,
		...others,
	};
}
