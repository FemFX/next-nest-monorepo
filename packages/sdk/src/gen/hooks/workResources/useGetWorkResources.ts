import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetWorkResourcesPathParams,
	GetWorkResourcesQueryResponse,
} from '../../types/workResources/GetWorkResources';

type GetWorkResourcesClient = typeof client<
	GetWorkResourcesQueryResponse,
	Error,
	never
>;
type GetWorkResources = {
	data: GetWorkResourcesQueryResponse;
	error: Error;
	request: never;
	pathParams: GetWorkResourcesPathParams;
	queryParams: never;
	headerParams: never;
	response: GetWorkResourcesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetWorkResourcesClient>[0]>;
		return: Awaited<ReturnType<GetWorkResourcesClient>>;
	};
};
export const getWorkResourcesQueryKey = (
	workId: GetWorkResourcesPathParams['workId'],
) =>
	[
		{ url: '/api/works/:workId/resources', params: { workId: workId } },
	] as const;
export type GetWorkResourcesQueryKey = ReturnType<
	typeof getWorkResourcesQueryKey
>;
export function getWorkResourcesQueryOptions(
	workId: GetWorkResourcesPathParams['workId'],
	options: GetWorkResources['client']['parameters'] = {},
) {
	const queryKey = getWorkResourcesQueryKey(workId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetWorkResources['data'],
				GetWorkResources['error']
			>({
				method: 'get',
				url: `/api/works/${workId}/resources`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/works/:workId/resources
 */
export function useGetWorkResources<
	TData = GetWorkResources['response'],
	TQueryData = GetWorkResources['response'],
	TQueryKey extends QueryKey = GetWorkResourcesQueryKey,
>(
	workId: GetWorkResourcesPathParams['workId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetWorkResources['response'],
				GetWorkResources['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetWorkResources['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetWorkResources['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getWorkResourcesQueryKey(workId);
	const query = useQuery({
		...(getWorkResourcesQueryOptions(
			workId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetWorkResources['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
