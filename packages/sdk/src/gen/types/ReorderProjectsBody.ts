export type ReorderProjectsBody = {
	/**
	 * @description Идентификатор проекта
	 * @type number
	 */
	projectId: number;
	/**
	 * @description Порядковый номер для сортировки
	 * @type number
	 */
	order: number;
}[];
