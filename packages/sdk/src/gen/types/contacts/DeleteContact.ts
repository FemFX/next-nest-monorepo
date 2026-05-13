import type { ContactEntity } from '../ContactEntity';

export type DeleteContactPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteContact200 = ContactEntity;
export type DeleteContactMutationResponse = ContactEntity;
export type DeleteContactMutation = {
	Response: DeleteContactMutationResponse;
	PathParams: DeleteContactPathParams;
};
