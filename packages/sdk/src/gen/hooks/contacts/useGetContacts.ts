import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetContactsQueryResponse } from '../../types/contacts/GetContacts';

type GetContactsClient = typeof client<GetContactsQueryResponse, Error, never>;
type GetContacts = {
	data: GetContactsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetContactsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetContactsClient>[0]>;
		return: Awaited<ReturnType<GetContactsClient>>;
	};
};
export const getContactsQueryKey = () => [{ url: '/api/contacts' }] as const;
export type GetContactsQueryKey = ReturnType<typeof getContactsQueryKey>;
export function getContactsQueryOptions(
	options: GetContacts['client']['parameters'] = {},
) {
	const queryKey = getContactsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetContacts['data'], GetContacts['error']>({
				method: 'get',
				url: '/api/contacts',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/contacts
 */
export function useGetContacts<
	TData = GetContacts['response'],
	TQueryData = GetContacts['response'],
	TQueryKey extends QueryKey = GetContactsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetContacts['response'],
				GetContacts['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetContacts['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetContacts['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getContactsQueryKey();
	const query = useQuery({
		...(getContactsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetContacts['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
