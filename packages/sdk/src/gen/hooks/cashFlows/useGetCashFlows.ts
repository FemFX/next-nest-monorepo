import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetCashFlowsQueryParams,
	GetCashFlowsQueryResponse,
} from '../../types/cashFlows/GetCashFlows';

type GetCashFlowsClient = typeof client<
	GetCashFlowsQueryResponse,
	Error,
	never
>;
type GetCashFlows = {
	data: GetCashFlowsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetCashFlowsQueryParams;
	headerParams: never;
	response: GetCashFlowsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCashFlowsClient>[0]>;
		return: Awaited<ReturnType<GetCashFlowsClient>>;
	};
};
export const getCashFlowsQueryKey = (params?: GetCashFlows['queryParams']) =>
	[{ url: '/api/cash-flows' }, ...(params ? [params] : [])] as const;
export type GetCashFlowsQueryKey = ReturnType<typeof getCashFlowsQueryKey>;
export function getCashFlowsQueryOptions(
	params?: GetCashFlows['queryParams'],
	options: GetCashFlows['client']['parameters'] = {},
) {
	const queryKey = getCashFlowsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetCashFlows['data'], GetCashFlows['error']>({
				method: 'get',
				url: '/api/cash-flows',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение списка записей о ДДС.
 * @summary Список
 * @link /api/cash-flows
 */
export function useGetCashFlows<
	TData = GetCashFlows['response'],
	TQueryData = GetCashFlows['response'],
	TQueryKey extends QueryKey = GetCashFlowsQueryKey,
>(
	params?: GetCashFlows['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCashFlows['response'],
				GetCashFlows['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCashFlows['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCashFlows['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getCashFlowsQueryKey(params);
	const query = useQuery({
		...(getCashFlowsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCashFlows['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
