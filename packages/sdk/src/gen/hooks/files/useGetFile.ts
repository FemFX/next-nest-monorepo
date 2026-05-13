import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetFilePathParams,
	GetFileQueryResponse,
} from '../../types/files/GetFile';

type GetFileClient = typeof client<GetFileQueryResponse, Error, never>;
type GetFile = {
	data: GetFileQueryResponse;
	error: Error;
	request: never;
	pathParams: GetFilePathParams;
	queryParams: never;
	headerParams: never;
	response: GetFileQueryResponse;
	client: {
		parameters: Partial<Parameters<GetFileClient>[0]>;
		return: Awaited<ReturnType<GetFileClient>>;
	};
};
export const getFileQueryKey = (id: GetFilePathParams['id']) =>
	[{ url: '/api/files/:id', params: { id: id } }] as const;
export type GetFileQueryKey = ReturnType<typeof getFileQueryKey>;
export function getFileQueryOptions(
	id: GetFilePathParams['id'],
	options: GetFile['client']['parameters'] = {},
) {
	const queryKey = getFileQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetFile['data'], GetFile['error']>({
				method: 'get',
				url: `/api/files/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/files/:id
 */
export function useGetFile<
	TData = GetFile['response'],
	TQueryData = GetFile['response'],
	TQueryKey extends QueryKey = GetFileQueryKey,
>(
	id: GetFilePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetFile['response'],
				GetFile['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetFile['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetFile['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getFileQueryKey(id);
	const query = useQuery({
		...(getFileQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetFile['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
