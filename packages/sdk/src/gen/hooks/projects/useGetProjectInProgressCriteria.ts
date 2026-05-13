import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectInProgressCriteriaPathParams,
	GetProjectInProgressCriteriaQueryResponse,
} from '../../types/projects/GetProjectInProgressCriteria';

type GetProjectInProgressCriteriaClient = typeof client<
	GetProjectInProgressCriteriaQueryResponse,
	Error,
	never
>;
type GetProjectInProgressCriteria = {
	data: GetProjectInProgressCriteriaQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectInProgressCriteriaPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectInProgressCriteriaQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectInProgressCriteriaClient>[0]>;
		return: Awaited<ReturnType<GetProjectInProgressCriteriaClient>>;
	};
};
export const getProjectInProgressCriteriaQueryKey = (
	id: GetProjectInProgressCriteriaPathParams['id'],
) =>
	[
		{ url: '/api/projects/:id/in-progress-criteria', params: { id: id } },
	] as const;
export type GetProjectInProgressCriteriaQueryKey = ReturnType<
	typeof getProjectInProgressCriteriaQueryKey
>;
export function getProjectInProgressCriteriaQueryOptions(
	id: GetProjectInProgressCriteriaPathParams['id'],
	options: GetProjectInProgressCriteria['client']['parameters'] = {},
) {
	const queryKey = getProjectInProgressCriteriaQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectInProgressCriteria['data'],
				GetProjectInProgressCriteria['error']
			>({
				method: 'get',
				url: `/api/projects/${id}/in-progress-criteria`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Может быть начат?
 * @link /api/projects/:id/in-progress-criteria
 */
export function useGetProjectInProgressCriteria<
	TData = GetProjectInProgressCriteria['response'],
	TQueryData = GetProjectInProgressCriteria['response'],
	TQueryKey extends QueryKey = GetProjectInProgressCriteriaQueryKey,
>(
	id: GetProjectInProgressCriteriaPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectInProgressCriteria['response'],
				GetProjectInProgressCriteria['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectInProgressCriteria['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectInProgressCriteria['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectInProgressCriteriaQueryKey(id);
	const query = useQuery({
		...(getProjectInProgressCriteriaQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectInProgressCriteria['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
