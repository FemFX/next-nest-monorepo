import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetSupplyRequestsOptionsQueryParams,
	GetSupplyRequestsOptionsQueryResponse,
} from '../../types/supplyRequests/GetSupplyRequestsOptions';

type GetSupplyRequestsOptionsClient = typeof client<
	GetSupplyRequestsOptionsQueryResponse,
	Error,
	never
>;
type GetSupplyRequestsOptions = {
	data: GetSupplyRequestsOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetSupplyRequestsOptionsQueryParams;
	headerParams: never;
	response: GetSupplyRequestsOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSupplyRequestsOptionsClient>[0]>;
		return: Awaited<ReturnType<GetSupplyRequestsOptionsClient>>;
	};
};
export const getSupplyRequestsOptionsQueryKey = (
	params?: GetSupplyRequestsOptions['queryParams'],
) =>
	[
		{ url: '/api/supply-requests/options' },
		...(params ? [params] : []),
	] as const;
export type GetSupplyRequestsOptionsQueryKey = ReturnType<
	typeof getSupplyRequestsOptionsQueryKey
>;
export function getSupplyRequestsOptionsQueryOptions(
	params?: GetSupplyRequestsOptions['queryParams'],
	options: GetSupplyRequestsOptions['client']['parameters'] = {},
) {
	const queryKey = getSupplyRequestsOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetSupplyRequestsOptions['data'],
				GetSupplyRequestsOptions['error']
			>({
				method: 'get',
				url: '/api/supply-requests/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/supply-requests/options
 */
export function useGetSupplyRequestsOptions<
	TData = GetSupplyRequestsOptions['response'],
	TQueryData = GetSupplyRequestsOptions['response'],
	TQueryKey extends QueryKey = GetSupplyRequestsOptionsQueryKey,
>(
	params?: GetSupplyRequestsOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSupplyRequestsOptions['response'],
				GetSupplyRequestsOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSupplyRequestsOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSupplyRequestsOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getSupplyRequestsOptionsQueryKey(params);
	const query = useQuery({
		...(getSupplyRequestsOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSupplyRequestsOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
