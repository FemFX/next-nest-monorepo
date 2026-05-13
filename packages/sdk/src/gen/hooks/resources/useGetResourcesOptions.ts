import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetResourcesOptionsQueryParams,
	GetResourcesOptionsQueryResponse,
} from '../../types/resources/GetResourcesOptions';

type GetResourcesOptionsClient = typeof client<
	GetResourcesOptionsQueryResponse,
	Error,
	never
>;
type GetResourcesOptions = {
	data: GetResourcesOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetResourcesOptionsQueryParams;
	headerParams: never;
	response: GetResourcesOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetResourcesOptionsClient>[0]>;
		return: Awaited<ReturnType<GetResourcesOptionsClient>>;
	};
};
export const getResourcesOptionsQueryKey = (
	params?: GetResourcesOptions['queryParams'],
) => [{ url: '/api/resources/options' }, ...(params ? [params] : [])] as const;
export type GetResourcesOptionsQueryKey = ReturnType<
	typeof getResourcesOptionsQueryKey
>;
export function getResourcesOptionsQueryOptions(
	params?: GetResourcesOptions['queryParams'],
	options: GetResourcesOptions['client']['parameters'] = {},
) {
	const queryKey = getResourcesOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetResourcesOptions['data'],
				GetResourcesOptions['error']
			>({
				method: 'get',
				url: '/api/resources/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/resources/options
 */
export function useGetResourcesOptions<
	TData = GetResourcesOptions['response'],
	TQueryData = GetResourcesOptions['response'],
	TQueryKey extends QueryKey = GetResourcesOptionsQueryKey,
>(
	params?: GetResourcesOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetResourcesOptions['response'],
				GetResourcesOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetResourcesOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetResourcesOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getResourcesOptionsQueryKey(params);
	const query = useQuery({
		...(getResourcesOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetResourcesOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
