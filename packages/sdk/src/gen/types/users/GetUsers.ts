import type { UserEntity } from '../UserEntity';

export type GetUsersQueryParams = {
	/**
	 * @description Исключить пользователей, которые являются участником этого проекта
	 * @type number | undefined
	 */
	excludeWithProjectId?: number;
	/**
	 * @description Исключить пользователей, которые являются участником этого архитектурного проекта
	 * @type number | undefined
	 */
	excludeWithArchitecturalProjectId?: number;
};
export type GetUsers200 = UserEntity[];
export type GetUsersQueryResponse = UserEntity[];
export type GetUsersQuery = {
	Response: GetUsersQueryResponse;
	QueryParams: GetUsersQueryParams;
};
