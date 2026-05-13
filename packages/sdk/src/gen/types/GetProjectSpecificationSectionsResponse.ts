export type GetProjectSpecificationSectionsResponse = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @description Дата создания
	 * @type string, date-time
	 */
	createdAt: Date;
	/**
	 * @description Дата последнего обновления
	 * @type string, date-time
	 */
	updatedAt: Date;
	/**
	 * @description Порядок сортировки
	 * @type number
	 */
	order: number;
	/**
	 * @description Связь с проектом
	 * @type number
	 */
	projectId: number;
	/**
	 * @description Значение строки
	 * @type string
	 */
	value: string;
}[];
