import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetNotificationPathParams,
	GetNotificationQueryResponse,
} from '../../types/notifications/GetNotification';

type GetNotificationClient = typeof client<
	GetNotificationQueryResponse,
	Error,
	never
>;
type GetNotification = {
	data: GetNotificationQueryResponse;
	error: Error;
	request: never;
	pathParams: GetNotificationPathParams;
	queryParams: never;
	headerParams: never;
	response: GetNotificationQueryResponse;
	client: {
		parameters: Partial<Parameters<GetNotificationClient>[0]>;
		return: Awaited<ReturnType<GetNotificationClient>>;
	};
};
export const getNotificationQueryKey = (id: GetNotificationPathParams['id']) =>
	[{ url: '/api/notifications/:id', params: { id: id } }] as const;
export type GetNotificationQueryKey = ReturnType<
	typeof getNotificationQueryKey
>;
export function getNotificationQueryOptions(
	id: GetNotificationPathParams['id'],
	options: GetNotification['client']['parameters'] = {},
) {
	const queryKey = getNotificationQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetNotification['data'],
				GetNotification['error']
			>({
				method: 'get',
				url: `/api/notifications/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/notifications/:id
 */
export function useGetNotification<
	TData = GetNotification['response'],
	TQueryData = GetNotification['response'],
	TQueryKey extends QueryKey = GetNotificationQueryKey,
>(
	id: GetNotificationPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetNotification['response'],
				GetNotification['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetNotification['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetNotification['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getNotificationQueryKey(id);
	const query = useQuery({
		...(getNotificationQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetNotification['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
