import type { UserEntity } from './UserEntity';

export type GetProjectReportsResponse = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @description Дата создания
	 * @type string, date-time
	 */
	createdAt: Date;
	/**
	 * @description Дата последнего обновления
	 * @type string, date-time
	 */
	updatedAt: Date;
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	description?: string | null;
	from: Date | Date | number | Date;
	to: Date | Date | number | Date;
	owner?: UserEntity | null;
	/**
	 * @type string
	 */
	projectTitle: string;
	/**
	 * @description Идентификатор проекта
	 * @type number
	 */
	projectId: number;
	projectStageId?: number | null;
	projectWorkId?: number | null;
	projectStageTitle?: string | null;
	projectWorkTitle?: string | null;
}[];
