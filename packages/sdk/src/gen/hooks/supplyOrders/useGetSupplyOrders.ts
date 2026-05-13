import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetSupplyOrdersQueryParams,
	GetSupplyOrdersQueryResponse,
} from '../../types/supplyOrders/GetSupplyOrders';

type GetSupplyOrdersClient = typeof client<
	GetSupplyOrdersQueryResponse,
	Error,
	never
>;
type GetSupplyOrders = {
	data: GetSupplyOrdersQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetSupplyOrdersQueryParams;
	headerParams: never;
	response: GetSupplyOrdersQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSupplyOrdersClient>[0]>;
		return: Awaited<ReturnType<GetSupplyOrdersClient>>;
	};
};
export const getSupplyOrdersQueryKey = (
	params?: GetSupplyOrders['queryParams'],
) => [{ url: '/api/supply-orders' }, ...(params ? [params] : [])] as const;
export type GetSupplyOrdersQueryKey = ReturnType<
	typeof getSupplyOrdersQueryKey
>;
export function getSupplyOrdersQueryOptions(
	params?: GetSupplyOrders['queryParams'],
	options: GetSupplyOrders['client']['parameters'] = {},
) {
	const queryKey = getSupplyOrdersQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetSupplyOrders['data'],
				GetSupplyOrders['error']
			>({
				method: 'get',
				url: '/api/supply-orders',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/supply-orders
 */
export function useGetSupplyOrders<
	TData = GetSupplyOrders['response'],
	TQueryData = GetSupplyOrders['response'],
	TQueryKey extends QueryKey = GetSupplyOrdersQueryKey,
>(
	params?: GetSupplyOrders['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSupplyOrders['response'],
				GetSupplyOrders['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSupplyOrders['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSupplyOrders['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getSupplyOrdersQueryKey(params);
	const query = useQuery({
		...(getSupplyOrdersQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSupplyOrders['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
