import type { ProjectWorkStatus } from './ProjectWorkStatus';

export type UpdateProjectWorkDto = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	unitMeasureId?: number;
	comment?: string | null;
	/**
	 * @type number | undefined
	 */
	volume?: number;
	/**
	 * @type number | undefined
	 */
	unitPrice?: number;
	/**
	 * @type array | undefined
	 */
	subcontractorIds?: number[];
	/**
	 * @description Плановая дата начала работы
	 * @type unknown | undefined, date-time
	 */
	startedAt?: Date | Date | number | Date;
	/**
	 * @description Плановая дата завершения работы
	 * @type unknown | undefined, date-time
	 */
	completedAt?: Date | Date | number | Date;
	/**
	 * @default false
	 * @type boolean | undefined
	 */
	isCanceled?: boolean;
	/**
	 * @type number | undefined
	 */
	workPrice?: number;
	/**
	 * @type number | undefined
	 */
	materialPrice?: number;
	/**
	 * @type number | undefined
	 */
	otherExpenses?: number;
	factStartedAt?: (Date | Date | number | Date) | null;
	factCompletedAt?: (Date | Date | number | Date) | null;
	/**
	 * @description Список идентификаторов зависимостей
	 * @type array | undefined
	 */
	dependencies?: number[];
	/**
	 * @type string | undefined
	 */
	status?: ProjectWorkStatus;
	/**
	 * @type number | undefined
	 */
	actualPrice?: number;
	/**
	 * @description Коэффициент, для перерасчета ресурсов
	 * @type number | undefined
	 */
	resourcesCoefficient?: number;
	/**
	 * @type boolean | undefined
	 */
	shouldUpdateDependencies?: boolean;
};
