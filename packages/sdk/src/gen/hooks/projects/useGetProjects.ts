import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectsQueryParams,
	GetProjectsQueryResponse,
} from '../../types/projects/GetProjects';

type GetProjectsClient = typeof client<GetProjectsQueryResponse, Error, never>;
type GetProjects = {
	data: GetProjectsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetProjectsQueryParams;
	headerParams: never;
	response: GetProjectsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectsClient>[0]>;
		return: Awaited<ReturnType<GetProjectsClient>>;
	};
};
export const getProjectsQueryKey = (params?: GetProjects['queryParams']) =>
	[{ url: '/api/projects' }, ...(params ? [params] : [])] as const;
export type GetProjectsQueryKey = ReturnType<typeof getProjectsQueryKey>;
export function getProjectsQueryOptions(
	params?: GetProjects['queryParams'],
	options: GetProjects['client']['parameters'] = {},
) {
	const queryKey = getProjectsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetProjects['data'], GetProjects['error']>({
				method: 'get',
				url: '/api/projects',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/projects
 */
export function useGetProjects<
	TData = GetProjects['response'],
	TQueryData = GetProjects['response'],
	TQueryKey extends QueryKey = GetProjectsQueryKey,
>(
	params?: GetProjects['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjects['response'],
				GetProjects['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjects['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjects['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectsQueryKey(params);
	const query = useQuery({
		...(getProjectsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjects['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
