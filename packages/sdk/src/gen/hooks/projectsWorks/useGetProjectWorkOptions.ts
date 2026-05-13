import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectWorkOptionsQueryParams,
	GetProjectWorkOptionsQueryResponse,
} from '../../types/projectsWorks/GetProjectWorkOptions';

type GetProjectWorkOptionsClient = typeof client<
	GetProjectWorkOptionsQueryResponse,
	Error,
	never
>;
type GetProjectWorkOptions = {
	data: GetProjectWorkOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetProjectWorkOptionsQueryParams;
	headerParams: never;
	response: GetProjectWorkOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectWorkOptionsClient>[0]>;
		return: Awaited<ReturnType<GetProjectWorkOptionsClient>>;
	};
};
export const getProjectWorkOptionsQueryKey = (
	params?: GetProjectWorkOptions['queryParams'],
) =>
	[{ url: '/api/project-works/options' }, ...(params ? [params] : [])] as const;
export type GetProjectWorkOptionsQueryKey = ReturnType<
	typeof getProjectWorkOptionsQueryKey
>;
export function getProjectWorkOptionsQueryOptions(
	params?: GetProjectWorkOptions['queryParams'],
	options: GetProjectWorkOptions['client']['parameters'] = {},
) {
	const queryKey = getProjectWorkOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectWorkOptions['data'],
				GetProjectWorkOptions['error']
			>({
				method: 'get',
				url: '/api/project-works/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/project-works/options
 */
export function useGetProjectWorkOptions<
	TData = GetProjectWorkOptions['response'],
	TQueryData = GetProjectWorkOptions['response'],
	TQueryKey extends QueryKey = GetProjectWorkOptionsQueryKey,
>(
	params?: GetProjectWorkOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectWorkOptions['response'],
				GetProjectWorkOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectWorkOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectWorkOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectWorkOptionsQueryKey(params);
	const query = useQuery({
		...(getProjectWorkOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectWorkOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
