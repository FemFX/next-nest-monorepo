import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetResourceSupplierPathParams,
	GetResourceSupplierQueryResponse,
} from '../../types/resourceSuppliers/GetResourceSupplier';

type GetResourceSupplierClient = typeof client<
	GetResourceSupplierQueryResponse,
	Error,
	never
>;
type GetResourceSupplier = {
	data: GetResourceSupplierQueryResponse;
	error: Error;
	request: never;
	pathParams: GetResourceSupplierPathParams;
	queryParams: never;
	headerParams: never;
	response: GetResourceSupplierQueryResponse;
	client: {
		parameters: Partial<Parameters<GetResourceSupplierClient>[0]>;
		return: Awaited<ReturnType<GetResourceSupplierClient>>;
	};
};
export const getResourceSupplierQueryKey = (
	supplierId: GetResourceSupplierPathParams['supplierId'],
	resourceId: GetResourceSupplierPathParams['resourceId'],
) =>
	[
		{
			url: '/api/resources/:resourceId/suppliers/:supplierId',
			params: { resourceId: resourceId, supplierId: supplierId },
		},
	] as const;
export type GetResourceSupplierQueryKey = ReturnType<
	typeof getResourceSupplierQueryKey
>;
export function getResourceSupplierQueryOptions(
	supplierId: GetResourceSupplierPathParams['supplierId'],
	resourceId: GetResourceSupplierPathParams['resourceId'],
	options: GetResourceSupplier['client']['parameters'] = {},
) {
	const queryKey = getResourceSupplierQueryKey(supplierId, resourceId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetResourceSupplier['data'],
				GetResourceSupplier['error']
			>({
				method: 'get',
				url: `/api/resources/${resourceId}/suppliers/${supplierId}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/resources/:resourceId/suppliers/:supplierId
 */
export function useGetResourceSupplier<
	TData = GetResourceSupplier['response'],
	TQueryData = GetResourceSupplier['response'],
	TQueryKey extends QueryKey = GetResourceSupplierQueryKey,
>(
	supplierId: GetResourceSupplierPathParams['supplierId'],
	resourceId: GetResourceSupplierPathParams['resourceId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetResourceSupplier['response'],
				GetResourceSupplier['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetResourceSupplier['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetResourceSupplier['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		getResourceSupplierQueryKey(supplierId, resourceId);
	const query = useQuery({
		...(getResourceSupplierQueryOptions(
			supplierId,
			resourceId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetResourceSupplier['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
