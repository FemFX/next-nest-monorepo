export type CopyFolderDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	description?: string | null;
	/**
	 * @description Идентификатор папки, в которую копируется текущая папка
	 * @type number
	 */
	destinationId: number;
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
