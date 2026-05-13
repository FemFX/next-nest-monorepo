import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetSupplyRequestsQueryParams,
	GetSupplyRequestsQueryResponse,
} from '../../types/supplyRequests/GetSupplyRequests';

type GetSupplyRequestsClient = typeof client<
	GetSupplyRequestsQueryResponse,
	Error,
	never
>;
type GetSupplyRequests = {
	data: GetSupplyRequestsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetSupplyRequestsQueryParams;
	headerParams: never;
	response: GetSupplyRequestsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSupplyRequestsClient>[0]>;
		return: Awaited<ReturnType<GetSupplyRequestsClient>>;
	};
};
export const getSupplyRequestsQueryKey = (
	params?: GetSupplyRequests['queryParams'],
) => [{ url: '/api/supply-requests' }, ...(params ? [params] : [])] as const;
export type GetSupplyRequestsQueryKey = ReturnType<
	typeof getSupplyRequestsQueryKey
>;
export function getSupplyRequestsQueryOptions(
	params?: GetSupplyRequests['queryParams'],
	options: GetSupplyRequests['client']['parameters'] = {},
) {
	const queryKey = getSupplyRequestsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetSupplyRequests['data'],
				GetSupplyRequests['error']
			>({
				method: 'get',
				url: '/api/supply-requests',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/supply-requests
 */
export function useGetSupplyRequests<
	TData = GetSupplyRequests['response'],
	TQueryData = GetSupplyRequests['response'],
	TQueryKey extends QueryKey = GetSupplyRequestsQueryKey,
>(
	params?: GetSupplyRequests['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSupplyRequests['response'],
				GetSupplyRequests['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSupplyRequests['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSupplyRequests['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getSupplyRequestsQueryKey(params);
	const query = useQuery({
		...(getSupplyRequestsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSupplyRequests['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
