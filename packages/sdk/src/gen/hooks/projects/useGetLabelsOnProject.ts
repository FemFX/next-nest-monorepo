import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetLabelsOnProjectPathParams,
	GetLabelsOnProjectQueryResponse,
} from '../../types/projects/GetLabelsOnProject';

type GetLabelsOnProjectClient = typeof client<
	GetLabelsOnProjectQueryResponse,
	Error,
	never
>;
type GetLabelsOnProject = {
	data: GetLabelsOnProjectQueryResponse;
	error: Error;
	request: never;
	pathParams: GetLabelsOnProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: GetLabelsOnProjectQueryResponse;
	client: {
		parameters: Partial<Parameters<GetLabelsOnProjectClient>[0]>;
		return: Awaited<ReturnType<GetLabelsOnProjectClient>>;
	};
};
export const getLabelsOnProjectQueryKey = (
	projectId: GetLabelsOnProjectPathParams['projectId'],
) =>
	[
		{
			url: '/api/projects/:projectId/labels',
			params: { projectId: projectId },
		},
	] as const;
export type GetLabelsOnProjectQueryKey = ReturnType<
	typeof getLabelsOnProjectQueryKey
>;
export function getLabelsOnProjectQueryOptions(
	projectId: GetLabelsOnProjectPathParams['projectId'],
	options: GetLabelsOnProject['client']['parameters'] = {},
) {
	const queryKey = getLabelsOnProjectQueryKey(projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetLabelsOnProject['data'],
				GetLabelsOnProject['error']
			>({
				method: 'get',
				url: `/api/projects/${projectId}/labels`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/projects/:projectId/labels
 */
export function useGetLabelsOnProject<
	TData = GetLabelsOnProject['response'],
	TQueryData = GetLabelsOnProject['response'],
	TQueryKey extends QueryKey = GetLabelsOnProjectQueryKey,
>(
	projectId: GetLabelsOnProjectPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetLabelsOnProject['response'],
				GetLabelsOnProject['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetLabelsOnProject['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetLabelsOnProject['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getLabelsOnProjectQueryKey(projectId);
	const query = useQuery({
		...(getLabelsOnProjectQueryOptions(
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetLabelsOnProject['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
