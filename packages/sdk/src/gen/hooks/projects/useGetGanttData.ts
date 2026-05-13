import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetGanttDataPathParams,
	GetGanttDataQueryResponse,
} from '../../types/projects/GetGanttData';

type GetGanttDataClient = typeof client<
	GetGanttDataQueryResponse,
	Error,
	never
>;
type GetGanttData = {
	data: GetGanttDataQueryResponse;
	error: Error;
	request: never;
	pathParams: GetGanttDataPathParams;
	queryParams: never;
	headerParams: never;
	response: GetGanttDataQueryResponse;
	client: {
		parameters: Partial<Parameters<GetGanttDataClient>[0]>;
		return: Awaited<ReturnType<GetGanttDataClient>>;
	};
};
export const getGanttDataQueryKey = (id: GetGanttDataPathParams['id']) =>
	[{ url: '/api/projects/:id/gantt', params: { id: id } }] as const;
export type GetGanttDataQueryKey = ReturnType<typeof getGanttDataQueryKey>;
export function getGanttDataQueryOptions(
	id: GetGanttDataPathParams['id'],
	options: GetGanttData['client']['parameters'] = {},
) {
	const queryKey = getGanttDataQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetGanttData['data'], GetGanttData['error']>({
				method: 'get',
				url: `/api/projects/${id}/gantt`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Получить данные
 * @link /api/projects/:id/gantt
 */
export function useGetGanttData<
	TData = GetGanttData['response'],
	TQueryData = GetGanttData['response'],
	TQueryKey extends QueryKey = GetGanttDataQueryKey,
>(
	id: GetGanttDataPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetGanttData['response'],
				GetGanttData['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetGanttData['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetGanttData['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getGanttDataQueryKey(id);
	const query = useQuery({
		...(getGanttDataQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetGanttData['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
