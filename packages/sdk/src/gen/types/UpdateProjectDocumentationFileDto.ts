export type UpdateProjectDocumentationFileDto = {
	/**
	 * @type string | undefined
	 */
	title?: string;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	fileId?: number;
	/**
	 * @type boolean | undefined
	 */
	needBeforeStart?: boolean;
};
