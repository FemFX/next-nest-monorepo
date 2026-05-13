import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetResourcesQueryResponse } from '../../types/resources/GetResources';

type GetResourcesClient = typeof client<
	GetResourcesQueryResponse,
	Error,
	never
>;
type GetResources = {
	data: GetResourcesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetResourcesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetResourcesClient>[0]>;
		return: Awaited<ReturnType<GetResourcesClient>>;
	};
};
export const getResourcesQueryKey = () => [{ url: '/api/resources' }] as const;
export type GetResourcesQueryKey = ReturnType<typeof getResourcesQueryKey>;
export function getResourcesQueryOptions(
	options: GetResources['client']['parameters'] = {},
) {
	const queryKey = getResourcesQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetResources['data'], GetResources['error']>({
				method: 'get',
				url: '/api/resources',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/resources
 */
export function useGetResources<
	TData = GetResources['response'],
	TQueryData = GetResources['response'],
	TQueryKey extends QueryKey = GetResourcesQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetResources['response'],
				GetResources['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetResources['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetResources['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getResourcesQueryKey();
	const query = useQuery({
		...(getResourcesQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetResources['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
