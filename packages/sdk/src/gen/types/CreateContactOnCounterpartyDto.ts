export type CreateContactOnCounterpartyDto = {
	/**
	 * @description Идентификатор контакта
	 * @type number
	 */
	contactId: number;
	comment?: string | null;
};
