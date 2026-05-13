import type { TaskStatus } from './TaskStatus';

export type ReorderTaskDto = {
	/**
	 * @description Id задачи
	 * @type number
	 */
	taskId: number;
	/**
	 * @description Сортировка
	 * @type number
	 */
	order: number;
	/**
	 * @type string
	 */
	status: TaskStatus;
}[];
