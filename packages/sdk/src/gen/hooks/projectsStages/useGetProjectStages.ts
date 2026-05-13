import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectStagesPathParams,
	GetProjectStagesQueryResponse,
} from '../../types/projectsStages/GetProjectStages';

type GetProjectStagesClient = typeof client<
	GetProjectStagesQueryResponse,
	Error,
	never
>;
type GetProjectStages = {
	data: GetProjectStagesQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectStagesPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectStagesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectStagesClient>[0]>;
		return: Awaited<ReturnType<GetProjectStagesClient>>;
	};
};
export const getProjectStagesQueryKey = (
	projectId: GetProjectStagesPathParams['projectId'],
) =>
	[
		{
			url: '/api/projects/:projectId/stages',
			params: { projectId: projectId },
		},
	] as const;
export type GetProjectStagesQueryKey = ReturnType<
	typeof getProjectStagesQueryKey
>;
export function getProjectStagesQueryOptions(
	projectId: GetProjectStagesPathParams['projectId'],
	options: GetProjectStages['client']['parameters'] = {},
) {
	const queryKey = getProjectStagesQueryKey(projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectStages['data'],
				GetProjectStages['error']
			>({
				method: 'get',
				url: `/api/projects/${projectId}/stages`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/projects/:projectId/stages
 */
export function useGetProjectStages<
	TData = GetProjectStages['response'],
	TQueryData = GetProjectStages['response'],
	TQueryKey extends QueryKey = GetProjectStagesQueryKey,
>(
	projectId: GetProjectStagesPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectStages['response'],
				GetProjectStages['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectStages['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectStages['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectStagesQueryKey(projectId);
	const query = useQuery({
		...(getProjectStagesQueryOptions(
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectStages['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
