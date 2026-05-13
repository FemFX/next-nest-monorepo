import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetOAuthAccountsQueryResponse } from '../../types/oauthAccounts/GetOAuthAccounts';

type GetOAuthAccountsClient = typeof client<
	GetOAuthAccountsQueryResponse,
	Error,
	never
>;
type GetOAuthAccounts = {
	data: GetOAuthAccountsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetOAuthAccountsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetOAuthAccountsClient>[0]>;
		return: Awaited<ReturnType<GetOAuthAccountsClient>>;
	};
};
export const getOAuthAccountsQueryKey = () =>
	[{ url: '/api/oauth/accounts' }] as const;
export type GetOAuthAccountsQueryKey = ReturnType<
	typeof getOAuthAccountsQueryKey
>;
export function getOAuthAccountsQueryOptions(
	options: GetOAuthAccounts['client']['parameters'] = {},
) {
	const queryKey = getOAuthAccountsQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetOAuthAccounts['data'],
				GetOAuthAccounts['error']
			>({
				method: 'get',
				url: '/api/oauth/accounts',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/oauth/accounts
 */
export function useGetOAuthAccounts<
	TData = GetOAuthAccounts['response'],
	TQueryData = GetOAuthAccounts['response'],
	TQueryKey extends QueryKey = GetOAuthAccountsQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetOAuthAccounts['response'],
				GetOAuthAccounts['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetOAuthAccounts['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetOAuthAccounts['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getOAuthAccountsQueryKey();
	const query = useQuery({
		...(getOAuthAccountsQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetOAuthAccounts['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
