import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetTaskEntitiesPathParams,
	GetTaskEntitiesQueryResponse,
} from '../../types/tasksEntities/GetTaskEntities';

type GetTaskEntitiesClient = typeof client<
	GetTaskEntitiesQueryResponse,
	Error,
	never
>;
type GetTaskEntities = {
	data: GetTaskEntitiesQueryResponse;
	error: Error;
	request: never;
	pathParams: GetTaskEntitiesPathParams;
	queryParams: never;
	headerParams: never;
	response: GetTaskEntitiesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTaskEntitiesClient>[0]>;
		return: Awaited<ReturnType<GetTaskEntitiesClient>>;
	};
};
export const getTaskEntitiesQueryKey = (id: GetTaskEntitiesPathParams['id']) =>
	[{ url: '/api/tasks/:id/relations', params: { id: id } }] as const;
export type GetTaskEntitiesQueryKey = ReturnType<
	typeof getTaskEntitiesQueryKey
>;
export function getTaskEntitiesQueryOptions(
	id: GetTaskEntitiesPathParams['id'],
	options: GetTaskEntities['client']['parameters'] = {},
) {
	const queryKey = getTaskEntitiesQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetTaskEntities['data'],
				GetTaskEntities['error']
			>({
				method: 'get',
				url: `/api/tasks/${id}/relations`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/tasks/:id/relations
 */
export function useGetTaskEntities<
	TData = GetTaskEntities['response'],
	TQueryData = GetTaskEntities['response'],
	TQueryKey extends QueryKey = GetTaskEntitiesQueryKey,
>(
	id: GetTaskEntitiesPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTaskEntities['response'],
				GetTaskEntities['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTaskEntities['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTaskEntities['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTaskEntitiesQueryKey(id);
	const query = useQuery({
		...(getTaskEntitiesQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTaskEntities['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
