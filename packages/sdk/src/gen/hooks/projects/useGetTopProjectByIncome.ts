import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type { GetTopProjectByIncomeQueryResponse } from '../../types/projects/GetTopProjectByIncome';

type GetTopProjectByIncomeClient = typeof client<
	GetTopProjectByIncomeQueryResponse,
	Error,
	never
>;
type GetTopProjectByIncome = {
	data: GetTopProjectByIncomeQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: GetTopProjectByIncomeQueryResponse;
	client: {
		parameters: Partial<Parameters<GetTopProjectByIncomeClient>[0]>;
		return: Awaited<ReturnType<GetTopProjectByIncomeClient>>;
	};
};
export const getTopProjectByIncomeQueryKey = () =>
	[{ url: '/api/projects/finances/top-by-income' }] as const;
export type GetTopProjectByIncomeQueryKey = ReturnType<
	typeof getTopProjectByIncomeQueryKey
>;
export function getTopProjectByIncomeQueryOptions(
	options: GetTopProjectByIncome['client']['parameters'] = {},
) {
	const queryKey = getTopProjectByIncomeQueryKey();
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetTopProjectByIncome['data'],
				GetTopProjectByIncome['error']
			>({
				method: 'get',
				url: '/api/projects/finances/top-by-income',
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Топ проектов по расходам
 * @link /api/projects/finances/top-by-income
 */
export function useGetTopProjectByIncome<
	TData = GetTopProjectByIncome['response'],
	TQueryData = GetTopProjectByIncome['response'],
	TQueryKey extends QueryKey = GetTopProjectByIncomeQueryKey,
>(
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetTopProjectByIncome['response'],
				GetTopProjectByIncome['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetTopProjectByIncome['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetTopProjectByIncome['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getTopProjectByIncomeQueryKey();
	const query = useQuery({
		...(getTopProjectByIncomeQueryOptions(
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetTopProjectByIncome['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
