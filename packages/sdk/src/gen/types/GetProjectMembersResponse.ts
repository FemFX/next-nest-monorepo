import type { UserEntity } from './UserEntity';

export type GetProjectMembersResponse = {
	/**
	 * @description Идентификатор проекта
	 * @type number
	 */
	projectId: number;
	/**
	 * @type object
	 */
	user: UserEntity;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	userId: number;
	/**
	 * @description Дата присоединения
	 * @type unknown, date-time
	 */
	assignedAt: Date | Date | number | Date;
	/**
	 * @description Дата последнего обновления
	 * @type unknown, date-time
	 */
	updatedAt: Date | Date | number | Date;
}[];
