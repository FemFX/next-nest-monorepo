import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetTaskMembersPathParams,
	GetTaskMembersQueryResponse,
} from '../../types/taskMembers/GetTaskMembers';

type GetTaskMembersClient = typeof client<
	GetTaskMembersQueryResponse,
	Error,
	never
>;
type GetTaskMembers = {
	data: GetTaskMembersQueryResponse;
	error: Error;
	request: never;
	pathParams: GetTaskMembersPathParams;
	queryParams: never;
	headerParams: never;
	response: GetTaskMembersQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTaskMembersClient>[0]>;
		return: Awaited<ReturnType<GetTaskMembersClient>>;
	};
};
export const getTaskMembersQueryKey = (
	taskId: GetTaskMembersPathParams['taskId'],
) =>
	[{ url: '/api/tasks/:taskId/members', params: { taskId: taskId } }] as const;
export type GetTaskMembersQueryKey = ReturnType<typeof getTaskMembersQueryKey>;
export function getTaskMembersQueryOptions(
	taskId: GetTaskMembersPathParams['taskId'],
	options: GetTaskMembers['client']['parameters'] = {},
) {
	const queryKey = getTaskMembersQueryKey(taskId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetTaskMembers['data'], GetTaskMembers['error']>(
				{
					method: 'get',
					url: `/api/tasks/${taskId}/members`,
					...options,
				},
			);
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/tasks/:taskId/members
 */
export function useGetTaskMembers<
	TData = GetTaskMembers['response'],
	TQueryData = GetTaskMembers['response'],
	TQueryKey extends QueryKey = GetTaskMembersQueryKey,
>(
	taskId: GetTaskMembersPathParams['taskId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTaskMembers['response'],
				GetTaskMembers['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTaskMembers['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTaskMembers['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTaskMembersQueryKey(taskId);
	const query = useQuery({
		...(getTaskMembersQueryOptions(
			taskId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTaskMembers['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
