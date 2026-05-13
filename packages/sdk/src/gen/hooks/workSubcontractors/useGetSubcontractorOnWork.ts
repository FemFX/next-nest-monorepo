import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetSubcontractorOnWorkPathParams,
	GetSubcontractorOnWorkQueryResponse,
} from '../../types/workSubcontractors/GetSubcontractorOnWork';

type GetSubcontractorOnWorkClient = typeof client<
	GetSubcontractorOnWorkQueryResponse,
	Error,
	never
>;
type GetSubcontractorOnWork = {
	data: GetSubcontractorOnWorkQueryResponse;
	error: Error;
	request: never;
	pathParams: GetSubcontractorOnWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: GetSubcontractorOnWorkQueryResponse;
	client: {
		parameters: Partial<Parameters<GetSubcontractorOnWorkClient>[0]>;
		return: Awaited<ReturnType<GetSubcontractorOnWorkClient>>;
	};
};
export const getSubcontractorOnWorkQueryKey = (
	subcontractorId: GetSubcontractorOnWorkPathParams['subcontractorId'],
	workId: GetSubcontractorOnWorkPathParams['workId'],
) =>
	[
		{
			url: '/api/works/:workId/subcontractors/:subcontractorId',
			params: { workId: workId, subcontractorId: subcontractorId },
		},
	] as const;
export type GetSubcontractorOnWorkQueryKey = ReturnType<
	typeof getSubcontractorOnWorkQueryKey
>;
export function getSubcontractorOnWorkQueryOptions(
	subcontractorId: GetSubcontractorOnWorkPathParams['subcontractorId'],
	workId: GetSubcontractorOnWorkPathParams['workId'],
	options: GetSubcontractorOnWork['client']['parameters'] = {},
) {
	const queryKey = getSubcontractorOnWorkQueryKey(subcontractorId, workId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetSubcontractorOnWork['data'],
				GetSubcontractorOnWork['error']
			>({
				method: 'get',
				url: `/api/works/${workId}/subcontractors/${subcontractorId}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/works/:workId/subcontractors/:subcontractorId
 */
export function useGetSubcontractorOnWork<
	TData = GetSubcontractorOnWork['response'],
	TQueryData = GetSubcontractorOnWork['response'],
	TQueryKey extends QueryKey = GetSubcontractorOnWorkQueryKey,
>(
	subcontractorId: GetSubcontractorOnWorkPathParams['subcontractorId'],
	workId: GetSubcontractorOnWorkPathParams['workId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetSubcontractorOnWork['response'],
				GetSubcontractorOnWork['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetSubcontractorOnWork['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetSubcontractorOnWork['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		getSubcontractorOnWorkQueryKey(subcontractorId, workId);
	const query = useQuery({
		...(getSubcontractorOnWorkQueryOptions(
			subcontractorId,
			workId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetSubcontractorOnWork['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
