export type CreateProjectReportDto = {
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	to: Date | Date | number | Date;
	from: Date | Date | number | Date;
	projectStageId?: number | null;
	projectWorkId?: number | null;
	description?: string | null;
	/**
	 * @type array
	 */
	attachments: {
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		/**
		 * @description Id объекта в хранилище
		 * @type string
		 */
		objectId: string;
	}[];
};
