'use client';

import { useCallback, useMemo } from 'react';

import get from 'lodash/get';
import type { FieldValues, Path, PathValue } from '../types';

import { useEditable } from './use-editable';

export function useEditableFieldInput<T extends FieldValues>(path: Path<T>) {
	const { formState, onUpdate } = useEditable<T>();

	const value = useMemo(
		() => get(formState, path) as PathValue<T, Path<T>>,
		[formState, path],
	);

	const handleChange = useCallback(
		(newValue: PathValue<T, Path<T>>) => {
			onUpdate(path as string, newValue);
		},
		[onUpdate, path],
	);

	return {
		value,
		handleChange,
	};
}
