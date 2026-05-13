export type GetArchitecturalProjectMembersResponse = {
	/**
	 * @description Идентификатор проекта
	 * @type number
	 */
	architecturalProjectId: number;
	/**
	 * @description Идентификатор пользователя
	 * @type number
	 */
	userId: number;
	/**
	 * @description Дата присоединения
	 * @type unknown, date-time
	 */
	assignedAt: Date | Date | number | Date;
	/**
	 * @description Дата последнего обновления
	 * @type unknown, date-time
	 */
	updatedAt: Date | Date | number | Date;
}[];
