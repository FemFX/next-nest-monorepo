import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetSupplyOrderPathParams,
	GetSupplyOrderQueryResponse,
} from '../../types/supplyOrders/GetSupplyOrder';

type GetSupplyOrderClient = typeof client<
	GetSupplyOrderQueryResponse,
	Error,
	never
>;
type GetSupplyOrder = {
	data: GetSupplyOrderQueryResponse;
	error: Error;
	request: never;
	pathParams: GetSupplyOrderPathParams;
	queryParams: never;
	headerParams: never;
	response: GetSupplyOrderQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSupplyOrderClient>[0]>;
		return: Awaited<ReturnType<GetSupplyOrderClient>>;
	};
};
export const getSupplyOrderQueryKey = (id: GetSupplyOrderPathParams['id']) =>
	[{ url: '/api/supply-orders/:id', params: { id: id } }] as const;
export type GetSupplyOrderQueryKey = ReturnType<typeof getSupplyOrderQueryKey>;
export function getSupplyOrderQueryOptions(
	id: GetSupplyOrderPathParams['id'],
	options: GetSupplyOrder['client']['parameters'] = {},
) {
	const queryKey = getSupplyOrderQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetSupplyOrder['data'], GetSupplyOrder['error']>(
				{
					method: 'get',
					url: `/api/supply-orders/${id}`,
					...options,
				},
			);
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/supply-orders/:id
 */
export function useGetSupplyOrder<
	TData = GetSupplyOrder['response'],
	TQueryData = GetSupplyOrder['response'],
	TQueryKey extends QueryKey = GetSupplyOrderQueryKey,
>(
	id: GetSupplyOrderPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSupplyOrder['response'],
				GetSupplyOrder['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSupplyOrder['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSupplyOrder['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getSupplyOrderQueryKey(id);
	const query = useQuery({
		...(getSupplyOrderQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSupplyOrder['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
