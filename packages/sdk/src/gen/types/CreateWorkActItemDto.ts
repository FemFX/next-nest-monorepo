export type CreateWorkActItemDto = {
	/**
	 * @description Сумма
	 * @type number
	 */
	amount: number;
	/**
	 * @type string | undefined
	 */
	comment?: string;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectWorkId: number;
};
