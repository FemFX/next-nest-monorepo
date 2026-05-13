import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetSupplyOrderDeliveriesCountQueryParams,
	GetSupplyOrderDeliveriesCountQueryResponse,
} from '../../types/supplyOrders/GetSupplyOrderDeliveriesCount';

type GetSupplyOrderDeliveriesCountClient = typeof client<
	GetSupplyOrderDeliveriesCountQueryResponse,
	Error,
	never
>;
type GetSupplyOrderDeliveriesCount = {
	data: GetSupplyOrderDeliveriesCountQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetSupplyOrderDeliveriesCountQueryParams;
	headerParams: never;
	response: GetSupplyOrderDeliveriesCountQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSupplyOrderDeliveriesCountClient>[0]>;
		return: Awaited<ReturnType<GetSupplyOrderDeliveriesCountClient>>;
	};
};
export const getSupplyOrderDeliveriesCountQueryKey = (
	params?: GetSupplyOrderDeliveriesCount['queryParams'],
) =>
	[
		{ url: '/api/supply-orders/deliveries' },
		...(params ? [params] : []),
	] as const;
export type GetSupplyOrderDeliveriesCountQueryKey = ReturnType<
	typeof getSupplyOrderDeliveriesCountQueryKey
>;
export function getSupplyOrderDeliveriesCountQueryOptions(
	params?: GetSupplyOrderDeliveriesCount['queryParams'],
	options: GetSupplyOrderDeliveriesCount['client']['parameters'] = {},
) {
	const queryKey = getSupplyOrderDeliveriesCountQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetSupplyOrderDeliveriesCount['data'],
				GetSupplyOrderDeliveriesCount['error']
			>({
				method: 'get',
				url: '/api/supply-orders/deliveries',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary План поставок
 * @link /api/supply-orders/deliveries
 */
export function useGetSupplyOrderDeliveriesCount<
	TData = GetSupplyOrderDeliveriesCount['response'],
	TQueryData = GetSupplyOrderDeliveriesCount['response'],
	TQueryKey extends QueryKey = GetSupplyOrderDeliveriesCountQueryKey,
>(
	params?: GetSupplyOrderDeliveriesCount['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSupplyOrderDeliveriesCount['response'],
				GetSupplyOrderDeliveriesCount['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSupplyOrderDeliveriesCount['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSupplyOrderDeliveriesCount['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getSupplyOrderDeliveriesCountQueryKey(params);
	const query = useQuery({
		...(getSupplyOrderDeliveriesCountQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSupplyOrderDeliveriesCount['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
