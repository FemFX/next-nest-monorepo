export type UpdateGanttWorkDto = {
	parentId?: number | null;
	/**
	 * @description Дата начала работы
	 * @type unknown | undefined, date-time
	 */
	startDate?: Date | Date | number | Date;
	/**
	 * @description Дата завершения работы
	 * @type unknown | undefined, date-time
	 */
	endDate?: Date | Date | number | Date;
	/**
	 * @description Указывает, нужно ли обновлять зависимости
	 * @type boolean | undefined
	 */
	shouldUpdateDependencies?: boolean;
};
