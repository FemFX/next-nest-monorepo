import type { Priority } from './Priority';
import type { TaskStatus } from './TaskStatus';

export type UpdateTaskDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	coverId?: string | null;
	parentId?: number | null;
	/**
	 * @type string | undefined
	 */
	status?: TaskStatus;
	/**
	 * @type string | undefined
	 */
	priority?: Priority;
	description?: string | null;
	/**
	 * @description Последняя причина отклонения из событий, где произошел откат статуса
	 * @type string | undefined
	 */
	rejectReason?: string;
	dueDate?: (Date | Date | number | Date) | null;
	/**
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};
