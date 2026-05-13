export type UpdateFileDto = {
	/**
	 * @description Сортировка
	 * @type number | undefined
	 */
	order?: number;
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	description?: string | null;
	/**
	 * @description Id папки, в которой хранится файл
	 * @type number | undefined
	 */
	folderId?: number;
};
