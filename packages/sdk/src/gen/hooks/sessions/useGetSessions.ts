import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetSessionsQueryResponse } from '../../types/sessions/GetSessions';

type GetSessionsClient = typeof client<GetSessionsQueryResponse, Error, never>;
type GetSessions = {
	data: GetSessionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetSessionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSessionsClient>[0]>;
		return: Awaited<ReturnType<GetSessionsClient>>;
	};
};
export const getSessionsQueryKey = () => [{ url: '/api/sessions' }] as const;
export type GetSessionsQueryKey = ReturnType<typeof getSessionsQueryKey>;
export function getSessionsQueryOptions(
	options: GetSessions['client']['parameters'] = {},
) {
	const queryKey = getSessionsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetSessions['data'], GetSessions['error']>({
				method: 'get',
				url: '/api/sessions',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список сессий
 * @link /api/sessions
 */
export function useGetSessions<
	TData = GetSessions['response'],
	TQueryData = GetSessions['response'],
	TQueryKey extends QueryKey = GetSessionsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSessions['response'],
				GetSessions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSessions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSessions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getSessionsQueryKey();
	const query = useQuery({
		...(getSessionsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSessions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
