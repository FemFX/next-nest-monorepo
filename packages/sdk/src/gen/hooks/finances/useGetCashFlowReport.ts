import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetCashFlowReportQueryParams,
	GetCashFlowReportQueryResponse,
} from '../../types/finances/GetCashFlowReport';

type GetCashFlowReportClient = typeof client<
	GetCashFlowReportQueryResponse,
	Error,
	never
>;
type GetCashFlowReport = {
	data: GetCashFlowReportQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetCashFlowReportQueryParams;
	headerParams: never;
	response: GetCashFlowReportQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCashFlowReportClient>[0]>;
		return: Awaited<ReturnType<GetCashFlowReportClient>>;
	};
};
export const getCashFlowReportQueryKey = (
	params?: GetCashFlowReport['queryParams'],
) =>
	[{ url: '/api/finances/cash-flows' }, ...(params ? [params] : [])] as const;
export type GetCashFlowReportQueryKey = ReturnType<
	typeof getCashFlowReportQueryKey
>;
export function getCashFlowReportQueryOptions(
	params?: GetCashFlowReport['queryParams'],
	options: GetCashFlowReport['client']['parameters'] = {},
) {
	const queryKey = getCashFlowReportQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetCashFlowReport['data'],
				GetCashFlowReport['error']
			>({
				method: 'get',
				url: '/api/finances/cash-flows',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Отчет о ДДС
 * @link /api/finances/cash-flows
 */
export function useGetCashFlowReport<
	TData = GetCashFlowReport['response'],
	TQueryData = GetCashFlowReport['response'],
	TQueryKey extends QueryKey = GetCashFlowReportQueryKey,
>(
	params?: GetCashFlowReport['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCashFlowReport['response'],
				GetCashFlowReport['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCashFlowReport['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCashFlowReport['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getCashFlowReportQueryKey(params);
	const query = useQuery({
		...(getCashFlowReportQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCashFlowReport['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
