import type { ContactEntity } from '../ContactEntity';

export type GetContactPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetContact200 = ContactEntity;
export type GetContactQueryResponse = ContactEntity;
export type GetContactQuery = {
	Response: GetContactQueryResponse;
	PathParams: GetContactPathParams;
};
