import type { GetTasksResponse } from '../GetTasksResponse';
import type { TaskableEntity } from '../TaskableEntity';

export type GetTasksQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	entityId?: number;
	/**
	 * @type string | undefined
	 */
	entityType?: TaskableEntity;
	/**
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	userId?: number;
};
export type GetTasks200 = GetTasksResponse;
export type GetTasksQueryResponse = GetTasksResponse;
export type GetTasksQuery = {
	Response: GetTasksQueryResponse;
	QueryParams: GetTasksQueryParams;
};
