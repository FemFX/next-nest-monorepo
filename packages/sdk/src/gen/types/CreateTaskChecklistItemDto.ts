export type CreateTaskChecklistItemDto = {
	/**
	 * @description Название пункта контрольного списка
	 * @type string
	 */
	title: string;
	/**
	 * @description Статус выполнения пункта
	 * @type boolean | undefined
	 */
	isChecked?: boolean;
};
