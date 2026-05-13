import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectMembersPathParams,
	GetProjectMembersQueryResponse,
} from '../../types/projectMembers/GetProjectMembers';

type GetProjectMembersClient = typeof client<
	GetProjectMembersQueryResponse,
	Error,
	never
>;
type GetProjectMembers = {
	data: GetProjectMembersQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectMembersPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectMembersQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectMembersClient>[0]>;
		return: Awaited<ReturnType<GetProjectMembersClient>>;
	};
};
export const getProjectMembersQueryKey = (
	projectId: GetProjectMembersPathParams['projectId'],
) =>
	[
		{
			url: '/api/projects/:projectId/members',
			params: { projectId: projectId },
		},
	] as const;
export type GetProjectMembersQueryKey = ReturnType<
	typeof getProjectMembersQueryKey
>;
export function getProjectMembersQueryOptions(
	projectId: GetProjectMembersPathParams['projectId'],
	options: GetProjectMembers['client']['parameters'] = {},
) {
	const queryKey = getProjectMembersQueryKey(projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectMembers['data'],
				GetProjectMembers['error']
			>({
				method: 'get',
				url: `/api/projects/${projectId}/members`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/projects/:projectId/members
 */
export function useGetProjectMembers<
	TData = GetProjectMembers['response'],
	TQueryData = GetProjectMembers['response'],
	TQueryKey extends QueryKey = GetProjectMembersQueryKey,
>(
	projectId: GetProjectMembersPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectMembers['response'],
				GetProjectMembers['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectMembers['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectMembers['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectMembersQueryKey(projectId);
	const query = useQuery({
		...(getProjectMembersQueryOptions(
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectMembers['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
