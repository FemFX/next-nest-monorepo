export type CreateTaskChecklistDto = {
	/**
	 * @description Название контрольного списка
	 * @type string
	 */
	title: string;
	/**
	 * @description Список пунктов контрольного списка
	 * @type array | undefined
	 */
	items?: {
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
	}[];
};
