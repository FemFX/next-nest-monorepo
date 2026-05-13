import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetTransactionsOptionsQueryParams,
	GetTransactionsOptionsQueryResponse,
} from '../../types/transactions/GetTransactionsOptions';

type GetTransactionsOptionsClient = typeof client<
	GetTransactionsOptionsQueryResponse,
	Error,
	never
>;
type GetTransactionsOptions = {
	data: GetTransactionsOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetTransactionsOptionsQueryParams;
	headerParams: never;
	response: GetTransactionsOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTransactionsOptionsClient>[0]>;
		return: Awaited<ReturnType<GetTransactionsOptionsClient>>;
	};
};
export const getTransactionsOptionsQueryKey = (
	params?: GetTransactionsOptions['queryParams'],
) =>
	[{ url: '/api/transactions/options' }, ...(params ? [params] : [])] as const;
export type GetTransactionsOptionsQueryKey = ReturnType<
	typeof getTransactionsOptionsQueryKey
>;
export function getTransactionsOptionsQueryOptions(
	params?: GetTransactionsOptions['queryParams'],
	options: GetTransactionsOptions['client']['parameters'] = {},
) {
	const queryKey = getTransactionsOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetTransactionsOptions['data'],
				GetTransactionsOptions['error']
			>({
				method: 'get',
				url: '/api/transactions/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение финансовых операций в формате ключ-значение (value-content).
 * @summary Список опции
 * @link /api/transactions/options
 */
export function useGetTransactionsOptions<
	TData = GetTransactionsOptions['response'],
	TQueryData = GetTransactionsOptions['response'],
	TQueryKey extends QueryKey = GetTransactionsOptionsQueryKey,
>(
	params?: GetTransactionsOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTransactionsOptions['response'],
				GetTransactionsOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTransactionsOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTransactionsOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getTransactionsOptionsQueryKey(params);
	const query = useQuery({
		...(getTransactionsOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTransactionsOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
