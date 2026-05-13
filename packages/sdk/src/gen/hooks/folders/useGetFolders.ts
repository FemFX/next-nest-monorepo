import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetFoldersQueryParams,
	GetFoldersQueryResponse,
} from '../../types/folders/GetFolders';

type GetFoldersClient = typeof client<GetFoldersQueryResponse, Error, never>;
type GetFolders = {
	data: GetFoldersQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetFoldersQueryParams;
	headerParams: never;
	response: GetFoldersQueryResponse;
	client: {
		parameters: Partial<Parameters<GetFoldersClient>[0]>;
		return: Awaited<ReturnType<GetFoldersClient>>;
	};
};
export const getFoldersQueryKey = (params?: GetFolders['queryParams']) =>
	[{ url: '/api/folders' }, ...(params ? [params] : [])] as const;
export type GetFoldersQueryKey = ReturnType<typeof getFoldersQueryKey>;
export function getFoldersQueryOptions(
	params?: GetFolders['queryParams'],
	options: GetFolders['client']['parameters'] = {},
) {
	const queryKey = getFoldersQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetFolders['data'], GetFolders['error']>({
				method: 'get',
				url: '/api/folders',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/folders
 */
export function useGetFolders<
	TData = GetFolders['response'],
	TQueryData = GetFolders['response'],
	TQueryKey extends QueryKey = GetFoldersQueryKey,
>(
	params?: GetFolders['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetFolders['response'],
				GetFolders['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetFolders['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetFolders['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getFoldersQueryKey(params);
	const query = useQuery({
		...(getFoldersQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetFolders['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
