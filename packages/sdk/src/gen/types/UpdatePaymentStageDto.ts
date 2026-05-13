/**
 * @description Плановый платеж
 */
export type UpdatePaymentStageDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	/**
	 * @description Плановая дата в формате ISO 8601
	 * @type string | undefined, date-time
	 */
	date?: Date;
	/**
	 * @description Плановая сумма
	 * @type number | undefined
	 */
	amount?: number;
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
	 * @type array | undefined
	 */
	projectStages?: {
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
