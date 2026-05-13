export enum CreateServiceDtoType {
	Iframe = 'Iframe',
}
export type CreateServiceDto = {
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @description Тип
	 * @type string
	 */
	type: CreateServiceDtoType;
	/**
	 * @type string
	 */
	payload: string;
	/**
	 * @description Секрет
	 * @type string
	 */
	secret: string;
};
