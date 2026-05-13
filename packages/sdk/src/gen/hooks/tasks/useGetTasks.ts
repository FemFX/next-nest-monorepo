import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetTasksQueryParams,
	GetTasksQueryResponse,
} from '../../types/tasks/GetTasks';

type GetTasksClient = typeof client<GetTasksQueryResponse, Error, never>;
type GetTasks = {
	data: GetTasksQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetTasksQueryParams;
	headerParams: never;
	response: GetTasksQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTasksClient>[0]>;
		return: Awaited<ReturnType<GetTasksClient>>;
	};
};
export const getTasksQueryKey = (params?: GetTasks['queryParams']) =>
	[{ url: '/api/tasks' }, ...(params ? [params] : [])] as const;
export type GetTasksQueryKey = ReturnType<typeof getTasksQueryKey>;
export function getTasksQueryOptions(
	params?: GetTasks['queryParams'],
	options: GetTasks['client']['parameters'] = {},
) {
	const queryKey = getTasksQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetTasks['data'], GetTasks['error']>({
				method: 'get',
				url: '/api/tasks',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/tasks
 */
export function useGetTasks<
	TData = GetTasks['response'],
	TQueryData = GetTasks['response'],
	TQueryKey extends QueryKey = GetTasksQueryKey,
>(
	params?: GetTasks['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTasks['response'],
				GetTasks['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTasks['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTasks['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTasksQueryKey(params);
	const query = useQuery({
		...(getTasksQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTasks['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
