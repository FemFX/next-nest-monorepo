import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetTransactionsQueryParams,
	GetTransactionsQueryResponse,
} from '../../types/transactions/GetTransactions';

type GetTransactionsClient = typeof client<
	GetTransactionsQueryResponse,
	Error,
	never
>;
type GetTransactions = {
	data: GetTransactionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetTransactionsQueryParams;
	headerParams: never;
	response: GetTransactionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTransactionsClient>[0]>;
		return: Awaited<ReturnType<GetTransactionsClient>>;
	};
};
export const getTransactionsQueryKey = (
	params?: GetTransactions['queryParams'],
) => [{ url: '/api/transactions' }, ...(params ? [params] : [])] as const;
export type GetTransactionsQueryKey = ReturnType<
	typeof getTransactionsQueryKey
>;
export function getTransactionsQueryOptions(
	params?: GetTransactions['queryParams'],
	options: GetTransactions['client']['parameters'] = {},
) {
	const queryKey = getTransactionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetTransactions['data'],
				GetTransactions['error']
			>({
				method: 'get',
				url: '/api/transactions',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение списка финансовых операций.
 * @summary Список
 * @link /api/transactions
 */
export function useGetTransactions<
	TData = GetTransactions['response'],
	TQueryData = GetTransactions['response'],
	TQueryKey extends QueryKey = GetTransactionsQueryKey,
>(
	params?: GetTransactions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTransactions['response'],
				GetTransactions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTransactions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTransactions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTransactionsQueryKey(params);
	const query = useQuery({
		...(getTransactionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTransactions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
