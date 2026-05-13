import type { Priority } from './Priority';
import type { ProjectStatus } from './ProjectStatus';

export type UpdateProjectDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	/**
	 * @description Сортировка
	 * @type number | undefined
	 */
	order?: number;
	/**
	 * @description Обложка
	 */
	coverId?: string | null;
	description?: string | null;
	notes?: string | null;
	/**
	 * @description Адрес
	 * @type string | undefined
	 */
	address?: string;
	/**
	 * @description Кадастровый номер
	 * @type string | undefined
	 */
	cadastralNumber?: string;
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
	/**
	 * @description Дата подписания контракта
	 */
	contractSignedDate?: (Date | Date | number | Date) | null;
	/**
	 * @description Крайний срок по договору
	 */
	contractDeadline?: (Date | Date | number | Date) | null;
	/**
	 * @default false
	 * @type boolean | undefined
	 */
	isContractSigned?: boolean;
	/**
	 * @description Крайний срок
	 */
	deadline?: (Date | Date | number | Date) | null;
	/**
	 * @description Расстояние от МКАД
	 * @type number | undefined
	 */
	distanceFromMKAD?: number;
	/**
	 * @description Широта
	 * @type number | undefined
	 */
	latitude?: number;
	/**
	 * @description Долгота
	 * @type number | undefined
	 */
	longitude?: number;
	/**
	 * @type string | undefined
	 */
	priority?: Priority;
	/**
	 * @type string | undefined
	 */
	status?: ProjectStatus;
	clientId?: number | null;
	companyId?: number | null;
	/**
	 * @description Архивирован?
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};
