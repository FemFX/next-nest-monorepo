export type IncomeOutcomeWidgetEntriesDto = {
	/**
	 * @type number
	 */
	total: number;
	/**
	 * @type array
	 */
	data: {
		date: Date | Date | number | Date;
		/**
		 * @type number
		 */
		value: number;
	}[];
};
