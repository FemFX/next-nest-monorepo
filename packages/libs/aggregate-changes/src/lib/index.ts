export type { AuditEvent } from './types';
export { aggregateChanges, processChange } from './aggregate-changes';
export { diff } from './diff';
export type {
	Difference,
	DifferenceCreate,
	DifferenceChange,
	DifferenceRemove,
} from './diff/types';
export { serialize } from './serialize';
