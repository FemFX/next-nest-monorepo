export type CreateManyProjectMediaFromFileDto = {
	/**
	 * @type array
	 */
	ids: number[];
	/**
	 * @type object
	 */
	data: {
		stageId?: number | null;
		workId?: number | null;
		reportId?: number | null;
	};
};
