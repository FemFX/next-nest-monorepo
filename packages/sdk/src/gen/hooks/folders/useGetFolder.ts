import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetFolderPathParams,
	GetFolderQueryResponse,
} from '../../types/folders/GetFolder';

type GetFolderClient = typeof client<GetFolderQueryResponse, Error, never>;
type GetFolder = {
	data: GetFolderQueryResponse;
	error: Error;
	request: never;
	pathParams: GetFolderPathParams;
	queryParams: never;
	headerParams: never;
	response: GetFolderQueryResponse;
	client: {
		parameters: Partial<Parameters<GetFolderClient>[0]>;
		return: Awaited<ReturnType<GetFolderClient>>;
	};
};
export const getFolderQueryKey = (id: GetFolderPathParams['id']) =>
	[{ url: '/api/folders/:id', params: { id: id } }] as const;
export type GetFolderQueryKey = ReturnType<typeof getFolderQueryKey>;
export function getFolderQueryOptions(
	id: GetFolderPathParams['id'],
	options: GetFolder['client']['parameters'] = {},
) {
	const queryKey = getFolderQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetFolder['data'], GetFolder['error']>({
				method: 'get',
				url: `/api/folders/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/folders/:id
 */
export function useGetFolder<
	TData = GetFolder['response'],
	TQueryData = GetFolder['response'],
	TQueryKey extends QueryKey = GetFolderQueryKey,
>(
	id: GetFolderPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetFolder['response'],
				GetFolder['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetFolder['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetFolder['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getFolderQueryKey(id);
	const query = useQuery({
		...(getFolderQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetFolder['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
