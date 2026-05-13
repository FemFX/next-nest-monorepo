import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectReportsQueryParams,
	GetProjectReportsQueryResponse,
} from '../../types/projectReports/GetProjectReports';

type GetProjectReportsClient = typeof client<
	GetProjectReportsQueryResponse,
	Error,
	never
>;
type GetProjectReports = {
	data: GetProjectReportsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetProjectReportsQueryParams;
	headerParams: never;
	response: GetProjectReportsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectReportsClient>[0]>;
		return: Awaited<ReturnType<GetProjectReportsClient>>;
	};
};
export const getProjectReportsQueryKey = (
	params?: GetProjectReports['queryParams'],
) => [{ url: '/api/project-reports' }, ...(params ? [params] : [])] as const;
export type GetProjectReportsQueryKey = ReturnType<
	typeof getProjectReportsQueryKey
>;
export function getProjectReportsQueryOptions(
	params?: GetProjectReports['queryParams'],
	options: GetProjectReports['client']['parameters'] = {},
) {
	const queryKey = getProjectReportsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectReports['data'],
				GetProjectReports['error']
			>({
				method: 'get',
				url: '/api/project-reports',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/project-reports
 */
export function useGetProjectReports<
	TData = GetProjectReports['response'],
	TQueryData = GetProjectReports['response'],
	TQueryKey extends QueryKey = GetProjectReportsQueryKey,
>(
	params?: GetProjectReports['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectReports['response'],
				GetProjectReports['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectReports['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectReports['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectReportsQueryKey(params);
	const query = useQuery({
		...(getProjectReportsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectReports['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
