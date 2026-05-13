import type { ProjectIssueType } from './ProjectIssueType';

export type UpdateProjectIssueDto = {
	/**
	 * @type string | undefined
	 */
	type?: ProjectIssueType;
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	description?: string | null;
	resolvedAt?: (Date | Date | number | Date) | null;
	revealedAt?: (Date | Date | number | Date) | null;
	dueDate?: Date | Date | number | Date;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectWorkId?: number;
};
