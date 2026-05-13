import type { ArchitecturalProjectStatus } from './ArchitecturalProjectStatus';
import type { Priority } from './Priority';

export type UpdateArchitecturalProjectDto = {
	/**
	 * @description Id обложки
	 */
	coverId?: string | null;
	/**
	 * @type string | undefined
	 */
	priority?: Priority;
	/**
	 * @type string | undefined
	 */
	status?: ArchitecturalProjectStatus;
	/**
	 * @description Название проекта
	 * @type string | undefined
	 */
	title?: string;
	description?: string | null;
	notes?: string | null;
	deadline?: (Date | Date | number | Date) | null;
	clientId?: number | null;
	/**
	 * @description Запись архивирована?
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
	/**
	 * @description Сумма контракта
	 * @type number | undefined
	 */
	contractAmount?: number;
	/**
	 * @description Длительность контракта
	 * @type number | undefined
	 */
	contractDuration?: number;
	contractNumber?: string | null;
	contractSignedDate?: (Date | Date | number | Date) | null;
	contractDeadline?: (Date | Date | number | Date) | null;
	/**
	 * @description Требования заказчика
	 * @type string | undefined
	 */
	requirements?: string;
	/**
	 * @description Итоговые характеристики
	 * @type string | undefined
	 */
	specification?: string;
	/**
	 * @default false
	 * @type boolean | undefined
	 */
	isContractSigned?: boolean;
	companyId?: number | null;
};
