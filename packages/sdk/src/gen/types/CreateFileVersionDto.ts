export type CreateFileVersionDto = {
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	description?: string | null;
	/**
	 * @description Id объекта в хранилище, которым является файл
	 * @type string
	 */
	objectId: string;
};
