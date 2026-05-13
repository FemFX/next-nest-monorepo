import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetWorkSubcontractorsPathParams,
	GetWorkSubcontractorsQueryResponse,
} from '../../types/workSubcontractors/GetWorkSubcontractors';

type GetWorkSubcontractorsClient = typeof client<
	GetWorkSubcontractorsQueryResponse,
	Error,
	never
>;
type GetWorkSubcontractors = {
	data: GetWorkSubcontractorsQueryResponse;
	error: Error;
	request: never;
	pathParams: GetWorkSubcontractorsPathParams;
	queryParams: never;
	headerParams: never;
	response: GetWorkSubcontractorsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetWorkSubcontractorsClient>[0]>;
		return: Awaited<ReturnType<GetWorkSubcontractorsClient>>;
	};
};
export const getWorkSubcontractorsQueryKey = (
	workId: GetWorkSubcontractorsPathParams['workId'],
) =>
	[
		{ url: '/api/works/:workId/subcontractors', params: { workId: workId } },
	] as const;
export type GetWorkSubcontractorsQueryKey = ReturnType<
	typeof getWorkSubcontractorsQueryKey
>;
export function getWorkSubcontractorsQueryOptions(
	workId: GetWorkSubcontractorsPathParams['workId'],
	options: GetWorkSubcontractors['client']['parameters'] = {},
) {
	const queryKey = getWorkSubcontractorsQueryKey(workId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetWorkSubcontractors['data'],
				GetWorkSubcontractors['error']
			>({
				method: 'get',
				url: `/api/works/${workId}/subcontractors`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/works/:workId/subcontractors
 */
export function useGetWorkSubcontractors<
	TData = GetWorkSubcontractors['response'],
	TQueryData = GetWorkSubcontractors['response'],
	TQueryKey extends QueryKey = GetWorkSubcontractorsQueryKey,
>(
	workId: GetWorkSubcontractorsPathParams['workId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetWorkSubcontractors['response'],
				GetWorkSubcontractors['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetWorkSubcontractors['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetWorkSubcontractors['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getWorkSubcontractorsQueryKey(workId);
	const query = useQuery({
		...(getWorkSubcontractorsQueryOptions(
			workId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetWorkSubcontractors['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
