import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetResourceSuppliersPathParams,
	GetResourceSuppliersQueryResponse,
} from '../../types/resourceSuppliers/GetResourceSuppliers';

type GetResourceSuppliersClient = typeof client<
	GetResourceSuppliersQueryResponse,
	Error,
	never
>;
type GetResourceSuppliers = {
	data: GetResourceSuppliersQueryResponse;
	error: Error;
	request: never;
	pathParams: GetResourceSuppliersPathParams;
	queryParams: never;
	headerParams: never;
	response: GetResourceSuppliersQueryResponse;
	client: {
		parameters: Partial<Parameters<GetResourceSuppliersClient>[0]>;
		return: Awaited<ReturnType<GetResourceSuppliersClient>>;
	};
};
export const getResourceSuppliersQueryKey = (
	resourceId: GetResourceSuppliersPathParams['resourceId'],
) =>
	[
		{
			url: '/api/resources/:resourceId/suppliers',
			params: { resourceId: resourceId },
		},
	] as const;
export type GetResourceSuppliersQueryKey = ReturnType<
	typeof getResourceSuppliersQueryKey
>;
export function getResourceSuppliersQueryOptions(
	resourceId: GetResourceSuppliersPathParams['resourceId'],
	options: GetResourceSuppliers['client']['parameters'] = {},
) {
	const queryKey = getResourceSuppliersQueryKey(resourceId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetResourceSuppliers['data'],
				GetResourceSuppliers['error']
			>({
				method: 'get',
				url: `/api/resources/${resourceId}/suppliers`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/resources/:resourceId/suppliers
 */
export function useGetResourceSuppliers<
	TData = GetResourceSuppliers['response'],
	TQueryData = GetResourceSuppliers['response'],
	TQueryKey extends QueryKey = GetResourceSuppliersQueryKey,
>(
	resourceId: GetResourceSuppliersPathParams['resourceId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetResourceSuppliers['response'],
				GetResourceSuppliers['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetResourceSuppliers['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetResourceSuppliers['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getResourceSuppliersQueryKey(resourceId);
	const query = useQuery({
		...(getResourceSuppliersQueryOptions(
			resourceId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetResourceSuppliers['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
