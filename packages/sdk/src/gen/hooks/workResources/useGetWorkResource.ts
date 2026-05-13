import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetWorkResourcePathParams,
	GetWorkResourceQueryResponse,
} from '../../types/workResources/GetWorkResource';

type GetWorkResourceClient = typeof client<
	GetWorkResourceQueryResponse,
	Error,
	never
>;
type GetWorkResource = {
	data: GetWorkResourceQueryResponse;
	error: Error;
	request: never;
	pathParams: GetWorkResourcePathParams;
	queryParams: never;
	headerParams: never;
	response: GetWorkResourceQueryResponse;
	client: {
		parameters: Partial<Parameters<GetWorkResourceClient>[0]>;
		return: Awaited<ReturnType<GetWorkResourceClient>>;
	};
};
export const getWorkResourceQueryKey = (
	resourceId: GetWorkResourcePathParams['resourceId'],
	workId: GetWorkResourcePathParams['workId'],
) =>
	[
		{
			url: '/api/works/:workId/resources/:resourceId',
			params: { workId: workId, resourceId: resourceId },
		},
	] as const;
export type GetWorkResourceQueryKey = ReturnType<
	typeof getWorkResourceQueryKey
>;
export function getWorkResourceQueryOptions(
	resourceId: GetWorkResourcePathParams['resourceId'],
	workId: GetWorkResourcePathParams['workId'],
	options: GetWorkResource['client']['parameters'] = {},
) {
	const queryKey = getWorkResourceQueryKey(resourceId, workId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetWorkResource['data'],
				GetWorkResource['error']
			>({
				method: 'get',
				url: `/api/works/${workId}/resources/${resourceId}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/works/:workId/resources/:resourceId
 */
export function useGetWorkResource<
	TData = GetWorkResource['response'],
	TQueryData = GetWorkResource['response'],
	TQueryKey extends QueryKey = GetWorkResourceQueryKey,
>(
	resourceId: GetWorkResourcePathParams['resourceId'],
	workId: GetWorkResourcePathParams['workId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetWorkResource['response'],
				GetWorkResource['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetWorkResource['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetWorkResource['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getWorkResourceQueryKey(resourceId, workId);
	const query = useQuery({
		...(getWorkResourceQueryOptions(
			resourceId,
			workId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetWorkResource['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
