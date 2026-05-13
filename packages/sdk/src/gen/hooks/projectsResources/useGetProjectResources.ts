import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectResourcesQueryParams,
	GetProjectResourcesQueryResponse,
} from '../../types/projectsResources/GetProjectResources';

type GetProjectResourcesClient = typeof client<
	GetProjectResourcesQueryResponse,
	Error,
	never
>;
type GetProjectResources = {
	data: GetProjectResourcesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetProjectResourcesQueryParams;
	headerParams: never;
	response: GetProjectResourcesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectResourcesClient>[0]>;
		return: Awaited<ReturnType<GetProjectResourcesClient>>;
	};
};
export const getProjectResourcesQueryKey = (
	params?: GetProjectResources['queryParams'],
) => [{ url: '/api/project-resources' }, ...(params ? [params] : [])] as const;
export type GetProjectResourcesQueryKey = ReturnType<
	typeof getProjectResourcesQueryKey
>;
export function getProjectResourcesQueryOptions(
	params?: GetProjectResources['queryParams'],
	options: GetProjectResources['client']['parameters'] = {},
) {
	const queryKey = getProjectResourcesQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectResources['data'],
				GetProjectResources['error']
			>({
				method: 'get',
				url: '/api/project-resources',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/project-resources
 */
export function useGetProjectResources<
	TData = GetProjectResources['response'],
	TQueryData = GetProjectResources['response'],
	TQueryKey extends QueryKey = GetProjectResourcesQueryKey,
>(
	params?: GetProjectResources['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectResources['response'],
				GetProjectResources['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectResources['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectResources['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectResourcesQueryKey(params);
	const query = useQuery({
		...(getProjectResourcesQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectResources['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
