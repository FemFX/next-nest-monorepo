import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetAuditTrailsQueryParams,
	GetAuditTrailsQueryResponse,
} from '../../types/auditTrails/GetAuditTrails';

type GetAuditTrailsClient = typeof client<
	GetAuditTrailsQueryResponse,
	Error,
	never
>;
type GetAuditTrails = {
	data: GetAuditTrailsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetAuditTrailsQueryParams;
	headerParams: never;
	response: GetAuditTrailsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetAuditTrailsClient>[0]>;
		return: Awaited<ReturnType<GetAuditTrailsClient>>;
	};
};
export const getAuditTrailsQueryKey = (
	params?: GetAuditTrails['queryParams'],
) =>
	[
		{ url: '/api/audit-trails/audit-trails' },
		...(params ? [params] : []),
	] as const;
export type GetAuditTrailsQueryKey = ReturnType<typeof getAuditTrailsQueryKey>;
export function getAuditTrailsQueryOptions(
	params?: GetAuditTrails['queryParams'],
	options: GetAuditTrails['client']['parameters'] = {},
) {
	const queryKey = getAuditTrailsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetAuditTrails['data'], GetAuditTrails['error']>(
				{
					method: 'get',
					url: '/api/audit-trails/audit-trails',
					params,
					...options,
				},
			);
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/audit-trails/audit-trails
 */
export function useGetAuditTrails<
	TData = GetAuditTrails['response'],
	TQueryData = GetAuditTrails['response'],
	TQueryKey extends QueryKey = GetAuditTrailsQueryKey,
>(
	params?: GetAuditTrails['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetAuditTrails['response'],
				GetAuditTrails['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetAuditTrails['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetAuditTrails['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getAuditTrailsQueryKey(params);
	const query = useQuery({
		...(getAuditTrailsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetAuditTrails['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
