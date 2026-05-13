import type { ArchitecturalProjectStatus } from './ArchitecturalProjectStatus';
import type { Priority } from './Priority';

export type CreateArchitecturalProjectDto = {
	/**
	 * @description Id обложки
	 */
	coverId?: string | null;
	/**
	 * @type string
	 */
	priority: Priority;
	/**
	 * @type string
	 */
	status: ArchitecturalProjectStatus;
	/**
	 * @description Название проекта
	 * @type string
	 */
	title: string;
	description?: string | null;
	notes?: string | null;
	deadline?: (Date | Date | number | Date) | null;
	clientId?: number | null;
	/**
	 * @description Запись архивирована?
	 * @type boolean
	 */
	isArchived: boolean;
	/**
	 * @description Сумма контракта
	 * @type number
	 */
	contractAmount: number;
	/**
	 * @description Длительность контракта
	 * @type number
	 */
	contractDuration: number;
	contractNumber?: string | null;
	contractSignedDate?: (Date | Date | number | Date) | null;
	contractDeadline?: (Date | Date | number | Date) | null;
	companyId?: number | null;
};
