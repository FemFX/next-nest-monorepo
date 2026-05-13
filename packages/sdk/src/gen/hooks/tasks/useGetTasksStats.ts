import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetTasksStatsQueryResponse } from '../../types/tasks/GetTasksStats';

type GetTasksStatsClient = typeof client<
	GetTasksStatsQueryResponse,
	Error,
	never
>;
type GetTasksStats = {
	data: GetTasksStatsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetTasksStatsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTasksStatsClient>[0]>;
		return: Awaited<ReturnType<GetTasksStatsClient>>;
	};
};
export const getTasksStatsQueryKey = () =>
	[{ url: '/api/tasks/stats' }] as const;
export type GetTasksStatsQueryKey = ReturnType<typeof getTasksStatsQueryKey>;
export function getTasksStatsQueryOptions(
	options: GetTasksStats['client']['parameters'] = {},
) {
	const queryKey = getTasksStatsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetTasksStats['data'], GetTasksStats['error']>({
				method: 'get',
				url: '/api/tasks/stats',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Статистика
 * @link /api/tasks/stats
 */
export function useGetTasksStats<
	TData = GetTasksStats['response'],
	TQueryData = GetTasksStats['response'],
	TQueryKey extends QueryKey = GetTasksStatsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTasksStats['response'],
				GetTasksStats['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTasksStats['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTasksStats['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTasksStatsQueryKey();
	const query = useQuery({
		...(getTasksStatsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTasksStats['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
