import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectFolderIdPathParams,
	GetProjectFolderIdQueryResponse,
} from '../../types/projects/GetProjectFolderId';

type GetProjectFolderIdClient = typeof client<
	GetProjectFolderIdQueryResponse,
	Error,
	never
>;
type GetProjectFolderId = {
	data: GetProjectFolderIdQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectFolderIdPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectFolderIdQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectFolderIdClient>[0]>;
		return: Awaited<ReturnType<GetProjectFolderIdClient>>;
	};
};
export const getProjectFolderIdQueryKey = (
	id: GetProjectFolderIdPathParams['id'],
) => [{ url: '/api/projects/:id/folderId', params: { id: id } }] as const;
export type GetProjectFolderIdQueryKey = ReturnType<
	typeof getProjectFolderIdQueryKey
>;
export function getProjectFolderIdQueryOptions(
	id: GetProjectFolderIdPathParams['id'],
	options: GetProjectFolderId['client']['parameters'] = {},
) {
	const queryKey = getProjectFolderIdQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectFolderId['data'],
				GetProjectFolderId['error']
			>({
				method: 'get',
				url: `/api/projects/${id}/folderId`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Id папки
 * @link /api/projects/:id/folderId
 */
export function useGetProjectFolderId<
	TData = GetProjectFolderId['response'],
	TQueryData = GetProjectFolderId['response'],
	TQueryKey extends QueryKey = GetProjectFolderIdQueryKey,
>(
	id: GetProjectFolderIdPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectFolderId['response'],
				GetProjectFolderId['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectFolderId['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectFolderId['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectFolderIdQueryKey(id);
	const query = useQuery({
		...(getProjectFolderIdQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectFolderId['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
