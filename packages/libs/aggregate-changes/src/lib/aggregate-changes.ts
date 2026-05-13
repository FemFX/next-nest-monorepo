import { diffChars } from 'diff';
import { diff } from './diff';
import type { Difference } from './diff/types';
import { serialize } from './serialize';
import type { AuditEvent } from './types';

export function aggregateChanges(
	// biome-ignore lint: reason
	obj: Record<string, any> | any[],
	// biome-ignore lint: reason
	newObj: Record<string, any> | any[],
): AuditEvent[] {
	const differences = diff(obj, newObj);
	return differences.map(processChange);
}

export function processChange(difference: Difference): AuditEvent {
	const field: AuditEvent['field'] = {
		id: difference.path.join('.'),
		display: `${difference.path[difference.path.length - 1]}`,
	};

	switch (difference.type) {
		case 'REMOVE':
			return {
				diff: `<deleted>${serialize(difference.oldValue)}</deleted>`,
				field,
			};
		case 'CHANGE':
			if (
				typeof difference.oldValue === 'string' &&
				typeof difference.value === 'string'
			) {
				const diffString = diffChars(difference.oldValue, difference.value)
					.map((part) => {
						if (part.added) {
							return `<added>${serialize(part.value)}</added>`;
						}
						if (part.removed) {
							return `<deleted>${serialize(part.value)}</deleted>`;
						}
						return serialize(part.value);
					})
					.join('');
				if (diffString !== '') {
					return {
						diff: diffString,
						field,
					};
				}
			} else {
				if (difference.oldValue === null || difference.oldValue === undefined) {
					return {
						diff: `<added>${serialize(difference.value)}</added>`,
						field,
					};
				}
				if (difference.value === null || difference.value === undefined) {
					return {
						diff: `<deleted>${serialize(difference.oldValue)}</deleted>`,
						field,
					};
				}
			}
			return {
				diff: `<deleted>${serialize(difference.oldValue)}</deleted> <added>${serialize(difference.value)}</added>`,
				field,
			};
		case 'CREATE':
			return {
				diff: `<added>${serialize(difference.value)}</added>`,
				field,
			};
	}
}
