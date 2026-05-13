import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetContactSocialNetworksPathParams,
	GetContactSocialNetworksQueryResponse,
} from '../../types/contactSocialNetworks/GetContactSocialNetworks';

type GetContactSocialNetworksClient = typeof client<
	GetContactSocialNetworksQueryResponse,
	Error,
	never
>;
type GetContactSocialNetworks = {
	data: GetContactSocialNetworksQueryResponse;
	error: Error;
	request: never;
	pathParams: GetContactSocialNetworksPathParams;
	queryParams: never;
	headerParams: never;
	response: GetContactSocialNetworksQueryResponse;
	client: {
		parameters: Partial<Parameters<GetContactSocialNetworksClient>[0]>;
		return: Awaited<ReturnType<GetContactSocialNetworksClient>>;
	};
};
export const getContactSocialNetworksQueryKey = (
	id: GetContactSocialNetworksPathParams['id'],
) =>
	[{ url: '/api/contacts/:id/social-networks', params: { id: id } }] as const;
export type GetContactSocialNetworksQueryKey = ReturnType<
	typeof getContactSocialNetworksQueryKey
>;
export function getContactSocialNetworksQueryOptions(
	id: GetContactSocialNetworksPathParams['id'],
	options: GetContactSocialNetworks['client']['parameters'] = {},
) {
	const queryKey = getContactSocialNetworksQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetContactSocialNetworks['data'],
				GetContactSocialNetworks['error']
			>({
				method: 'get',
				url: `/api/contacts/${id}/social-networks`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/contacts/:id/social-networks
 */
export function useGetContactSocialNetworks<
	TData = GetContactSocialNetworks['response'],
	TQueryData = GetContactSocialNetworks['response'],
	TQueryKey extends QueryKey = GetContactSocialNetworksQueryKey,
>(
	id: GetContactSocialNetworksPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetContactSocialNetworks['response'],
				GetContactSocialNetworks['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetContactSocialNetworks['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetContactSocialNetworks['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getContactSocialNetworksQueryKey(id);
	const query = useQuery({
		...(getContactSocialNetworksQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetContactSocialNetworks['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
