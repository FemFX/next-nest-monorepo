import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetSupplyOrderItemsPathParams,
	GetSupplyOrderItemsQueryResponse,
} from '../../types/supplyOrderItems/GetSupplyOrderItems';

type GetSupplyOrderItemsClient = typeof client<
	GetSupplyOrderItemsQueryResponse,
	Error,
	never
>;
type GetSupplyOrderItems = {
	data: GetSupplyOrderItemsQueryResponse;
	error: Error;
	request: never;
	pathParams: GetSupplyOrderItemsPathParams;
	queryParams: never;
	headerParams: never;
	response: GetSupplyOrderItemsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSupplyOrderItemsClient>[0]>;
		return: Awaited<ReturnType<GetSupplyOrderItemsClient>>;
	};
};
export const getSupplyOrderItemsQueryKey = (
	id: GetSupplyOrderItemsPathParams['id'],
) => [{ url: '/api/supply-orders/:id/items', params: { id: id } }] as const;
export type GetSupplyOrderItemsQueryKey = ReturnType<
	typeof getSupplyOrderItemsQueryKey
>;
export function getSupplyOrderItemsQueryOptions(
	id: GetSupplyOrderItemsPathParams['id'],
	options: GetSupplyOrderItems['client']['parameters'] = {},
) {
	const queryKey = getSupplyOrderItemsQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetSupplyOrderItems['data'],
				GetSupplyOrderItems['error']
			>({
				method: 'get',
				url: `/api/supply-orders/${id}/items`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/supply-orders/:id/items
 */
export function useGetSupplyOrderItems<
	TData = GetSupplyOrderItems['response'],
	TQueryData = GetSupplyOrderItems['response'],
	TQueryKey extends QueryKey = GetSupplyOrderItemsQueryKey,
>(
	id: GetSupplyOrderItemsPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSupplyOrderItems['response'],
				GetSupplyOrderItems['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSupplyOrderItems['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSupplyOrderItems['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getSupplyOrderItemsQueryKey(id);
	const query = useQuery({
		...(getSupplyOrderItemsQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSupplyOrderItems['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
