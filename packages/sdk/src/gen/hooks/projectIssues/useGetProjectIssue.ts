import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectIssuePathParams,
	GetProjectIssueQueryResponse,
} from '../../types/projectIssues/GetProjectIssue';

type GetProjectIssueClient = typeof client<
	GetProjectIssueQueryResponse,
	Error,
	never
>;
type GetProjectIssue = {
	data: GetProjectIssueQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectIssuePathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectIssueQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectIssueClient>[0]>;
		return: Awaited<ReturnType<GetProjectIssueClient>>;
	};
};
export const getProjectIssueQueryKey = (id: GetProjectIssuePathParams['id']) =>
	[{ url: '/api/project-issues/:id', params: { id: id } }] as const;
export type GetProjectIssueQueryKey = ReturnType<
	typeof getProjectIssueQueryKey
>;
export function getProjectIssueQueryOptions(
	id: GetProjectIssuePathParams['id'],
	options: GetProjectIssue['client']['parameters'] = {},
) {
	const queryKey = getProjectIssueQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectIssue['data'],
				GetProjectIssue['error']
			>({
				method: 'get',
				url: `/api/project-issues/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/project-issues/:id
 */
export function useGetProjectIssue<
	TData = GetProjectIssue['response'],
	TQueryData = GetProjectIssue['response'],
	TQueryKey extends QueryKey = GetProjectIssueQueryKey,
>(
	id: GetProjectIssuePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectIssue['response'],
				GetProjectIssue['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectIssue['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectIssue['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectIssueQueryKey(id);
	const query = useQuery({
		...(getProjectIssueQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectIssue['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
