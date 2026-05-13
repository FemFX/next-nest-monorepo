/**
 * @description Плановый платеж
 */
export type CreatePaymentStageDto = {
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @description Плановая дата в формате ISO 8601
	 * @type string, date-time
	 */
	date: Date;
	/**
	 * @description Плановая сумма
	 * @type number
	 */
	amount: number;
	/**
	 * @description Идентификатор проекта
	 * @type integer
	 */
	projectId?: number | null;
	/**
	 * @description Идентификатор архитектурного проекта
	 * @type integer
	 */
	architecturalProjectId?: number | null;
	/**
	 * @type array
	 */
	projectStages: {
		/**
		 * @description Сумма
		 * @type number
		 */
		percent: number;
		/**
		 * @description Идентификатор этапа проекта
		 * @type integer
		 */
		projectStageId: number;
	}[];
};
