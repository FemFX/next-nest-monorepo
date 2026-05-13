export type CreateProjectDocumentationFileDto = {
	/**
	 * @type string
	 */
	title: string;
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
