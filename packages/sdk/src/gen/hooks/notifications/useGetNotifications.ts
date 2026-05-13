import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetNotificationsQueryResponse } from '../../types/notifications/GetNotifications';

type GetNotificationsClient = typeof client<
	GetNotificationsQueryResponse,
	Error,
	never
>;
type GetNotifications = {
	data: GetNotificationsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetNotificationsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetNotificationsClient>[0]>;
		return: Awaited<ReturnType<GetNotificationsClient>>;
	};
};
export const getNotificationsQueryKey = () =>
	[{ url: '/api/notifications' }] as const;
export type GetNotificationsQueryKey = ReturnType<
	typeof getNotificationsQueryKey
>;
export function getNotificationsQueryOptions(
	options: GetNotifications['client']['parameters'] = {},
) {
	const queryKey = getNotificationsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetNotifications['data'],
				GetNotifications['error']
			>({
				method: 'get',
				url: '/api/notifications',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/notifications
 */
export function useGetNotifications<
	TData = GetNotifications['response'],
	TQueryData = GetNotifications['response'],
	TQueryKey extends QueryKey = GetNotificationsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetNotifications['response'],
				GetNotifications['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetNotifications['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetNotifications['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getNotificationsQueryKey();
	const query = useQuery({
		...(getNotificationsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetNotifications['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
