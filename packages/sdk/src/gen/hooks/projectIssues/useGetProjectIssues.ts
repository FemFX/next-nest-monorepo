import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectIssuesQueryParams,
	GetProjectIssuesQueryResponse,
} from '../../types/projectIssues/GetProjectIssues';

type GetProjectIssuesClient = typeof client<
	GetProjectIssuesQueryResponse,
	Error,
	never
>;
type GetProjectIssues = {
	data: GetProjectIssuesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetProjectIssuesQueryParams;
	headerParams: never;
	response: GetProjectIssuesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectIssuesClient>[0]>;
		return: Awaited<ReturnType<GetProjectIssuesClient>>;
	};
};
export const getProjectIssuesQueryKey = (
	params?: GetProjectIssues['queryParams'],
) => [{ url: '/api/project-issues' }, ...(params ? [params] : [])] as const;
export type GetProjectIssuesQueryKey = ReturnType<
	typeof getProjectIssuesQueryKey
>;
export function getProjectIssuesQueryOptions(
	params?: GetProjectIssues['queryParams'],
	options: GetProjectIssues['client']['parameters'] = {},
) {
	const queryKey = getProjectIssuesQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectIssues['data'],
				GetProjectIssues['error']
			>({
				method: 'get',
				url: '/api/project-issues',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/project-issues
 */
export function useGetProjectIssues<
	TData = GetProjectIssues['response'],
	TQueryData = GetProjectIssues['response'],
	TQueryKey extends QueryKey = GetProjectIssuesQueryKey,
>(
	params?: GetProjectIssues['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectIssues['response'],
				GetProjectIssues['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectIssues['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectIssues['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectIssuesQueryKey(params);
	const query = useQuery({
		...(getProjectIssuesQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectIssues['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
