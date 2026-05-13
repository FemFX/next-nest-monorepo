import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetLabelsOnArchitecturalProjectPathParams,
	GetLabelsOnArchitecturalProjectQueryResponse,
} from '../../types/architecturalProjects/GetLabelsOnArchitecturalProject';

type GetLabelsOnArchitecturalProjectClient = typeof client<
	GetLabelsOnArchitecturalProjectQueryResponse,
	Error,
	never
>;
type GetLabelsOnArchitecturalProject = {
	data: GetLabelsOnArchitecturalProjectQueryResponse;
	error: Error;
	request: never;
	pathParams: GetLabelsOnArchitecturalProjectPathParams;
	queryParams: never;
	headerParams: never;
	response: GetLabelsOnArchitecturalProjectQueryResponse;
	client: {
		parameters: Partial<Parameters<GetLabelsOnArchitecturalProjectClient>[0]>;
		return: Awaited<ReturnType<GetLabelsOnArchitecturalProjectClient>>;
	};
};
export const getLabelsOnArchitecturalProjectQueryKey = (
	projectId: GetLabelsOnArchitecturalProjectPathParams['projectId'],
) =>
	[
		{
			url: '/api/architectural-projects/:projectId/labels',
			params: { projectId: projectId },
		},
	] as const;
export type GetLabelsOnArchitecturalProjectQueryKey = ReturnType<
	typeof getLabelsOnArchitecturalProjectQueryKey
>;
export function getLabelsOnArchitecturalProjectQueryOptions(
	projectId: GetLabelsOnArchitecturalProjectPathParams['projectId'],
	options: GetLabelsOnArchitecturalProject['client']['parameters'] = {},
) {
	const queryKey = getLabelsOnArchitecturalProjectQueryKey(projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetLabelsOnArchitecturalProject['data'],
				GetLabelsOnArchitecturalProject['error']
			>({
				method: 'get',
				url: `/api/architectural-projects/${projectId}/labels`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/architectural-projects/:projectId/labels
 */
export function useGetLabelsOnArchitecturalProject<
	TData = GetLabelsOnArchitecturalProject['response'],
	TQueryData = GetLabelsOnArchitecturalProject['response'],
	TQueryKey extends QueryKey = GetLabelsOnArchitecturalProjectQueryKey,
>(
	projectId: GetLabelsOnArchitecturalProjectPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetLabelsOnArchitecturalProject['response'],
				GetLabelsOnArchitecturalProject['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetLabelsOnArchitecturalProject['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetLabelsOnArchitecturalProject['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		getLabelsOnArchitecturalProjectQueryKey(projectId);
	const query = useQuery({
		...(getLabelsOnArchitecturalProjectQueryOptions(
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetLabelsOnArchitecturalProject['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
