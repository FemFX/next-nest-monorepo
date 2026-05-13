import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetArchitecturalProjectsQueryParams,
	GetArchitecturalProjectsQueryResponse,
} from '../../types/architecturalProjects/GetArchitecturalProjects';

type GetArchitecturalProjectsClient = typeof client<
	GetArchitecturalProjectsQueryResponse,
	Error,
	never
>;
type GetArchitecturalProjects = {
	data: GetArchitecturalProjectsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetArchitecturalProjectsQueryParams;
	headerParams: never;
	response: GetArchitecturalProjectsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetArchitecturalProjectsClient>[0]>;
		return: Awaited<ReturnType<GetArchitecturalProjectsClient>>;
	};
};
export const getArchitecturalProjectsQueryKey = (
	params?: GetArchitecturalProjects['queryParams'],
) =>
	[
		{ url: '/api/architectural-projects' },
		...(params ? [params] : []),
	] as const;
export type GetArchitecturalProjectsQueryKey = ReturnType<
	typeof getArchitecturalProjectsQueryKey
>;
export function getArchitecturalProjectsQueryOptions(
	params?: GetArchitecturalProjects['queryParams'],
	options: GetArchitecturalProjects['client']['parameters'] = {},
) {
	const queryKey = getArchitecturalProjectsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetArchitecturalProjects['data'],
				GetArchitecturalProjects['error']
			>({
				method: 'get',
				url: '/api/architectural-projects',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/architectural-projects
 */
export function useGetArchitecturalProjects<
	TData = GetArchitecturalProjects['response'],
	TQueryData = GetArchitecturalProjects['response'],
	TQueryKey extends QueryKey = GetArchitecturalProjectsQueryKey,
>(
	params?: GetArchitecturalProjects['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetArchitecturalProjects['response'],
				GetArchitecturalProjects['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetArchitecturalProjects['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetArchitecturalProjects['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getArchitecturalProjectsQueryKey(params);
	const query = useQuery({
		...(getArchitecturalProjectsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetArchitecturalProjects['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
