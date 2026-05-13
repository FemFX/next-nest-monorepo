import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetCurrentSessionQueryResponse } from '../../types/sessions/GetCurrentSession';

type GetCurrentSessionClient = typeof client<
	GetCurrentSessionQueryResponse,
	Error,
	never
>;
type GetCurrentSession = {
	data: GetCurrentSessionQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetCurrentSessionQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCurrentSessionClient>[0]>;
		return: Awaited<ReturnType<GetCurrentSessionClient>>;
	};
};
export const getCurrentSessionQueryKey = () =>
	[{ url: '/api/sessions/current' }] as const;
export type GetCurrentSessionQueryKey = ReturnType<
	typeof getCurrentSessionQueryKey
>;
export function getCurrentSessionQueryOptions(
	options: GetCurrentSession['client']['parameters'] = {},
) {
	const queryKey = getCurrentSessionQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetCurrentSession['data'],
				GetCurrentSession['error']
			>({
				method: 'get',
				url: '/api/sessions/current',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Текущая сессия
 * @link /api/sessions/current
 */
export function useGetCurrentSession<
	TData = GetCurrentSession['response'],
	TQueryData = GetCurrentSession['response'],
	TQueryKey extends QueryKey = GetCurrentSessionQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCurrentSession['response'],
				GetCurrentSession['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCurrentSession['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCurrentSession['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getCurrentSessionQueryKey();
	const query = useQuery({
		...(getCurrentSessionQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCurrentSession['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
