import type { OptionsItemEntity } from '../OptionsItemEntity';
import type { Role } from '../Role';

export type GetUsersOptionsQueryParams = {
	/**
	 * @type string | undefined
	 */
	role?: Role;
	/**
	 * @description Идентификатор проекта
	 * @type number | undefined
	 */
	projectId?: number;
	/**
	 * @description Массив идентификаторов пользователей для исключения
	 * @type array | undefined
	 */
	excludeIDs?: number[];
	/**
	 * @description Исключить текущего пользователя из результатов
	 * @type boolean | undefined
	 */
	excludeMe?: boolean;
};
export type GetUsersOptions200 = OptionsItemEntity[];
export type GetUsersOptionsQueryResponse = OptionsItemEntity[];
export type GetUsersOptionsQuery = {
	Response: GetUsersOptionsQueryResponse;
	QueryParams: GetUsersOptionsQueryParams;
};
