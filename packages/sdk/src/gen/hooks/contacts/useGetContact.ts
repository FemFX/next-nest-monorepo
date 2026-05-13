import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetContactPathParams,
	GetContactQueryResponse,
} from '../../types/contacts/GetContact';

type GetContactClient = typeof client<GetContactQueryResponse, Error, never>;
type GetContact = {
	data: GetContactQueryResponse;
	error: Error;
	request: never;
	pathParams: GetContactPathParams;
	queryParams: never;
	headerParams: never;
	response: GetContactQueryResponse;
	client: {
		parameters: Partial<Parameters<GetContactClient>[0]>;
		return: Awaited<ReturnType<GetContactClient>>;
	};
};
export const getContactQueryKey = (id: GetContactPathParams['id']) =>
	[{ url: '/api/contacts/:id', params: { id: id } }] as const;
export type GetContactQueryKey = ReturnType<typeof getContactQueryKey>;
export function getContactQueryOptions(
	id: GetContactPathParams['id'],
	options: GetContact['client']['parameters'] = {},
) {
	const queryKey = getContactQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetContact['data'], GetContact['error']>({
				method: 'get',
				url: `/api/contacts/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/contacts/:id
 */
export function useGetContact<
	TData = GetContact['response'],
	TQueryData = GetContact['response'],
	TQueryKey extends QueryKey = GetContactQueryKey,
>(
	id: GetContactPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetContact['response'],
				GetContact['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetContact['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetContact['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getContactQueryKey(id);
	const query = useQuery({
		...(getContactQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetContact['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
