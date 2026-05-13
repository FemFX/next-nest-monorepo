import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GenerateFolderArchivePathParams,
	GenerateFolderArchiveQueryResponse,
} from '../../types/folders/GenerateFolderArchive';

type GenerateFolderArchiveClient = typeof client<
	GenerateFolderArchiveQueryResponse,
	Error,
	never
>;
type GenerateFolderArchive = {
	data: GenerateFolderArchiveQueryResponse;
	error: Error;
	request: never;
	pathParams: GenerateFolderArchivePathParams;
	queryParams: never;
	headerParams: never;
	response: GenerateFolderArchiveQueryResponse;
	client: {
		parameters: Partial<Parameters<GenerateFolderArchiveClient>[0]>;
		return: Awaited<ReturnType<GenerateFolderArchiveClient>>;
	};
};
export const generateFolderArchiveQueryKey = (
	id: GenerateFolderArchivePathParams['id'],
) => [{ url: '/api/folders/:id/download-zip', params: { id: id } }] as const;
export type GenerateFolderArchiveQueryKey = ReturnType<
	typeof generateFolderArchiveQueryKey
>;
export function generateFolderArchiveQueryOptions(
	id: GenerateFolderArchivePathParams['id'],
	options: GenerateFolderArchive['client']['parameters'] = {},
) {
	const queryKey = generateFolderArchiveQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GenerateFolderArchive['data'],
				GenerateFolderArchive['error']
			>({
				method: 'get',
				url: `/api/folders/${id}/download-zip`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Скачать в zip
 * @link /api/folders/:id/download-zip
 */
export function useGenerateFolderArchive<
	TData = GenerateFolderArchive['response'],
	TQueryData = GenerateFolderArchive['response'],
	TQueryKey extends QueryKey = GenerateFolderArchiveQueryKey,
>(
	id: GenerateFolderArchivePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GenerateFolderArchive['response'],
				GenerateFolderArchive['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GenerateFolderArchive['client']['parameters'];
	} = {},
): UseQueryResult<TData, GenerateFolderArchive['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? generateFolderArchiveQueryKey(id);
	const query = useQuery({
		...(generateFolderArchiveQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GenerateFolderArchive['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
