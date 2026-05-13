import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetArchitecturalProjectMembersPathParams,
	GetArchitecturalProjectMembersQueryResponse,
} from '../../types/architecturalProjectMembers/GetArchitecturalProjectMembers';

type GetArchitecturalProjectMembersClient = typeof client<
	GetArchitecturalProjectMembersQueryResponse,
	Error,
	never
>;
type GetArchitecturalProjectMembers = {
	data: GetArchitecturalProjectMembersQueryResponse;
	error: Error;
	request: never;
	pathParams: GetArchitecturalProjectMembersPathParams;
	queryParams: never;
	headerParams: never;
	response: GetArchitecturalProjectMembersQueryResponse;
	client: {
		parameters: Partial<Parameters<GetArchitecturalProjectMembersClient>[0]>;
		return: Awaited<ReturnType<GetArchitecturalProjectMembersClient>>;
	};
};
export const getArchitecturalProjectMembersQueryKey = (
	projectId: GetArchitecturalProjectMembersPathParams['projectId'],
) =>
	[
		{
			url: '/api/architectural-projects/:projectId/members',
			params: { projectId: projectId },
		},
	] as const;
export type GetArchitecturalProjectMembersQueryKey = ReturnType<
	typeof getArchitecturalProjectMembersQueryKey
>;
export function getArchitecturalProjectMembersQueryOptions(
	projectId: GetArchitecturalProjectMembersPathParams['projectId'],
	options: GetArchitecturalProjectMembers['client']['parameters'] = {},
) {
	const queryKey = getArchitecturalProjectMembersQueryKey(projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetArchitecturalProjectMembers['data'],
				GetArchitecturalProjectMembers['error']
			>({
				method: 'get',
				url: `/api/architectural-projects/${projectId}/members`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/architectural-projects/:projectId/members
 */
export function useGetArchitecturalProjectMembers<
	TData = GetArchitecturalProjectMembers['response'],
	TQueryData = GetArchitecturalProjectMembers['response'],
	TQueryKey extends QueryKey = GetArchitecturalProjectMembersQueryKey,
>(
	projectId: GetArchitecturalProjectMembersPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetArchitecturalProjectMembers['response'],
				GetArchitecturalProjectMembers['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetArchitecturalProjectMembers['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetArchitecturalProjectMembers['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getArchitecturalProjectMembersQueryKey(projectId);
	const query = useQuery({
		...(getArchitecturalProjectMembersQueryOptions(
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetArchitecturalProjectMembers['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
