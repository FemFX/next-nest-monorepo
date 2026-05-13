import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectStageChecklistItemsPathParams,
	GetProjectStageChecklistItemsQueryResponse,
} from '../../types/projectStageChecklistItems/GetProjectStageChecklistItems';

type GetProjectStageChecklistItemsClient = typeof client<
	GetProjectStageChecklistItemsQueryResponse,
	Error,
	never
>;
type GetProjectStageChecklistItems = {
	data: GetProjectStageChecklistItemsQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectStageChecklistItemsPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectStageChecklistItemsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectStageChecklistItemsClient>[0]>;
		return: Awaited<ReturnType<GetProjectStageChecklistItemsClient>>;
	};
};
export const getProjectStageChecklistItemsQueryKey = (
	stageId: GetProjectStageChecklistItemsPathParams['stageId'],
) =>
	[
		{
			url: '/api/project-stages/:stageId/checklist-items',
			params: { stageId: stageId },
		},
	] as const;
export type GetProjectStageChecklistItemsQueryKey = ReturnType<
	typeof getProjectStageChecklistItemsQueryKey
>;
export function getProjectStageChecklistItemsQueryOptions(
	stageId: GetProjectStageChecklistItemsPathParams['stageId'],
	options: GetProjectStageChecklistItems['client']['parameters'] = {},
) {
	const queryKey = getProjectStageChecklistItemsQueryKey(stageId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectStageChecklistItems['data'],
				GetProjectStageChecklistItems['error']
			>({
				method: 'get',
				url: `/api/project-stages/${stageId}/checklist-items`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/project-stages/:stageId/checklist-items
 */
export function useGetProjectStageChecklistItems<
	TData = GetProjectStageChecklistItems['response'],
	TQueryData = GetProjectStageChecklistItems['response'],
	TQueryKey extends QueryKey = GetProjectStageChecklistItemsQueryKey,
>(
	stageId: GetProjectStageChecklistItemsPathParams['stageId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectStageChecklistItems['response'],
				GetProjectStageChecklistItems['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectStageChecklistItems['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectStageChecklistItems['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectStageChecklistItemsQueryKey(stageId);
	const query = useQuery({
		...(getProjectStageChecklistItemsQueryOptions(
			stageId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectStageChecklistItems['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
