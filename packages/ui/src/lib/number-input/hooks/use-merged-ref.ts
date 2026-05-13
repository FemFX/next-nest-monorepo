import type React from 'react';
import { useCallback } from 'react';

type PossibleRef<T> = React.Ref<T> | undefined;

export function assignRef<T>(ref: PossibleRef<T>, value: T) {
	if (typeof ref === 'function') {
		ref(value);
	} else if (typeof ref === 'object' && ref !== null && 'current' in ref) {
		(ref as React.RefObject<T>).current = value;
	}
}

export function mergeRefs<T>(...refs: PossibleRef<T>[]) {
	return (node: T | null) => {
		for (const ref of refs) {
			assignRef(ref, node);
		}
	};
}

export function useMergedRef<T>(...refs: PossibleRef<T>[]) {
	return useCallback(mergeRefs(...refs), refs);
}
