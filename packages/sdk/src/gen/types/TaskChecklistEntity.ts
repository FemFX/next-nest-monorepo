export type TaskChecklistEntity = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @description Дата создания
	 * @type string, date-time
	 */
	createdAt: Date;
	/**
	 * @description Дата последнего обновления
	 * @type string, date-time
	 */
	updatedAt: Date;
	/**
	 * @description Название контрольного списка
	 * @type string
	 */
	title: string;
	/**
	 * @description Список пунктов контрольного списка
	 * @type array
	 */
	items: {
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		id: number;
		/**
		 * @description Дата создания
		 * @type string, date-time
		 */
		createdAt: Date;
		/**
		 * @description Дата последнего обновления
		 * @type string, date-time
		 */
		updatedAt: Date;
		/**
		 * @description Название пункта контрольного списка
		 * @type string
		 */
		title: string;
		/**
		 * @description Статус выполнения пункта
		 * @type boolean
		 */
		isChecked: boolean;
		/**
		 * @description Идентификатор контрольного списка, к которому принадлежит пункт
		 * @type number
		 */
		checklistId: number;
	}[];
	/**
	 * @description Идентификатор задачи, к которой привязан контрольный список
	 * @type number
	 */
	taskId: number;
};
