export type UpdateStageDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	description?: string | null;
	/**
	 * @type array | undefined
	 */
	checklistItems?: string[];
	/**
	 * @description Флаг архивирования
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};
