export type GetProjectWorkChecklistItemsResponse = {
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
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @description Выполнено?
	 * @type boolean
	 */
	isChecked: boolean;
	/**
	 * @description Идентификатор работы проекта
	 * @type number
	 */
	workId: number;
	/**
	 * @description Порядок сортировки
	 * @type number
	 */
	order: number;
}[];
