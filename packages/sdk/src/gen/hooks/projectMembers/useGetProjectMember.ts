import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectMemberPathParams,
	GetProjectMemberQueryResponse,
} from '../../types/projectMembers/GetProjectMember';

type GetProjectMemberClient = typeof client<
	GetProjectMemberQueryResponse,
	Error,
	never
>;
type GetProjectMember = {
	data: GetProjectMemberQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectMemberPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectMemberQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectMemberClient>[0]>;
		return: Awaited<ReturnType<GetProjectMemberClient>>;
	};
};
export const getProjectMemberQueryKey = (
	userId: GetProjectMemberPathParams['userId'],
	projectId: GetProjectMemberPathParams['projectId'],
) =>
	[
		{
			url: '/api/projects/:projectId/members/:userId',
			params: { projectId: projectId, userId: userId },
		},
	] as const;
export type GetProjectMemberQueryKey = ReturnType<
	typeof getProjectMemberQueryKey
>;
export function getProjectMemberQueryOptions(
	userId: GetProjectMemberPathParams['userId'],
	projectId: GetProjectMemberPathParams['projectId'],
	options: GetProjectMember['client']['parameters'] = {},
) {
	const queryKey = getProjectMemberQueryKey(userId, projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectMember['data'],
				GetProjectMember['error']
			>({
				method: 'get',
				url: `/api/projects/${projectId}/members/${userId}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/projects/:projectId/members/:userId
 */
export function useGetProjectMember<
	TData = GetProjectMember['response'],
	TQueryData = GetProjectMember['response'],
	TQueryKey extends QueryKey = GetProjectMemberQueryKey,
>(
	userId: GetProjectMemberPathParams['userId'],
	projectId: GetProjectMemberPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectMember['response'],
				GetProjectMember['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectMember['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectMember['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectMemberQueryKey(userId, projectId);
	const query = useQuery({
		...(getProjectMemberQueryOptions(
			userId,
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectMember['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
