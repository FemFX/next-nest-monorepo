import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectReportOptionsQueryParams,
	GetProjectReportOptionsQueryResponse,
} from '../../types/projectReports/GetProjectReportOptions';

type GetProjectReportOptionsClient = typeof client<
	GetProjectReportOptionsQueryResponse,
	Error,
	never
>;
type GetProjectReportOptions = {
	data: GetProjectReportOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetProjectReportOptionsQueryParams;
	headerParams: never;
	response: GetProjectReportOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectReportOptionsClient>[0]>;
		return: Awaited<ReturnType<GetProjectReportOptionsClient>>;
	};
};
export const getProjectReportOptionsQueryKey = (
	params?: GetProjectReportOptions['queryParams'],
) =>
	[
		{ url: '/api/project-reports/options' },
		...(params ? [params] : []),
	] as const;
export type GetProjectReportOptionsQueryKey = ReturnType<
	typeof getProjectReportOptionsQueryKey
>;
export function getProjectReportOptionsQueryOptions(
	params?: GetProjectReportOptions['queryParams'],
	options: GetProjectReportOptions['client']['parameters'] = {},
) {
	const queryKey = getProjectReportOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectReportOptions['data'],
				GetProjectReportOptions['error']
			>({
				method: 'get',
				url: '/api/project-reports/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/project-reports/options
 */
export function useGetProjectReportOptions<
	TData = GetProjectReportOptions['response'],
	TQueryData = GetProjectReportOptions['response'],
	TQueryKey extends QueryKey = GetProjectReportOptionsQueryKey,
>(
	params?: GetProjectReportOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectReportOptions['response'],
				GetProjectReportOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectReportOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectReportOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectReportOptionsQueryKey(params);
	const query = useQuery({
		...(getProjectReportOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectReportOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
