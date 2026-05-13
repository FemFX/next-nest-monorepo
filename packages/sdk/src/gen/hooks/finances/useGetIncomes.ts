import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetIncomesQueryParams,
	GetIncomesQueryResponse,
} from '../../types/finances/GetIncomes';

type GetIncomesClient = typeof client<GetIncomesQueryResponse, Error, never>;
type GetIncomes = {
	data: GetIncomesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetIncomesQueryParams;
	headerParams: never;
	response: GetIncomesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetIncomesClient>[0]>;
		return: Awaited<ReturnType<GetIncomesClient>>;
	};
};
export const getIncomesQueryKey = (params?: GetIncomes['queryParams']) =>
	[{ url: '/api/finances/incomes' }, ...(params ? [params] : [])] as const;
export type GetIncomesQueryKey = ReturnType<typeof getIncomesQueryKey>;
export function getIncomesQueryOptions(
	params?: GetIncomes['queryParams'],
	options: GetIncomes['client']['parameters'] = {},
) {
	const queryKey = getIncomesQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetIncomes['data'], GetIncomes['error']>({
				method: 'get',
				url: '/api/finances/incomes',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Доходы
 * @link /api/finances/incomes
 */
export function useGetIncomes<
	TData = GetIncomes['response'],
	TQueryData = GetIncomes['response'],
	TQueryKey extends QueryKey = GetIncomesQueryKey,
>(
	params?: GetIncomes['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetIncomes['response'],
				GetIncomes['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetIncomes['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetIncomes['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getIncomesQueryKey(params);
	const query = useQuery({
		...(getIncomesQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetIncomes['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
