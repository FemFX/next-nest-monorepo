export type GetProjectStageChecklistItemsResponse = {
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
	 * @description Идентификатор этапа проекта
	 * @type number
	 */
	stageId: number;
	/**
	 * @description Порядок сортировки
	 * @type number
	 */
	order: number;
}[];
