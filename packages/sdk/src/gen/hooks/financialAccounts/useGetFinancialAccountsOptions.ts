import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetFinancialAccountsOptionsQueryParams,
	GetFinancialAccountsOptionsQueryResponse,
} from '../../types/financialAccounts/GetFinancialAccountsOptions';

type GetFinancialAccountsOptionsClient = typeof client<
	GetFinancialAccountsOptionsQueryResponse,
	Error,
	never
>;
type GetFinancialAccountsOptions = {
	data: GetFinancialAccountsOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetFinancialAccountsOptionsQueryParams;
	headerParams: never;
	response: GetFinancialAccountsOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetFinancialAccountsOptionsClient>[0]>;
		return: Awaited<ReturnType<GetFinancialAccountsOptionsClient>>;
	};
};
export const getFinancialAccountsOptionsQueryKey = (
	params?: GetFinancialAccountsOptions['queryParams'],
) =>
	[
		{ url: '/api/financial-accounts/options' },
		...(params ? [params] : []),
	] as const;
export type GetFinancialAccountsOptionsQueryKey = ReturnType<
	typeof getFinancialAccountsOptionsQueryKey
>;
export function getFinancialAccountsOptionsQueryOptions(
	params?: GetFinancialAccountsOptions['queryParams'],
	options: GetFinancialAccountsOptions['client']['parameters'] = {},
) {
	const queryKey = getFinancialAccountsOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetFinancialAccountsOptions['data'],
				GetFinancialAccountsOptions['error']
			>({
				method: 'get',
				url: '/api/financial-accounts/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/financial-accounts/options
 */
export function useGetFinancialAccountsOptions<
	TData = GetFinancialAccountsOptions['response'],
	TQueryData = GetFinancialAccountsOptions['response'],
	TQueryKey extends QueryKey = GetFinancialAccountsOptionsQueryKey,
>(
	params?: GetFinancialAccountsOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetFinancialAccountsOptions['response'],
				GetFinancialAccountsOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetFinancialAccountsOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetFinancialAccountsOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getFinancialAccountsOptionsQueryKey(params);
	const query = useQuery({
		...(getFinancialAccountsOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetFinancialAccountsOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
