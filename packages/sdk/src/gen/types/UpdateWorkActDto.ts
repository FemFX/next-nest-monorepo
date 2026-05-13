import type { WorkActStatus } from './WorkActStatus';

export type UpdateWorkActDto = {
	comment?: string | null;
	/**
	 * @type string | undefined
	 */
	status?: WorkActStatus;
	date?: (Date | Date | number | Date) | null;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	subcontractorId?: number;
};
