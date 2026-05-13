import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetSupplyOrdersOptionsQueryParams,
	GetSupplyOrdersOptionsQueryResponse,
} from '../../types/supplyOrders/GetSupplyOrdersOptions';

type GetSupplyOrdersOptionsClient = typeof client<
	GetSupplyOrdersOptionsQueryResponse,
	Error,
	never
>;
type GetSupplyOrdersOptions = {
	data: GetSupplyOrdersOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetSupplyOrdersOptionsQueryParams;
	headerParams: never;
	response: GetSupplyOrdersOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSupplyOrdersOptionsClient>[0]>;
		return: Awaited<ReturnType<GetSupplyOrdersOptionsClient>>;
	};
};
export const getSupplyOrdersOptionsQueryKey = (
	params?: GetSupplyOrdersOptions['queryParams'],
) =>
	[{ url: '/api/supply-orders/options' }, ...(params ? [params] : [])] as const;
export type GetSupplyOrdersOptionsQueryKey = ReturnType<
	typeof getSupplyOrdersOptionsQueryKey
>;
export function getSupplyOrdersOptionsQueryOptions(
	params?: GetSupplyOrdersOptions['queryParams'],
	options: GetSupplyOrdersOptions['client']['parameters'] = {},
) {
	const queryKey = getSupplyOrdersOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetSupplyOrdersOptions['data'],
				GetSupplyOrdersOptions['error']
			>({
				method: 'get',
				url: '/api/supply-orders/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/supply-orders/options
 */
export function useGetSupplyOrdersOptions<
	TData = GetSupplyOrdersOptions['response'],
	TQueryData = GetSupplyOrdersOptions['response'],
	TQueryKey extends QueryKey = GetSupplyOrdersOptionsQueryKey,
>(
	params?: GetSupplyOrdersOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSupplyOrdersOptions['response'],
				GetSupplyOrdersOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSupplyOrdersOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSupplyOrdersOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getSupplyOrdersOptionsQueryKey(params);
	const query = useQuery({
		...(getSupplyOrdersOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSupplyOrdersOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
