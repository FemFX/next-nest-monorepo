import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetWorksQueryResponse } from '../../types/works/GetWorks';

type GetWorksClient = typeof client<GetWorksQueryResponse, Error, never>;
type GetWorks = {
	data: GetWorksQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetWorksQueryResponse;
	client: {
		parameters: Partial<Parameters<GetWorksClient>[0]>;
		return: Awaited<ReturnType<GetWorksClient>>;
	};
};
export const getWorksQueryKey = () => [{ url: '/api/works' }] as const;
export type GetWorksQueryKey = ReturnType<typeof getWorksQueryKey>;
export function getWorksQueryOptions(
	options: GetWorks['client']['parameters'] = {},
) {
	const queryKey = getWorksQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetWorks['data'], GetWorks['error']>({
				method: 'get',
				url: '/api/works',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/works
 */
export function useGetWorks<
	TData = GetWorks['response'],
	TQueryData = GetWorks['response'],
	TQueryKey extends QueryKey = GetWorksQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetWorks['response'],
				GetWorks['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetWorks['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetWorks['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getWorksQueryKey();
	const query = useQuery({
		...(getWorksQueryOptions(clientOptions) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetWorks['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
