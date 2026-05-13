import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectReportPathParams,
	GetProjectReportQueryResponse,
} from '../../types/projectReports/GetProjectReport';

type GetProjectReportClient = typeof client<
	GetProjectReportQueryResponse,
	Error,
	never
>;
type GetProjectReport = {
	data: GetProjectReportQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectReportPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectReportQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectReportClient>[0]>;
		return: Awaited<ReturnType<GetProjectReportClient>>;
	};
};
export const getProjectReportQueryKey = (
	id: GetProjectReportPathParams['id'],
) => [{ url: '/api/project-reports/:id', params: { id: id } }] as const;
export type GetProjectReportQueryKey = ReturnType<
	typeof getProjectReportQueryKey
>;
export function getProjectReportQueryOptions(
	id: GetProjectReportPathParams['id'],
	options: GetProjectReport['client']['parameters'] = {},
) {
	const queryKey = getProjectReportQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectReport['data'],
				GetProjectReport['error']
			>({
				method: 'get',
				url: `/api/project-reports/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/project-reports/:id
 */
export function useGetProjectReport<
	TData = GetProjectReport['response'],
	TQueryData = GetProjectReport['response'],
	TQueryKey extends QueryKey = GetProjectReportQueryKey,
>(
	id: GetProjectReportPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectReport['response'],
				GetProjectReport['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectReport['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectReport['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectReportQueryKey(id);
	const query = useQuery({
		...(getProjectReportQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectReport['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
