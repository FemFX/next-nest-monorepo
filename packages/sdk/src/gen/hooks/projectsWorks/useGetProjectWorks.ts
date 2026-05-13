import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectWorksQueryParams,
	GetProjectWorksQueryResponse,
} from '../../types/projectsWorks/GetProjectWorks';

type GetProjectWorksClient = typeof client<
	GetProjectWorksQueryResponse,
	Error,
	never
>;
type GetProjectWorks = {
	data: GetProjectWorksQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetProjectWorksQueryParams;
	headerParams: never;
	response: GetProjectWorksQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectWorksClient>[0]>;
		return: Awaited<ReturnType<GetProjectWorksClient>>;
	};
};
export const getProjectWorksQueryKey = (
	params?: GetProjectWorks['queryParams'],
) => [{ url: '/api/project-works' }, ...(params ? [params] : [])] as const;
export type GetProjectWorksQueryKey = ReturnType<
	typeof getProjectWorksQueryKey
>;
export function getProjectWorksQueryOptions(
	params?: GetProjectWorks['queryParams'],
	options: GetProjectWorks['client']['parameters'] = {},
) {
	const queryKey = getProjectWorksQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectWorks['data'],
				GetProjectWorks['error']
			>({
				method: 'get',
				url: '/api/project-works',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/project-works
 */
export function useGetProjectWorks<
	TData = GetProjectWorks['response'],
	TQueryData = GetProjectWorks['response'],
	TQueryKey extends QueryKey = GetProjectWorksQueryKey,
>(
	params?: GetProjectWorks['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectWorks['response'],
				GetProjectWorks['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectWorks['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectWorks['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectWorksQueryKey(params);
	const query = useQuery({
		...(getProjectWorksQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectWorks['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
