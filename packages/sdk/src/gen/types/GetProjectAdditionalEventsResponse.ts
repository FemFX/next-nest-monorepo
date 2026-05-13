import type { AuditTrailEventType } from './AuditTrailEventType';
import type { UserEntity } from './UserEntity';

export type GetProjectAdditionalEventsResponse = {
	/**
	 * @description Id
	 * @type number
	 */
	id: number;
	/**
	 * @type string
	 */
	action: string;
	/**
	 * @type array
	 */
	changes: {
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
	}[];
	/**
	 * @type object | undefined
	 */
	user?: UserEntity;
	/**
	 * @description Дата создания
	 */
	createdAt: Date | Date | number | Date;
}[];
