import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetTasksOptionsQueryResponse } from '../../types/tasks/GetTasksOptions';

type GetTasksOptionsClient = typeof client<
	GetTasksOptionsQueryResponse,
	Error,
	never
>;
type GetTasksOptions = {
	data: GetTasksOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetTasksOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTasksOptionsClient>[0]>;
		return: Awaited<ReturnType<GetTasksOptionsClient>>;
	};
};
export const getTasksOptionsQueryKey = () =>
	[{ url: '/api/tasks/options' }] as const;
export type GetTasksOptionsQueryKey = ReturnType<
	typeof getTasksOptionsQueryKey
>;
export function getTasksOptionsQueryOptions(
	options: GetTasksOptions['client']['parameters'] = {},
) {
	const queryKey = getTasksOptionsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetTasksOptions['data'],
				GetTasksOptions['error']
			>({
				method: 'get',
				url: '/api/tasks/options',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/tasks/options
 */
export function useGetTasksOptions<
	TData = GetTasksOptions['response'],
	TQueryData = GetTasksOptions['response'],
	TQueryKey extends QueryKey = GetTasksOptionsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTasksOptions['response'],
				GetTasksOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTasksOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTasksOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTasksOptionsQueryKey();
	const query = useQuery({
		...(getTasksOptionsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTasksOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
