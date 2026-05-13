import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectResourcePathParams,
	GetProjectResourceQueryResponse,
} from '../../types/projectsResources/GetProjectResource';

type GetProjectResourceClient = typeof client<
	GetProjectResourceQueryResponse,
	Error,
	never
>;
type GetProjectResource = {
	data: GetProjectResourceQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectResourcePathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectResourceQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectResourceClient>[0]>;
		return: Awaited<ReturnType<GetProjectResourceClient>>;
	};
};
export const getProjectResourceQueryKey = (
	id: GetProjectResourcePathParams['id'],
) => [{ url: '/api/project-resources/:id', params: { id: id } }] as const;
export type GetProjectResourceQueryKey = ReturnType<
	typeof getProjectResourceQueryKey
>;
export function getProjectResourceQueryOptions(
	id: GetProjectResourcePathParams['id'],
	options: GetProjectResource['client']['parameters'] = {},
) {
	const queryKey = getProjectResourceQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectResource['data'],
				GetProjectResource['error']
			>({
				method: 'get',
				url: `/api/project-resources/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/project-resources/:id
 */
export function useGetProjectResource<
	TData = GetProjectResource['response'],
	TQueryData = GetProjectResource['response'],
	TQueryKey extends QueryKey = GetProjectResourceQueryKey,
>(
	id: GetProjectResourcePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectResource['response'],
				GetProjectResource['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectResource['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectResource['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectResourceQueryKey(id);
	const query = useQuery({
		...(getProjectResourceQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectResource['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
