import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetFinancialArticlesQueryParams,
	GetFinancialArticlesQueryResponse,
} from '../../types/financialArticles/GetFinancialArticles';

type GetFinancialArticlesClient = typeof client<
	GetFinancialArticlesQueryResponse,
	Error,
	never
>;
type GetFinancialArticles = {
	data: GetFinancialArticlesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetFinancialArticlesQueryParams;
	headerParams: never;
	response: GetFinancialArticlesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetFinancialArticlesClient>[0]>;
		return: Awaited<ReturnType<GetFinancialArticlesClient>>;
	};
};
export const getFinancialArticlesQueryKey = (
	params?: GetFinancialArticles['queryParams'],
) => [{ url: '/api/financial-articles' }, ...(params ? [params] : [])] as const;
export type GetFinancialArticlesQueryKey = ReturnType<
	typeof getFinancialArticlesQueryKey
>;
export function getFinancialArticlesQueryOptions(
	params?: GetFinancialArticles['queryParams'],
	options: GetFinancialArticles['client']['parameters'] = {},
) {
	const queryKey = getFinancialArticlesQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetFinancialArticles['data'],
				GetFinancialArticles['error']
			>({
				method: 'get',
				url: '/api/financial-articles',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение финансовых статей.
 * @summary Список
 * @link /api/financial-articles
 */
export function useGetFinancialArticles<
	TData = GetFinancialArticles['response'],
	TQueryData = GetFinancialArticles['response'],
	TQueryKey extends QueryKey = GetFinancialArticlesQueryKey,
>(
	params?: GetFinancialArticles['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetFinancialArticles['response'],
				GetFinancialArticles['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetFinancialArticles['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetFinancialArticles['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getFinancialArticlesQueryKey(params);
	const query = useQuery({
		...(getFinancialArticlesQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetFinancialArticles['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
