import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetTaskLabelsQueryResponse } from '../../types/taskLabels/GetTaskLabels';

type GetTaskLabelsClient = typeof client<
	GetTaskLabelsQueryResponse,
	Error,
	never
>;
type GetTaskLabels = {
	data: GetTaskLabelsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetTaskLabelsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTaskLabelsClient>[0]>;
		return: Awaited<ReturnType<GetTaskLabelsClient>>;
	};
};
export const getTaskLabelsQueryKey = () =>
	[{ url: '/api/task-labels' }] as const;
export type GetTaskLabelsQueryKey = ReturnType<typeof getTaskLabelsQueryKey>;
export function getTaskLabelsQueryOptions(
	options: GetTaskLabels['client']['parameters'] = {},
) {
	const queryKey = getTaskLabelsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetTaskLabels['data'], GetTaskLabels['error']>({
				method: 'get',
				url: '/api/task-labels',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/task-labels
 */
export function useGetTaskLabels<
	TData = GetTaskLabels['response'],
	TQueryData = GetTaskLabels['response'],
	TQueryKey extends QueryKey = GetTaskLabelsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTaskLabels['response'],
				GetTaskLabels['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTaskLabels['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTaskLabels['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTaskLabelsQueryKey();
	const query = useQuery({
		...(getTaskLabelsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTaskLabels['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
