import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetSupplyOrderItemPathParams,
	GetSupplyOrderItemQueryResponse,
} from '../../types/supplyOrderItems/GetSupplyOrderItem';

type GetSupplyOrderItemClient = typeof client<
	GetSupplyOrderItemQueryResponse,
	Error,
	never
>;
type GetSupplyOrderItem = {
	data: GetSupplyOrderItemQueryResponse;
	error: Error;
	request: never;
	pathParams: GetSupplyOrderItemPathParams;
	queryParams: never;
	headerParams: never;
	response: GetSupplyOrderItemQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSupplyOrderItemClient>[0]>;
		return: Awaited<ReturnType<GetSupplyOrderItemClient>>;
	};
};
export const getSupplyOrderItemQueryKey = (
	id: GetSupplyOrderItemPathParams['id'],
) => [{ url: '/api/supply-order-items/:id', params: { id: id } }] as const;
export type GetSupplyOrderItemQueryKey = ReturnType<
	typeof getSupplyOrderItemQueryKey
>;
export function getSupplyOrderItemQueryOptions(
	id: GetSupplyOrderItemPathParams['id'],
	options: GetSupplyOrderItem['client']['parameters'] = {},
) {
	const queryKey = getSupplyOrderItemQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetSupplyOrderItem['data'],
				GetSupplyOrderItem['error']
			>({
				method: 'get',
				url: `/api/supply-order-items/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/supply-order-items/:id
 */
export function useGetSupplyOrderItem<
	TData = GetSupplyOrderItem['response'],
	TQueryData = GetSupplyOrderItem['response'],
	TQueryKey extends QueryKey = GetSupplyOrderItemQueryKey,
>(
	id: GetSupplyOrderItemPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSupplyOrderItem['response'],
				GetSupplyOrderItem['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSupplyOrderItem['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSupplyOrderItem['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getSupplyOrderItemQueryKey(id);
	const query = useQuery({
		...(getSupplyOrderItemQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSupplyOrderItem['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
