import type { AuditTrailEventType } from './AuditTrailEventType';

export type AuditTrailEvent = {
	/**
	 * @type string
	 */
	field: string;
	/**
	 * @type array
	 */
	path: (string | number)[];
	/**
	 * @type string
	 */
	eventType: AuditTrailEventType;
	oldValue?: unknown;
	newValue?: unknown;
};
