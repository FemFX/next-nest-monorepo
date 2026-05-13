export type HandleProjectSpecificationLinesDto = {
	/**
	 * @type array
	 */
	dataToCreate: {
		/**
		 * @type string
		 */
		value: string;
		/**
		 * @type number | undefined
		 */
		order?: number;
	}[];
	/**
	 * @type array
	 */
	dataToUpdate: {
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		id: number;
		/**
		 * @type string
		 */
		value: string;
	}[];
	/**
	 * @type array
	 */
	dataToDelete: {
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		id: number;
		/**
		 * @type string | undefined
		 */
		value?: string;
	}[];
};
