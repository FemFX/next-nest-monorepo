import type { OptionsItemEntity } from '../OptionsItemEntity';
import type { TransactionType } from '../TransactionType';

export type GetTransactionsOptionsQueryParams = {
	/**
	 * @type string | undefined
	 */
	type?: TransactionType;
	/**
	 * @description Вернуть транзакции с нераспределенными суммами?
	 * @type boolean | undefined
	 */
	undistributed?: boolean;
};
export type GetTransactionsOptions200 = OptionsItemEntity[];
export type GetTransactionsOptionsQueryResponse = OptionsItemEntity[];
export type GetTransactionsOptionsQuery = {
	Response: GetTransactionsOptionsQueryResponse;
	QueryParams: GetTransactionsOptionsQueryParams;
};
