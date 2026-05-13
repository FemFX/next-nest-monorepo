import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectMediaFilePathParams,
	GetProjectMediaFileQueryResponse,
} from '../../types/projectMedia/GetProjectMediaFile';

type GetProjectMediaFileClient = typeof client<
	GetProjectMediaFileQueryResponse,
	Error,
	never
>;
type GetProjectMediaFile = {
	data: GetProjectMediaFileQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectMediaFilePathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectMediaFileQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectMediaFileClient>[0]>;
		return: Awaited<ReturnType<GetProjectMediaFileClient>>;
	};
};
export const getProjectMediaFileQueryKey = (
	fileId: GetProjectMediaFilePathParams['fileId'],
	entityId: GetProjectMediaFilePathParams['entityId'],
	entityType: GetProjectMediaFilePathParams['entityType'],
) =>
	[
		{
			url: '/api/project-media-files/:entityType/:entityId/file/:fileId',
			params: { entityType: entityType, entityId: entityId, fileId: fileId },
		},
	] as const;
export type GetProjectMediaFileQueryKey = ReturnType<
	typeof getProjectMediaFileQueryKey
>;
export function getProjectMediaFileQueryOptions(
	fileId: GetProjectMediaFilePathParams['fileId'],
	entityId: GetProjectMediaFilePathParams['entityId'],
	entityType: GetProjectMediaFilePathParams['entityType'],
	options: GetProjectMediaFile['client']['parameters'] = {},
) {
	const queryKey = getProjectMediaFileQueryKey(fileId, entityId, entityType);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectMediaFile['data'],
				GetProjectMediaFile['error']
			>({
				method: 'get',
				url: `/api/project-media-files/${entityType}/${entityId}/file/${fileId}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/project-media-files/:entityType/:entityId/file/:fileId
 */
export function useGetProjectMediaFile<
	TData = GetProjectMediaFile['response'],
	TQueryData = GetProjectMediaFile['response'],
	TQueryKey extends QueryKey = GetProjectMediaFileQueryKey,
>(
	fileId: GetProjectMediaFilePathParams['fileId'],
	entityId: GetProjectMediaFilePathParams['entityId'],
	entityType: GetProjectMediaFilePathParams['entityType'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectMediaFile['response'],
				GetProjectMediaFile['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectMediaFile['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectMediaFile['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		getProjectMediaFileQueryKey(fileId, entityId, entityType);
	const query = useQuery({
		...(getProjectMediaFileQueryOptions(
			fileId,
			entityId,
			entityType,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectMediaFile['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
