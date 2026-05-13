import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetFinancialAccountsQueryParams,
	GetFinancialAccountsQueryResponse,
} from '../../types/financialAccounts/GetFinancialAccounts';

type GetFinancialAccountsClient = typeof client<
	GetFinancialAccountsQueryResponse,
	Error,
	never
>;
type GetFinancialAccounts = {
	data: GetFinancialAccountsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetFinancialAccountsQueryParams;
	headerParams: never;
	response: GetFinancialAccountsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetFinancialAccountsClient>[0]>;
		return: Awaited<ReturnType<GetFinancialAccountsClient>>;
	};
};
export const getFinancialAccountsQueryKey = (
	params?: GetFinancialAccounts['queryParams'],
) => [{ url: '/api/financial-accounts' }, ...(params ? [params] : [])] as const;
export type GetFinancialAccountsQueryKey = ReturnType<
	typeof getFinancialAccountsQueryKey
>;
export function getFinancialAccountsQueryOptions(
	params?: GetFinancialAccounts['queryParams'],
	options: GetFinancialAccounts['client']['parameters'] = {},
) {
	const queryKey = getFinancialAccountsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetFinancialAccounts['data'],
				GetFinancialAccounts['error']
			>({
				method: 'get',
				url: '/api/financial-accounts',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/financial-accounts
 */
export function useGetFinancialAccounts<
	TData = GetFinancialAccounts['response'],
	TQueryData = GetFinancialAccounts['response'],
	TQueryKey extends QueryKey = GetFinancialAccountsQueryKey,
>(
	params?: GetFinancialAccounts['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetFinancialAccounts['response'],
				GetFinancialAccounts['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetFinancialAccounts['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetFinancialAccounts['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getFinancialAccountsQueryKey(params);
	const query = useQuery({
		...(getFinancialAccountsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetFinancialAccounts['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
