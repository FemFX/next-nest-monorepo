import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetResourcePathParams,
	GetResourceQueryResponse,
} from '../../types/resources/GetResource';

type GetResourceClient = typeof client<GetResourceQueryResponse, Error, never>;
type GetResource = {
	data: GetResourceQueryResponse;
	error: Error;
	request: never;
	pathParams: GetResourcePathParams;
	queryParams: never;
	headerParams: never;
	response: GetResourceQueryResponse;
	client: {
		parameters: Partial<Parameters<GetResourceClient>[0]>;
		return: Awaited<ReturnType<GetResourceClient>>;
	};
};
export const getResourceQueryKey = (id: GetResourcePathParams['id']) =>
	[{ url: '/api/resources/:id', params: { id: id } }] as const;
export type GetResourceQueryKey = ReturnType<typeof getResourceQueryKey>;
export function getResourceQueryOptions(
	id: GetResourcePathParams['id'],
	options: GetResource['client']['parameters'] = {},
) {
	const queryKey = getResourceQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetResource['data'], GetResource['error']>({
				method: 'get',
				url: `/api/resources/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/resources/:id
 */
export function useGetResource<
	TData = GetResource['response'],
	TQueryData = GetResource['response'],
	TQueryKey extends QueryKey = GetResourceQueryKey,
>(
	id: GetResourcePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetResource['response'],
				GetResource['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetResource['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetResource['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getResourceQueryKey(id);
	const query = useQuery({
		...(getResourceQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetResource['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
