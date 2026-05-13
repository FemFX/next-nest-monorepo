import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	ViewStorageObjectPathParams,
	ViewStorageObjectQueryResponse,
} from '../../types/storage/ViewStorageObject';

type ViewStorageObjectClient = typeof client<
	ViewStorageObjectQueryResponse,
	Error,
	never
>;
type ViewStorageObject = {
	data: ViewStorageObjectQueryResponse;
	error: Error;
	request: never;
	pathParams: ViewStorageObjectPathParams;
	queryParams: never;
	headerParams: never;
	response: ViewStorageObjectQueryResponse;
	client: {
		parameters: Partial<Parameters<ViewStorageObjectClient>[0]>;
		return: Awaited<ReturnType<ViewStorageObjectClient>>;
	};
};
export const viewStorageObjectQueryKey = (
	id: ViewStorageObjectPathParams['id'],
) => [{ url: '/api/storage/view/:id', params: { id: id } }] as const;
export type ViewStorageObjectQueryKey = ReturnType<
	typeof viewStorageObjectQueryKey
>;
export function viewStorageObjectQueryOptions(
	id: ViewStorageObjectPathParams['id'],
	options: ViewStorageObject['client']['parameters'] = {},
) {
	const queryKey = viewStorageObjectQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				ViewStorageObject['data'],
				ViewStorageObject['error']
			>({
				method: 'get',
				url: `/api/storage/view/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Просмотр
 * @link /api/storage/view/:id
 */
export function useViewStorageObject<
	TData = ViewStorageObject['response'],
	TQueryData = ViewStorageObject['response'],
	TQueryKey extends QueryKey = ViewStorageObjectQueryKey,
>(
	id: ViewStorageObjectPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				ViewStorageObject['response'],
				ViewStorageObject['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: ViewStorageObject['client']['parameters'];
	} = {},
): UseQueryResult<TData, ViewStorageObject['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? viewStorageObjectQueryKey(id);
	const query = useQuery({
		...(viewStorageObjectQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, ViewStorageObject['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
