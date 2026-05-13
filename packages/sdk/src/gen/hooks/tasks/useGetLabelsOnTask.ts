import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetLabelsOnTaskPathParams,
	GetLabelsOnTaskQueryResponse,
} from '../../types/tasks/GetLabelsOnTask';

type GetLabelsOnTaskClient = typeof client<
	GetLabelsOnTaskQueryResponse,
	Error,
	never
>;
type GetLabelsOnTask = {
	data: GetLabelsOnTaskQueryResponse;
	error: Error;
	request: never;
	pathParams: GetLabelsOnTaskPathParams;
	queryParams: never;
	headerParams: never;
	response: GetLabelsOnTaskQueryResponse;
	client: {
		parameters: Partial<Parameters<GetLabelsOnTaskClient>[0]>;
		return: Awaited<ReturnType<GetLabelsOnTaskClient>>;
	};
};
export const getLabelsOnTaskQueryKey = (
	taskId: GetLabelsOnTaskPathParams['taskId'],
) =>
	[
		{ url: '/api/tasks/tasks/:taskId/labels', params: { taskId: taskId } },
	] as const;
export type GetLabelsOnTaskQueryKey = ReturnType<
	typeof getLabelsOnTaskQueryKey
>;
export function getLabelsOnTaskQueryOptions(
	taskId: GetLabelsOnTaskPathParams['taskId'],
	options: GetLabelsOnTask['client']['parameters'] = {},
) {
	const queryKey = getLabelsOnTaskQueryKey(taskId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetLabelsOnTask['data'],
				GetLabelsOnTask['error']
			>({
				method: 'get',
				url: `/api/tasks/tasks/${taskId}/labels`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/tasks/tasks/:taskId/labels
 */
export function useGetLabelsOnTask<
	TData = GetLabelsOnTask['response'],
	TQueryData = GetLabelsOnTask['response'],
	TQueryKey extends QueryKey = GetLabelsOnTaskQueryKey,
>(
	taskId: GetLabelsOnTaskPathParams['taskId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetLabelsOnTask['response'],
				GetLabelsOnTask['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetLabelsOnTask['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetLabelsOnTask['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getLabelsOnTaskQueryKey(taskId);
	const query = useQuery({
		...(getLabelsOnTaskQueryOptions(
			taskId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetLabelsOnTask['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
