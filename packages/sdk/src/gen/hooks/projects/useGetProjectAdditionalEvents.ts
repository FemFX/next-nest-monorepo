import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectAdditionalEventsPathParams,
	GetProjectAdditionalEventsQueryResponse,
} from '../../types/projects/GetProjectAdditionalEvents';

type GetProjectAdditionalEventsClient = typeof client<
	GetProjectAdditionalEventsQueryResponse,
	Error,
	never
>;
type GetProjectAdditionalEvents = {
	data: GetProjectAdditionalEventsQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectAdditionalEventsPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectAdditionalEventsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectAdditionalEventsClient>[0]>;
		return: Awaited<ReturnType<GetProjectAdditionalEventsClient>>;
	};
};
export const getProjectAdditionalEventsQueryKey = (
	id: GetProjectAdditionalEventsPathParams['id'],
) =>
	[{ url: '/api/projects/:id/additional-events', params: { id: id } }] as const;
export type GetProjectAdditionalEventsQueryKey = ReturnType<
	typeof getProjectAdditionalEventsQueryKey
>;
export function getProjectAdditionalEventsQueryOptions(
	id: GetProjectAdditionalEventsPathParams['id'],
	options: GetProjectAdditionalEvents['client']['parameters'] = {},
) {
	const queryKey = getProjectAdditionalEventsQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectAdditionalEvents['data'],
				GetProjectAdditionalEvents['error']
			>({
				method: 'get',
				url: `/api/projects/${id}/additional-events`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Дополнительные события
 * @link /api/projects/:id/additional-events
 */
export function useGetProjectAdditionalEvents<
	TData = GetProjectAdditionalEvents['response'],
	TQueryData = GetProjectAdditionalEvents['response'],
	TQueryKey extends QueryKey = GetProjectAdditionalEventsQueryKey,
>(
	id: GetProjectAdditionalEventsPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectAdditionalEvents['response'],
				GetProjectAdditionalEvents['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectAdditionalEvents['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectAdditionalEvents['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectAdditionalEventsQueryKey(id);
	const query = useQuery({
		...(getProjectAdditionalEventsQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectAdditionalEvents['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
