import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectPathParams,
	GetProjectQueryResponse,
} from '../../types/projects/GetProject';

type GetProjectClient = typeof client<GetProjectQueryResponse, Error, never>;
type GetProject = {
	data: GetProjectQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectClient>[0]>;
		return: Awaited<ReturnType<GetProjectClient>>;
	};
};
export const getProjectQueryKey = (id: GetProjectPathParams['id']) =>
	[{ url: '/api/projects/:id', params: { id: id } }] as const;
export type GetProjectQueryKey = ReturnType<typeof getProjectQueryKey>;
export function getProjectQueryOptions(
	id: GetProjectPathParams['id'],
	options: GetProject['client']['parameters'] = {},
) {
	const queryKey = getProjectQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetProject['data'], GetProject['error']>({
				method: 'get',
				url: `/api/projects/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/projects/:id
 */
export function useGetProject<
	TData = GetProject['response'],
	TQueryData = GetProject['response'],
	TQueryKey extends QueryKey = GetProjectQueryKey,
>(
	id: GetProjectPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProject['response'],
				GetProject['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProject['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProject['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectQueryKey(id);
	const query = useQuery({
		...(getProjectQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProject['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
