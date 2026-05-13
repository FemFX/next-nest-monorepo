import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetPnLReportQueryParams,
	GetPnLReportQueryResponse,
} from '../../types/finances/GetPnLReport';

type GetPnLReportClient = typeof client<
	GetPnLReportQueryResponse,
	Error,
	never
>;
type GetPnLReport = {
	data: GetPnLReportQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetPnLReportQueryParams;
	headerParams: never;
	response: GetPnLReportQueryResponse;
	client: {
		parameters: Partial<Parameters<GetPnLReportClient>[0]>;
		return: Awaited<ReturnType<GetPnLReportClient>>;
	};
};
export const getPnLReportQueryKey = (params?: GetPnLReport['queryParams']) =>
	[{ url: '/api/finances/pnl-report' }, ...(params ? [params] : [])] as const;
export type GetPnLReportQueryKey = ReturnType<typeof getPnLReportQueryKey>;
export function getPnLReportQueryOptions(
	params?: GetPnLReport['queryParams'],
	options: GetPnLReport['client']['parameters'] = {},
) {
	const queryKey = getPnLReportQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetPnLReport['data'], GetPnLReport['error']>({
				method: 'get',
				url: '/api/finances/pnl-report',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Отчет о Прибылях и Убытках
 * @link /api/finances/pnl-report
 */
export function useGetPnLReport<
	TData = GetPnLReport['response'],
	TQueryData = GetPnLReport['response'],
	TQueryKey extends QueryKey = GetPnLReportQueryKey,
>(
	params?: GetPnLReport['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetPnLReport['response'],
				GetPnLReport['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetPnLReport['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetPnLReport['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getPnLReportQueryKey(params);
	const query = useQuery({
		...(getPnLReportQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetPnLReport['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
