import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetFinancialArticlesOptionsQueryParams,
	GetFinancialArticlesOptionsQueryResponse,
} from '../../types/financialArticles/GetFinancialArticlesOptions';

type GetFinancialArticlesOptionsClient = typeof client<
	GetFinancialArticlesOptionsQueryResponse,
	Error,
	never
>;
type GetFinancialArticlesOptions = {
	data: GetFinancialArticlesOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetFinancialArticlesOptionsQueryParams;
	headerParams: never;
	response: GetFinancialArticlesOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetFinancialArticlesOptionsClient>[0]>;
		return: Awaited<ReturnType<GetFinancialArticlesOptionsClient>>;
	};
};
export const getFinancialArticlesOptionsQueryKey = (
	params?: GetFinancialArticlesOptions['queryParams'],
) =>
	[
		{ url: '/api/financial-articles/options' },
		...(params ? [params] : []),
	] as const;
export type GetFinancialArticlesOptionsQueryKey = ReturnType<
	typeof getFinancialArticlesOptionsQueryKey
>;
export function getFinancialArticlesOptionsQueryOptions(
	params?: GetFinancialArticlesOptions['queryParams'],
	options: GetFinancialArticlesOptions['client']['parameters'] = {},
) {
	const queryKey = getFinancialArticlesOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetFinancialArticlesOptions['data'],
				GetFinancialArticlesOptions['error']
			>({
				method: 'get',
				url: '/api/financial-articles/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение финансовых статей в формате ключ-значение (value-content).
 * @summary Список опции
 * @link /api/financial-articles/options
 */
export function useGetFinancialArticlesOptions<
	TData = GetFinancialArticlesOptions['response'],
	TQueryData = GetFinancialArticlesOptions['response'],
	TQueryKey extends QueryKey = GetFinancialArticlesOptionsQueryKey,
>(
	params?: GetFinancialArticlesOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetFinancialArticlesOptions['response'],
				GetFinancialArticlesOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetFinancialArticlesOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetFinancialArticlesOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getFinancialArticlesOptionsQueryKey(params);
	const query = useQuery({
		...(getFinancialArticlesOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetFinancialArticlesOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
