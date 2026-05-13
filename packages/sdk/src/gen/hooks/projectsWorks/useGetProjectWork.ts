import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectWorkPathParams,
	GetProjectWorkQueryResponse,
} from '../../types/projectsWorks/GetProjectWork';

type GetProjectWorkClient = typeof client<
	GetProjectWorkQueryResponse,
	Error,
	never
>;
type GetProjectWork = {
	data: GetProjectWorkQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectWorkQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectWorkClient>[0]>;
		return: Awaited<ReturnType<GetProjectWorkClient>>;
	};
};
export const getProjectWorkQueryKey = (id: GetProjectWorkPathParams['id']) =>
	[{ url: '/api/project-works/:id', params: { id: id } }] as const;
export type GetProjectWorkQueryKey = ReturnType<typeof getProjectWorkQueryKey>;
export function getProjectWorkQueryOptions(
	id: GetProjectWorkPathParams['id'],
	options: GetProjectWork['client']['parameters'] = {},
) {
	const queryKey = getProjectWorkQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetProjectWork['data'], GetProjectWork['error']>(
				{
					method: 'get',
					url: `/api/project-works/${id}`,
					...options,
				},
			);
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/project-works/:id
 */
export function useGetProjectWork<
	TData = GetProjectWork['response'],
	TQueryData = GetProjectWork['response'],
	TQueryKey extends QueryKey = GetProjectWorkQueryKey,
>(
	id: GetProjectWorkPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectWork['response'],
				GetProjectWork['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectWork['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectWork['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectWorkQueryKey(id);
	const query = useQuery({
		...(getProjectWorkQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectWork['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
