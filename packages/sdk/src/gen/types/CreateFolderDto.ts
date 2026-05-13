export type CreateFolderDto = {
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	description?: string | null;
	/**
	 * @description Id родительской папки, в которой находиться текущая папка
	 * @type number | undefined
	 */
	parentId?: number;
	/**
	 * @description Разрешенные типы файлов
	 * @type array | undefined
	 */
	allowedFileTypes?: string[];
	/**
	 * @description Разрешено создание папок?
	 * @type boolean | undefined
	 */
	canCreateFolders?: boolean;
	/**
	 * @description Разрешено создание файлов?
	 * @type boolean | undefined
	 */
	canCreateFiles?: boolean;
};
