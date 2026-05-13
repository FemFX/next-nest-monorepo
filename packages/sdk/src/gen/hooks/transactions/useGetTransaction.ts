import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetTransactionPathParams,
	GetTransactionQueryResponse,
} from '../../types/transactions/GetTransaction';

type GetTransactionClient = typeof client<
	GetTransactionQueryResponse,
	Error,
	never
>;
type GetTransaction = {
	data: GetTransactionQueryResponse;
	error: Error;
	request: never;
	pathParams: GetTransactionPathParams;
	queryParams: never;
	headerParams: never;
	response: GetTransactionQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTransactionClient>[0]>;
		return: Awaited<ReturnType<GetTransactionClient>>;
	};
};
export const getTransactionQueryKey = (id: GetTransactionPathParams['id']) =>
	[{ url: '/api/transactions/:id', params: { id: id } }] as const;
export type GetTransactionQueryKey = ReturnType<typeof getTransactionQueryKey>;
export function getTransactionQueryOptions(
	id: GetTransactionPathParams['id'],
	options: GetTransaction['client']['parameters'] = {},
) {
	const queryKey = getTransactionQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetTransaction['data'], GetTransaction['error']>(
				{
					method: 'get',
					url: `/api/transactions/${id}`,
					...options,
				},
			);
			return res.data;
		},
	});
}
/**
 * @description Поиск конкретной финансовой операции по идентификатору.
 * @summary Найти
 * @link /api/transactions/:id
 */
export function useGetTransaction<
	TData = GetTransaction['response'],
	TQueryData = GetTransaction['response'],
	TQueryKey extends QueryKey = GetTransactionQueryKey,
>(
	id: GetTransactionPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTransaction['response'],
				GetTransaction['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTransaction['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTransaction['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTransactionQueryKey(id);
	const query = useQuery({
		...(getTransactionQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTransaction['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
