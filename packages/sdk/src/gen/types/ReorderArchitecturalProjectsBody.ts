export type ReorderArchitecturalProjectsBody = {
	/**
	 * @description Идентификатор проекта
	 * @type number
	 */
	projectId: number;
	/**
	 * @description Сортировка
	 * @type number
	 */
	order: number;
}[];
