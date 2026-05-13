import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetContactSocialNetworkPathParams,
	GetContactSocialNetworkQueryResponse,
} from '../../types/contactSocialNetworks/GetContactSocialNetwork';

type GetContactSocialNetworkClient = typeof client<
	GetContactSocialNetworkQueryResponse,
	Error,
	never
>;
type GetContactSocialNetwork = {
	data: GetContactSocialNetworkQueryResponse;
	error: Error;
	request: never;
	pathParams: GetContactSocialNetworkPathParams;
	queryParams: never;
	headerParams: never;
	response: GetContactSocialNetworkQueryResponse;
	client: {
		parameters: Partial<Parameters<GetContactSocialNetworkClient>[0]>;
		return: Awaited<ReturnType<GetContactSocialNetworkClient>>;
	};
};
export const getContactSocialNetworkQueryKey = (
	id: GetContactSocialNetworkPathParams['id'],
) => [{ url: '/api/contact-social-networks/:id', params: { id: id } }] as const;
export type GetContactSocialNetworkQueryKey = ReturnType<
	typeof getContactSocialNetworkQueryKey
>;
export function getContactSocialNetworkQueryOptions(
	id: GetContactSocialNetworkPathParams['id'],
	options: GetContactSocialNetwork['client']['parameters'] = {},
) {
	const queryKey = getContactSocialNetworkQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetContactSocialNetwork['data'],
				GetContactSocialNetwork['error']
			>({
				method: 'get',
				url: `/api/contact-social-networks/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/contact-social-networks/:id
 */
export function useGetContactSocialNetwork<
	TData = GetContactSocialNetwork['response'],
	TQueryData = GetContactSocialNetwork['response'],
	TQueryKey extends QueryKey = GetContactSocialNetworkQueryKey,
>(
	id: GetContactSocialNetworkPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetContactSocialNetwork['response'],
				GetContactSocialNetwork['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetContactSocialNetwork['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetContactSocialNetwork['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getContactSocialNetworkQueryKey(id);
	const query = useQuery({
		...(getContactSocialNetworkQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetContactSocialNetwork['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
