export type CopyFileDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	description?: string | null;
	/**
	 * @description Id папки, в которую копируется текущий файл
	 * @type number
	 */
	destinationId: number;
};
