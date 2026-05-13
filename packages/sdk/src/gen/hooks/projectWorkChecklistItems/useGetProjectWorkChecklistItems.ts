import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectWorkChecklistItemsPathParams,
	GetProjectWorkChecklistItemsQueryResponse,
} from '../../types/projectWorkChecklistItems/GetProjectWorkChecklistItems';

type GetProjectWorkChecklistItemsClient = typeof client<
	GetProjectWorkChecklistItemsQueryResponse,
	Error,
	never
>;
type GetProjectWorkChecklistItems = {
	data: GetProjectWorkChecklistItemsQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectWorkChecklistItemsPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectWorkChecklistItemsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectWorkChecklistItemsClient>[0]>;
		return: Awaited<ReturnType<GetProjectWorkChecklistItemsClient>>;
	};
};
export const getProjectWorkChecklistItemsQueryKey = (
	workId: GetProjectWorkChecklistItemsPathParams['workId'],
) =>
	[
		{
			url: '/api/project-works/:workId/checklist-items',
			params: { workId: workId },
		},
	] as const;
export type GetProjectWorkChecklistItemsQueryKey = ReturnType<
	typeof getProjectWorkChecklistItemsQueryKey
>;
export function getProjectWorkChecklistItemsQueryOptions(
	workId: GetProjectWorkChecklistItemsPathParams['workId'],
	options: GetProjectWorkChecklistItems['client']['parameters'] = {},
) {
	const queryKey = getProjectWorkChecklistItemsQueryKey(workId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectWorkChecklistItems['data'],
				GetProjectWorkChecklistItems['error']
			>({
				method: 'get',
				url: `/api/project-works/${workId}/checklist-items`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/project-works/:workId/checklist-items
 */
export function useGetProjectWorkChecklistItems<
	TData = GetProjectWorkChecklistItems['response'],
	TQueryData = GetProjectWorkChecklistItems['response'],
	TQueryKey extends QueryKey = GetProjectWorkChecklistItemsQueryKey,
>(
	workId: GetProjectWorkChecklistItemsPathParams['workId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectWorkChecklistItems['response'],
				GetProjectWorkChecklistItems['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectWorkChecklistItems['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectWorkChecklistItems['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectWorkChecklistItemsQueryKey(workId);
	const query = useQuery({
		...(getProjectWorkChecklistItemsQueryOptions(
			workId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectWorkChecklistItems['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
