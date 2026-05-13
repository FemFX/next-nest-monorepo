import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetSupplyRequestPathParams,
	GetSupplyRequestQueryResponse,
} from '../../types/supplyRequests/GetSupplyRequest';

type GetSupplyRequestClient = typeof client<
	GetSupplyRequestQueryResponse,
	Error,
	never
>;
type GetSupplyRequest = {
	data: GetSupplyRequestQueryResponse;
	error: Error;
	request: never;
	pathParams: GetSupplyRequestPathParams;
	queryParams: never;
	headerParams: never;
	response: GetSupplyRequestQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSupplyRequestClient>[0]>;
		return: Awaited<ReturnType<GetSupplyRequestClient>>;
	};
};
export const getSupplyRequestQueryKey = (
	id: GetSupplyRequestPathParams['id'],
) => [{ url: '/api/supply-requests/:id', params: { id: id } }] as const;
export type GetSupplyRequestQueryKey = ReturnType<
	typeof getSupplyRequestQueryKey
>;
export function getSupplyRequestQueryOptions(
	id: GetSupplyRequestPathParams['id'],
	options: GetSupplyRequest['client']['parameters'] = {},
) {
	const queryKey = getSupplyRequestQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetSupplyRequest['data'],
				GetSupplyRequest['error']
			>({
				method: 'get',
				url: `/api/supply-requests/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/supply-requests/:id
 */
export function useGetSupplyRequest<
	TData = GetSupplyRequest['response'],
	TQueryData = GetSupplyRequest['response'],
	TQueryKey extends QueryKey = GetSupplyRequestQueryKey,
>(
	id: GetSupplyRequestPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSupplyRequest['response'],
				GetSupplyRequest['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSupplyRequest['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSupplyRequest['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getSupplyRequestQueryKey(id);
	const query = useQuery({
		...(getSupplyRequestQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSupplyRequest['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
