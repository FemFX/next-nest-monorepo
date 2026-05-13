import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetFinancialAccountPathParams,
	GetFinancialAccountQueryResponse,
} from '../../types/financialAccounts/GetFinancialAccount';

type GetFinancialAccountClient = typeof client<
	GetFinancialAccountQueryResponse,
	Error,
	never
>;
type GetFinancialAccount = {
	data: GetFinancialAccountQueryResponse;
	error: Error;
	request: never;
	pathParams: GetFinancialAccountPathParams;
	queryParams: never;
	headerParams: never;
	response: GetFinancialAccountQueryResponse;
	client: {
		parameters: Partial<Parameters<GetFinancialAccountClient>[0]>;
		return: Awaited<ReturnType<GetFinancialAccountClient>>;
	};
};
export const getFinancialAccountQueryKey = (
	id: GetFinancialAccountPathParams['id'],
) => [{ url: '/api/financial-accounts/:id', params: { id: id } }] as const;
export type GetFinancialAccountQueryKey = ReturnType<
	typeof getFinancialAccountQueryKey
>;
export function getFinancialAccountQueryOptions(
	id: GetFinancialAccountPathParams['id'],
	options: GetFinancialAccount['client']['parameters'] = {},
) {
	const queryKey = getFinancialAccountQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetFinancialAccount['data'],
				GetFinancialAccount['error']
			>({
				method: 'get',
				url: `/api/financial-accounts/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/financial-accounts/:id
 */
export function useGetFinancialAccount<
	TData = GetFinancialAccount['response'],
	TQueryData = GetFinancialAccount['response'],
	TQueryKey extends QueryKey = GetFinancialAccountQueryKey,
>(
	id: GetFinancialAccountPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetFinancialAccount['response'],
				GetFinancialAccount['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetFinancialAccount['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetFinancialAccount['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getFinancialAccountQueryKey(id);
	const query = useQuery({
		...(getFinancialAccountQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetFinancialAccount['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
