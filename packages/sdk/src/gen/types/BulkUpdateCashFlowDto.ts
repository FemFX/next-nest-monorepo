/**
 * @description Массовое обновление записей ДДС
 */
export type BulkUpdateCashFlowDto = {
	/**
	 * @type array
	 */
	ids: number[];
	/**
	 * @description Запись о движении денежных средств
	 * @type object
	 */
	data: {
		/**
		 * @description Сумма
		 * @type number | undefined
		 */
		amount?: number;
		/**
		 * @description Комментарий
		 * @type string | undefined
		 */
		comment?: string;
		/**
		 * @description Идентификатор статьи учета
		 * @type integer
		 */
		articleId?: number | null;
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
		 * @description Идентификатор планового платежа
		 * @type integer
		 */
		planPaymentId?: number | null;
		/**
		 * @description Идентификатор этапа оплаты
		 * @type integer
		 */
		paymentStageId?: number | null;
		/**
		 * @description Идентификатор этапа проекта
		 * @type integer
		 */
		projectStageId?: number | null;
		/**
		 * @description Дата начисления в формате ISO 8601
		 * @type string | undefined, date-time
		 */
		accrualDate?: Date;
	};
};
