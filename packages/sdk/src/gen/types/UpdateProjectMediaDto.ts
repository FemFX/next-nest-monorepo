export type UpdateProjectMediaDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	description?: string | null;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	workId?: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	stageId?: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	reportId?: number;
};
