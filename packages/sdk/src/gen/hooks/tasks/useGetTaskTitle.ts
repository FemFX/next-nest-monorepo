import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetTaskTitlePathParams,
	GetTaskTitleQueryResponse,
} from '../../types/tasks/GetTaskTitle';

type GetTaskTitleClient = typeof client<
	GetTaskTitleQueryResponse,
	Error,
	never
>;
type GetTaskTitle = {
	data: GetTaskTitleQueryResponse;
	error: Error;
	request: never;
	pathParams: GetTaskTitlePathParams;
	queryParams: never;
	headerParams: never;
	response: GetTaskTitleQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTaskTitleClient>[0]>;
		return: Awaited<ReturnType<GetTaskTitleClient>>;
	};
};
export const getTaskTitleQueryKey = (id: GetTaskTitlePathParams['id']) =>
	[{ url: '/api/tasks/:id/title', params: { id: id } }] as const;
export type GetTaskTitleQueryKey = ReturnType<typeof getTaskTitleQueryKey>;
export function getTaskTitleQueryOptions(
	id: GetTaskTitlePathParams['id'],
	options: GetTaskTitle['client']['parameters'] = {},
) {
	const queryKey = getTaskTitleQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetTaskTitle['data'], GetTaskTitle['error']>({
				method: 'get',
				url: `/api/tasks/${id}/title`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Получить название
 * @link /api/tasks/:id/title
 */
export function useGetTaskTitle<
	TData = GetTaskTitle['response'],
	TQueryData = GetTaskTitle['response'],
	TQueryKey extends QueryKey = GetTaskTitleQueryKey,
>(
	id: GetTaskTitlePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTaskTitle['response'],
				GetTaskTitle['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTaskTitle['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTaskTitle['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTaskTitleQueryKey(id);
	const query = useQuery({
		...(getTaskTitleQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTaskTitle['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
