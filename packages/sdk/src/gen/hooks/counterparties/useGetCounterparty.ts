import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetCounterpartyPathParams,
	GetCounterpartyQueryResponse,
} from '../../types/counterparties/GetCounterparty';

type GetCounterpartyClient = typeof client<
	GetCounterpartyQueryResponse,
	Error,
	never
>;
type GetCounterparty = {
	data: GetCounterpartyQueryResponse;
	error: Error;
	request: never;
	pathParams: GetCounterpartyPathParams;
	queryParams: never;
	headerParams: never;
	response: GetCounterpartyQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCounterpartyClient>[0]>;
		return: Awaited<ReturnType<GetCounterpartyClient>>;
	};
};
export const getCounterpartyQueryKey = (id: GetCounterpartyPathParams['id']) =>
	[{ url: '/api/counterparties/:id', params: { id: id } }] as const;
export type GetCounterpartyQueryKey = ReturnType<
	typeof getCounterpartyQueryKey
>;
export function getCounterpartyQueryOptions(
	id: GetCounterpartyPathParams['id'],
	options: GetCounterparty['client']['parameters'] = {},
) {
	const queryKey = getCounterpartyQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetCounterparty['data'],
				GetCounterparty['error']
			>({
				method: 'get',
				url: `/api/counterparties/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/counterparties/:id
 */
export function useGetCounterparty<
	TData = GetCounterparty['response'],
	TQueryData = GetCounterparty['response'],
	TQueryKey extends QueryKey = GetCounterpartyQueryKey,
>(
	id: GetCounterpartyPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCounterparty['response'],
				GetCounterparty['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCounterparty['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCounterparty['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getCounterpartyQueryKey(id);
	const query = useQuery({
		...(getCounterpartyQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCounterparty['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
