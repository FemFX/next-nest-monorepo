import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetFinancialArticlePathParams,
	GetFinancialArticleQueryResponse,
} from '../../types/financialArticles/GetFinancialArticle';

type GetFinancialArticleClient = typeof client<
	GetFinancialArticleQueryResponse,
	Error,
	never
>;
type GetFinancialArticle = {
	data: GetFinancialArticleQueryResponse;
	error: Error;
	request: never;
	pathParams: GetFinancialArticlePathParams;
	queryParams: never;
	headerParams: never;
	response: GetFinancialArticleQueryResponse;
	client: {
		parameters: Partial<Parameters<GetFinancialArticleClient>[0]>;
		return: Awaited<ReturnType<GetFinancialArticleClient>>;
	};
};
export const getFinancialArticleQueryKey = (
	id: GetFinancialArticlePathParams['id'],
) => [{ url: '/api/financial-articles/:id', params: { id: id } }] as const;
export type GetFinancialArticleQueryKey = ReturnType<
	typeof getFinancialArticleQueryKey
>;
export function getFinancialArticleQueryOptions(
	id: GetFinancialArticlePathParams['id'],
	options: GetFinancialArticle['client']['parameters'] = {},
) {
	const queryKey = getFinancialArticleQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetFinancialArticle['data'],
				GetFinancialArticle['error']
			>({
				method: 'get',
				url: `/api/financial-articles/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Поиск конкретной финансовой статьи по идентификатору.
 * @summary Найти
 * @link /api/financial-articles/:id
 */
export function useGetFinancialArticle<
	TData = GetFinancialArticle['response'],
	TQueryData = GetFinancialArticle['response'],
	TQueryKey extends QueryKey = GetFinancialArticleQueryKey,
>(
	id: GetFinancialArticlePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetFinancialArticle['response'],
				GetFinancialArticle['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetFinancialArticle['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetFinancialArticle['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getFinancialArticleQueryKey(id);
	const query = useQuery({
		...(getFinancialArticleQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetFinancialArticle['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
