import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectTitlePathParams,
	GetProjectTitleQueryResponse,
} from '../../types/projects/GetProjectTitle';

type GetProjectTitleClient = typeof client<
	GetProjectTitleQueryResponse,
	Error,
	never
>;
type GetProjectTitle = {
	data: GetProjectTitleQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectTitlePathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectTitleQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectTitleClient>[0]>;
		return: Awaited<ReturnType<GetProjectTitleClient>>;
	};
};
export const getProjectTitleQueryKey = (id: GetProjectTitlePathParams['id']) =>
	[{ url: '/api/projects/:id/title', params: { id: id } }] as const;
export type GetProjectTitleQueryKey = ReturnType<
	typeof getProjectTitleQueryKey
>;
export function getProjectTitleQueryOptions(
	id: GetProjectTitlePathParams['id'],
	options: GetProjectTitle['client']['parameters'] = {},
) {
	const queryKey = getProjectTitleQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectTitle['data'],
				GetProjectTitle['error']
			>({
				method: 'get',
				url: `/api/projects/${id}/title`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Получить название
 * @link /api/projects/:id/title
 */
export function useGetProjectTitle<
	TData = GetProjectTitle['response'],
	TQueryData = GetProjectTitle['response'],
	TQueryKey extends QueryKey = GetProjectTitleQueryKey,
>(
	id: GetProjectTitlePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectTitle['response'],
				GetProjectTitle['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectTitle['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectTitle['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectTitleQueryKey(id);
	const query = useQuery({
		...(getProjectTitleQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectTitle['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
