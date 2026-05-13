import type { TaskEntity } from '../TaskEntity';

export type GetTaskPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetTask200 = TaskEntity;
export type GetTaskQueryResponse = TaskEntity;
export type GetTaskQuery = {
	Response: GetTaskQueryResponse;
	PathParams: GetTaskPathParams;
};
