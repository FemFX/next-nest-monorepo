export type UpdateTaskChecklistItemDto = {
	/**
	 * @description Название пункта контрольного списка
	 * @type string | undefined
	 */
	title?: string;
	/**
	 * @description Статус выполнения пункта
	 * @type boolean | undefined
	 */
	isChecked?: boolean;
};
