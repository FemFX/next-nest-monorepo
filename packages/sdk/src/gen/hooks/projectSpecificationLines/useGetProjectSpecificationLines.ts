import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectSpecificationLinesPathParams,
	GetProjectSpecificationLinesQueryResponse,
} from '../../types/projectSpecificationLines/GetProjectSpecificationLines';

type GetProjectSpecificationLinesClient = typeof client<
	GetProjectSpecificationLinesQueryResponse,
	Error,
	never
>;
type GetProjectSpecificationLines = {
	data: GetProjectSpecificationLinesQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectSpecificationLinesPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectSpecificationLinesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectSpecificationLinesClient>[0]>;
		return: Awaited<ReturnType<GetProjectSpecificationLinesClient>>;
	};
};
export const getProjectSpecificationLinesQueryKey = (
	projectId: GetProjectSpecificationLinesPathParams['projectId'],
) =>
	[
		{
			url: '/api/projects/:projectId/specification-lines',
			params: { projectId: projectId },
		},
	] as const;
export type GetProjectSpecificationLinesQueryKey = ReturnType<
	typeof getProjectSpecificationLinesQueryKey
>;
export function getProjectSpecificationLinesQueryOptions(
	projectId: GetProjectSpecificationLinesPathParams['projectId'],
	options: GetProjectSpecificationLines['client']['parameters'] = {},
) {
	const queryKey = getProjectSpecificationLinesQueryKey(projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectSpecificationLines['data'],
				GetProjectSpecificationLines['error']
			>({
				method: 'get',
				url: `/api/projects/${projectId}/specification-lines`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/projects/:projectId/specification-lines
 */
export function useGetProjectSpecificationLines<
	TData = GetProjectSpecificationLines['response'],
	TQueryData = GetProjectSpecificationLines['response'],
	TQueryKey extends QueryKey = GetProjectSpecificationLinesQueryKey,
>(
	projectId: GetProjectSpecificationLinesPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectSpecificationLines['response'],
				GetProjectSpecificationLines['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectSpecificationLines['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectSpecificationLines['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectSpecificationLinesQueryKey(projectId);
	const query = useQuery({
		...(getProjectSpecificationLinesQueryOptions(
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectSpecificationLines['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
