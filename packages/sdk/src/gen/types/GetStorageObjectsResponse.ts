export type GetStorageObjectsResponse = {
	/**
	 * @description Идентификатор физического файла
	 * @type string
	 */
	id: string;
	/**
	 * @description SHA256 хеш содержимого файла
	 * @type string
	 */
	hash: string;
	size: string | number;
	/**
	 * @description Расширение файла
	 * @type string
	 */
	extension: string;
	/**
	 * @description Исходное имя файла из загруженного файла
	 * @type string
	 */
	originalFilename: string;
	/**
	 * @description MIME-тип файла
	 * @type string
	 */
	mimeType: string;
	/**
	 * @description Есть миниатюра файла?
	 * @type boolean
	 */
	hasThumbnail: boolean;
	/**
	 * @description Дата и время загрузки физического файла
	 * @type unknown, date-time
	 */
	uploadedAt: Date | Date | number | Date;
}[];
