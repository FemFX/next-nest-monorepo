export type UpdateProjectReportDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	to?: Date | Date | number | Date;
	from?: Date | Date | number | Date;
	description?: string | null;
	projectStageId?: number | null;
	projectWorkId?: number | null;
};
