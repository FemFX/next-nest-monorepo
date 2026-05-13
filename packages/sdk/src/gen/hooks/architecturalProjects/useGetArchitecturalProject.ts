import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetArchitecturalProjectPathParams,
	GetArchitecturalProjectQueryResponse,
} from '../../types/architecturalProjects/GetArchitecturalProject';

type GetArchitecturalProjectClient = typeof client<
	GetArchitecturalProjectQueryResponse,
	Error,
	never
>;
type GetArchitecturalProject = {
	data: GetArchitecturalProjectQueryResponse;
	error: Error;
	request: never;
	pathParams: GetArchitecturalProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: GetArchitecturalProjectQueryResponse;
	client: {
		parameters: Partial<Parameters<GetArchitecturalProjectClient>[0]>;
		return: Awaited<ReturnType<GetArchitecturalProjectClient>>;
	};
};
export const getArchitecturalProjectQueryKey = (
	id: GetArchitecturalProjectPathParams['id'],
) => [{ url: '/api/architectural-projects/:id', params: { id: id } }] as const;
export type GetArchitecturalProjectQueryKey = ReturnType<
	typeof getArchitecturalProjectQueryKey
>;
export function getArchitecturalProjectQueryOptions(
	id: GetArchitecturalProjectPathParams['id'],
	options: GetArchitecturalProject['client']['parameters'] = {},
) {
	const queryKey = getArchitecturalProjectQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetArchitecturalProject['data'],
				GetArchitecturalProject['error']
			>({
				method: 'get',
				url: `/api/architectural-projects/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/architectural-projects/:id
 */
export function useGetArchitecturalProject<
	TData = GetArchitecturalProject['response'],
	TQueryData = GetArchitecturalProject['response'],
	TQueryKey extends QueryKey = GetArchitecturalProjectQueryKey,
>(
	id: GetArchitecturalProjectPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetArchitecturalProject['response'],
				GetArchitecturalProject['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetArchitecturalProject['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetArchitecturalProject['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getArchitecturalProjectQueryKey(id);
	const query = useQuery({
		...(getArchitecturalProjectQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetArchitecturalProject['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
