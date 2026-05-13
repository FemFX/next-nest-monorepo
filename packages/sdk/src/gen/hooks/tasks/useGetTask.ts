import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetTaskPathParams,
	GetTaskQueryResponse,
} from '../../types/tasks/GetTask';

type GetTaskClient = typeof client<GetTaskQueryResponse, Error, never>;
type GetTask = {
	data: GetTaskQueryResponse;
	error: Error;
	request: never;
	pathParams: GetTaskPathParams;
	queryParams: never;
	headerParams: never;
	response: GetTaskQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTaskClient>[0]>;
		return: Awaited<ReturnType<GetTaskClient>>;
	};
};
export const getTaskQueryKey = (id: GetTaskPathParams['id']) =>
	[{ url: '/api/tasks/:id', params: { id: id } }] as const;
export type GetTaskQueryKey = ReturnType<typeof getTaskQueryKey>;
export function getTaskQueryOptions(
	id: GetTaskPathParams['id'],
	options: GetTask['client']['parameters'] = {},
) {
	const queryKey = getTaskQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetTask['data'], GetTask['error']>({
				method: 'get',
				url: `/api/tasks/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/tasks/:id
 */
export function useGetTask<
	TData = GetTask['response'],
	TQueryData = GetTask['response'],
	TQueryKey extends QueryKey = GetTaskQueryKey,
>(
	id: GetTaskPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTask['response'],
				GetTask['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTask['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTask['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTaskQueryKey(id);
	const query = useQuery({
		...(getTaskQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTask['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
