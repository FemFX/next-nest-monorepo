import type { Priority } from './Priority';
import type { ProjectStatus } from './ProjectStatus';

export type CreateProjectDto = {
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @description Сортировка
	 * @type number | undefined
	 */
	order?: number;
	description?: string | null;
	/**
	 * @description Обложка
	 */
	coverId?: string | null;
	notes?: string | null;
	/**
	 * @type string | undefined
	 */
	priority?: Priority;
	/**
	 * @type string | undefined
	 */
	status?: ProjectStatus;
	/**
	 * @description Крайний срок
	 */
	deadline?: (Date | Date | number | Date) | null;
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
	 * @description Расстояние от МКАД
	 * @type number | undefined
	 */
	distanceFromMKAD?: number;
	contractNumber?: string | null;
	/**
	 * @description Дата подписания контракта
	 */
	contractSignedDate?: (Date | Date | number | Date) | null;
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
	/**
	 * @description Крайний срок по договору
	 */
	contractDeadline?: (Date | Date | number | Date) | null;
	/**
	 * @default false
	 * @type boolean | undefined
	 */
	isContractSigned?: boolean;
	clientId?: number | null;
	companyId?: number | null;
};
