import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetCashFlowPathParams,
	GetCashFlowQueryResponse,
} from '../../types/cashFlows/GetCashFlow';

type GetCashFlowClient = typeof client<GetCashFlowQueryResponse, Error, never>;
type GetCashFlow = {
	data: GetCashFlowQueryResponse;
	error: Error;
	request: never;
	pathParams: GetCashFlowPathParams;
	queryParams: never;
	headerParams: never;
	response: GetCashFlowQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCashFlowClient>[0]>;
		return: Awaited<ReturnType<GetCashFlowClient>>;
	};
};
export const getCashFlowQueryKey = (id: GetCashFlowPathParams['id']) =>
	[{ url: '/api/cash-flows/:id', params: { id: id } }] as const;
export type GetCashFlowQueryKey = ReturnType<typeof getCashFlowQueryKey>;
export function getCashFlowQueryOptions(
	id: GetCashFlowPathParams['id'],
	options: GetCashFlow['client']['parameters'] = {},
) {
	const queryKey = getCashFlowQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetCashFlow['data'], GetCashFlow['error']>({
				method: 'get',
				url: `/api/cash-flows/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Поиск конкретной записи о ДДС по идентификатору.
 * @summary Найти
 * @link /api/cash-flows/:id
 */
export function useGetCashFlow<
	TData = GetCashFlow['response'],
	TQueryData = GetCashFlow['response'],
	TQueryKey extends QueryKey = GetCashFlowQueryKey,
>(
	id: GetCashFlowPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCashFlow['response'],
				GetCashFlow['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCashFlow['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCashFlow['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getCashFlowQueryKey(id);
	const query = useQuery({
		...(getCashFlowQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCashFlow['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
