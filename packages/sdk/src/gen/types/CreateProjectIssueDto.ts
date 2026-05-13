import type { ProjectIssueType } from './ProjectIssueType';

export type CreateProjectIssueDto = {
	/**
	 * @type string
	 */
	type: ProjectIssueType;
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	description?: string | null;
	resolvedAt?: (Date | Date | number | Date) | null;
	revealedAt?: (Date | Date | number | Date) | null;
	dueDate: Date | Date | number | Date;
	/**
	 * @type array | undefined
	 */
	attachments?: {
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
