import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetSupplyOrderDeliveryEventsQueryResponse } from '../../types/supplyOrders/GetSupplyOrderDeliveryEvents';

type GetSupplyOrderDeliveryEventsClient = typeof client<
	GetSupplyOrderDeliveryEventsQueryResponse,
	Error,
	never
>;
type GetSupplyOrderDeliveryEvents = {
	data: GetSupplyOrderDeliveryEventsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetSupplyOrderDeliveryEventsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSupplyOrderDeliveryEventsClient>[0]>;
		return: Awaited<ReturnType<GetSupplyOrderDeliveryEventsClient>>;
	};
};
export const getSupplyOrderDeliveryEventsQueryKey = () =>
	[{ url: '/api/supply-orders/events' }] as const;
export type GetSupplyOrderDeliveryEventsQueryKey = ReturnType<
	typeof getSupplyOrderDeliveryEventsQueryKey
>;
export function getSupplyOrderDeliveryEventsQueryOptions(
	options: GetSupplyOrderDeliveryEvents['client']['parameters'] = {},
) {
	const queryKey = getSupplyOrderDeliveryEventsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetSupplyOrderDeliveryEvents['data'],
				GetSupplyOrderDeliveryEvents['error']
			>({
				method: 'get',
				url: '/api/supply-orders/events',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Даты поставок
 * @link /api/supply-orders/events
 */
export function useGetSupplyOrderDeliveryEvents<
	TData = GetSupplyOrderDeliveryEvents['response'],
	TQueryData = GetSupplyOrderDeliveryEvents['response'],
	TQueryKey extends QueryKey = GetSupplyOrderDeliveryEventsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSupplyOrderDeliveryEvents['response'],
				GetSupplyOrderDeliveryEvents['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSupplyOrderDeliveryEvents['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSupplyOrderDeliveryEvents['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getSupplyOrderDeliveryEventsQueryKey();
	const query = useQuery({
		...(getSupplyOrderDeliveryEventsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSupplyOrderDeliveryEvents['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
