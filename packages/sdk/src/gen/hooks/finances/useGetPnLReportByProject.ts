import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetPnLReportByProjectPathParams,
	GetPnLReportByProjectQueryResponse,
} from '../../types/finances/GetPnLReportByProject';

type GetPnLReportByProjectClient = typeof client<
	GetPnLReportByProjectQueryResponse,
	Error,
	never
>;
type GetPnLReportByProject = {
	data: GetPnLReportByProjectQueryResponse;
	error: Error;
	request: never;
	pathParams: GetPnLReportByProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: GetPnLReportByProjectQueryResponse;
	client: {
		parameters: Partial<Parameters<GetPnLReportByProjectClient>[0]>;
		return: Awaited<ReturnType<GetPnLReportByProjectClient>>;
	};
};
export const getPnLReportByProjectQueryKey = (
	projectId: GetPnLReportByProjectPathParams['projectId'],
) =>
	[
		{
			url: '/api/finances/pnl-report/:projectId',
			params: { projectId: projectId },
		},
	] as const;
export type GetPnLReportByProjectQueryKey = ReturnType<
	typeof getPnLReportByProjectQueryKey
>;
export function getPnLReportByProjectQueryOptions(
	projectId: GetPnLReportByProjectPathParams['projectId'],
	options: GetPnLReportByProject['client']['parameters'] = {},
) {
	const queryKey = getPnLReportByProjectQueryKey(projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetPnLReportByProject['data'],
				GetPnLReportByProject['error']
			>({
				method: 'get',
				url: `/api/finances/pnl-report/${projectId}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Отчет о Прибылях и Убытках
 * @link /api/finances/pnl-report/:projectId
 */
export function useGetPnLReportByProject<
	TData = GetPnLReportByProject['response'],
	TQueryData = GetPnLReportByProject['response'],
	TQueryKey extends QueryKey = GetPnLReportByProjectQueryKey,
>(
	projectId: GetPnLReportByProjectPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetPnLReportByProject['response'],
				GetPnLReportByProject['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetPnLReportByProject['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetPnLReportByProject['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getPnLReportByProjectQueryKey(projectId);
	const query = useQuery({
		...(getPnLReportByProjectQueryOptions(
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetPnLReportByProject['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
