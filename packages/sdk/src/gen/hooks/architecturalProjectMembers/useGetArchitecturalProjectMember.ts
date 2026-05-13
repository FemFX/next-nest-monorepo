import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetArchitecturalProjectMemberPathParams,
	GetArchitecturalProjectMemberQueryResponse,
} from '../../types/architecturalProjectMembers/GetArchitecturalProjectMember';

type GetArchitecturalProjectMemberClient = typeof client<
	GetArchitecturalProjectMemberQueryResponse,
	Error,
	never
>;
type GetArchitecturalProjectMember = {
	data: GetArchitecturalProjectMemberQueryResponse;
	error: Error;
	request: never;
	pathParams: GetArchitecturalProjectMemberPathParams;
	queryParams: never;
	headerParams: never;
	response: GetArchitecturalProjectMemberQueryResponse;
	client: {
		parameters: Partial<Parameters<GetArchitecturalProjectMemberClient>[0]>;
		return: Awaited<ReturnType<GetArchitecturalProjectMemberClient>>;
	};
};
export const getArchitecturalProjectMemberQueryKey = (
	userId: GetArchitecturalProjectMemberPathParams['userId'],
	projectId: GetArchitecturalProjectMemberPathParams['projectId'],
) =>
	[
		{
			url: '/api/architectural-projects/:projectId/members/:userId',
			params: { projectId: projectId, userId: userId },
		},
	] as const;
export type GetArchitecturalProjectMemberQueryKey = ReturnType<
	typeof getArchitecturalProjectMemberQueryKey
>;
export function getArchitecturalProjectMemberQueryOptions(
	userId: GetArchitecturalProjectMemberPathParams['userId'],
	projectId: GetArchitecturalProjectMemberPathParams['projectId'],
	options: GetArchitecturalProjectMember['client']['parameters'] = {},
) {
	const queryKey = getArchitecturalProjectMemberQueryKey(userId, projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetArchitecturalProjectMember['data'],
				GetArchitecturalProjectMember['error']
			>({
				method: 'get',
				url: `/api/architectural-projects/${projectId}/members/${userId}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/architectural-projects/:projectId/members/:userId
 */
export function useGetArchitecturalProjectMember<
	TData = GetArchitecturalProjectMember['response'],
	TQueryData = GetArchitecturalProjectMember['response'],
	TQueryKey extends QueryKey = GetArchitecturalProjectMemberQueryKey,
>(
	userId: GetArchitecturalProjectMemberPathParams['userId'],
	projectId: GetArchitecturalProjectMemberPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetArchitecturalProjectMember['response'],
				GetArchitecturalProjectMember['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetArchitecturalProjectMember['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetArchitecturalProjectMember['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		getArchitecturalProjectMemberQueryKey(userId, projectId);
	const query = useQuery({
		...(getArchitecturalProjectMemberQueryOptions(
			userId,
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetArchitecturalProjectMember['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
