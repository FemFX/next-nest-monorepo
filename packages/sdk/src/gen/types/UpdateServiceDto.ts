export enum UpdateServiceDtoType {
	Iframe = 'Iframe',
}
export type UpdateServiceDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	/**
	 * @description Тип
	 * @type string | undefined
	 */
	type?: UpdateServiceDtoType;
	/**
	 * @type string | undefined
	 */
	payload?: string;
	/**
	 * @description Секрет
	 * @type string | undefined
	 */
	secret?: string;
	/**
	 * @description Флаг архивирования
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};
