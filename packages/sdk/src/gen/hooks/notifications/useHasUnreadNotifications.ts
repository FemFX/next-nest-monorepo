import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { HasUnreadNotificationsQueryResponse } from '../../types/notifications/HasUnreadNotifications';

type HasUnreadNotificationsClient = typeof client<
	HasUnreadNotificationsQueryResponse,
	Error,
	never
>;
type HasUnreadNotifications = {
	data: HasUnreadNotificationsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: HasUnreadNotificationsQueryResponse;
	client: {
		parameters: Partial<Parameters<HasUnreadNotificationsClient>[0]>;
		return: Awaited<ReturnType<HasUnreadNotificationsClient>>;
	};
};
export const hasUnreadNotificationsQueryKey = () =>
	[{ url: '/api/notifications/has-unread' }] as const;
export type HasUnreadNotificationsQueryKey = ReturnType<
	typeof hasUnreadNotificationsQueryKey
>;
export function hasUnreadNotificationsQueryOptions(
	options: HasUnreadNotifications['client']['parameters'] = {},
) {
	const queryKey = hasUnreadNotificationsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				HasUnreadNotifications['data'],
				HasUnreadNotifications['error']
			>({
				method: 'get',
				url: '/api/notifications/has-unread',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Есть непрочитанные?
 * @link /api/notifications/has-unread
 */
export function useHasUnreadNotifications<
	TData = HasUnreadNotifications['response'],
	TQueryData = HasUnreadNotifications['response'],
	TQueryKey extends QueryKey = HasUnreadNotificationsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				HasUnreadNotifications['response'],
				HasUnreadNotifications['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: HasUnreadNotifications['client']['parameters'];
	} = {},
): UseQueryResult<TData, HasUnreadNotifications['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? hasUnreadNotificationsQueryKey();
	const query = useQuery({
		...(hasUnreadNotificationsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, HasUnreadNotifications['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
