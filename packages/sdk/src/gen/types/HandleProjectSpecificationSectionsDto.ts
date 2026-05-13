export type HandleProjectSpecificationSectionsDto = {
	/**
	 * @type array
	 */
	dataToCreate: {
		/**
		 * @type string
		 */
		value: string;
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
