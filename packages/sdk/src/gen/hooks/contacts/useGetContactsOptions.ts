import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetContactsOptionsQueryParams,
	GetContactsOptionsQueryResponse,
} from '../../types/contacts/GetContactsOptions';

type GetContactsOptionsClient = typeof client<
	GetContactsOptionsQueryResponse,
	Error,
	never
>;
type GetContactsOptions = {
	data: GetContactsOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetContactsOptionsQueryParams;
	headerParams: never;
	response: GetContactsOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetContactsOptionsClient>[0]>;
		return: Awaited<ReturnType<GetContactsOptionsClient>>;
	};
};
export const getContactsOptionsQueryKey = (
	params?: GetContactsOptions['queryParams'],
) => [{ url: '/api/contacts/options' }, ...(params ? [params] : [])] as const;
export type GetContactsOptionsQueryKey = ReturnType<
	typeof getContactsOptionsQueryKey
>;
export function getContactsOptionsQueryOptions(
	params?: GetContactsOptions['queryParams'],
	options: GetContactsOptions['client']['parameters'] = {},
) {
	const queryKey = getContactsOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetContactsOptions['data'],
				GetContactsOptions['error']
			>({
				method: 'get',
				url: '/api/contacts/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/contacts/options
 */
export function useGetContactsOptions<
	TData = GetContactsOptions['response'],
	TQueryData = GetContactsOptions['response'],
	TQueryKey extends QueryKey = GetContactsOptionsQueryKey,
>(
	params?: GetContactsOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetContactsOptions['response'],
				GetContactsOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetContactsOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetContactsOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getContactsOptionsQueryKey(params);
	const query = useQuery({
		...(getContactsOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetContactsOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
