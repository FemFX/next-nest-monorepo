import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetProjectOptionsQueryResponse } from '../../types/projects/GetProjectOptions';

type GetProjectOptionsClient = typeof client<
	GetProjectOptionsQueryResponse,
	Error,
	never
>;
type GetProjectOptions = {
	data: GetProjectOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetProjectOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectOptionsClient>[0]>;
		return: Awaited<ReturnType<GetProjectOptionsClient>>;
	};
};
export const getProjectOptionsQueryKey = () =>
	[{ url: '/api/projects/options' }] as const;
export type GetProjectOptionsQueryKey = ReturnType<
	typeof getProjectOptionsQueryKey
>;
export function getProjectOptionsQueryOptions(
	options: GetProjectOptions['client']['parameters'] = {},
) {
	const queryKey = getProjectOptionsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectOptions['data'],
				GetProjectOptions['error']
			>({
				method: 'get',
				url: '/api/projects/options',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/projects/options
 */
export function useGetProjectOptions<
	TData = GetProjectOptions['response'],
	TQueryData = GetProjectOptions['response'],
	TQueryKey extends QueryKey = GetProjectOptionsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectOptions['response'],
				GetProjectOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectOptionsQueryKey();
	const query = useQuery({
		...(getProjectOptionsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
