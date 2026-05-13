export type CreateProjectStageDto = {
	/**
	 * @description Идентификатор этапа в справочнике
	 * @type number
	 */
	stageId: number;
	description?: string | null;
	/**
	 * @default false
	 * @type boolean | undefined
	 */
	isOverhead?: boolean;
	/**
	 * @default false
	 * @type boolean | undefined
	 */
	isCanceled?: boolean;
	/**
	 * @type array | undefined
	 */
	works?: ({
		/**
		 * @description Идентификатор работы в справочнике
		 * @type number
		 */
		workId: number;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		unitMeasureId: number;
	} & {
		comment?: string | null;
		/**
		 * @description Порядок работы
		 * @type number | undefined
		 */
		order?: number;
		/**
		 * @description Плановая дата начала работы
		 * @type unknown | undefined, date-time
		 */
		startedAt?: Date | Date | number | Date;
		/**
		 * @description Плановая дата завершения работы
		 * @type unknown | undefined, date-time
		 */
		completedAt?: Date | Date | number | Date;
		/**
		 * @default false
		 * @type boolean | undefined
		 */
		isOverhead?: boolean;
		/**
		 * @default false
		 * @type boolean | undefined
		 */
		isCanceled?: boolean;
		/**
		 * @type array | undefined
		 */
		subcontractorIds?: number[];
		/**
		 * @type array | undefined
		 */
		resources?: {
			/**
			 * @description Уникальный идентификатор
			 * @type number
			 */
			resourceId: number;
			comment?: string | null;
			/**
			 * @description Уникальный идентификатор
			 * @type number
			 */
			unitMeasureId: number;
			/**
			 * @type boolean | undefined
			 */
			isInteger?: boolean;
			/**
			 * @description Уникальный идентификатор
			 * @type number | undefined
			 */
			supplierId?: number;
			/**
			 * @type number | undefined
			 */
			volume?: number;
			/**
			 * @type number | undefined
			 */
			unitPrice?: number;
			/**
			 * @default false
			 * @type boolean | undefined
			 */
			isOverhead?: boolean;
			/**
			 * @default false
			 * @type boolean | undefined
			 */
			isCanceled?: boolean;
		}[];
		/**
		 * @type number | undefined
		 */
		volume?: number;
		/**
		 * @type number | undefined
		 */
		unitPrice?: number;
		/**
		 * @type number | undefined
		 */
		workPrice?: number;
		/**
		 * @type number | undefined
		 */
		materialPrice?: number;
		/**
		 * @type number | undefined
		 */
		otherExpenses?: number;
	})[];
};
