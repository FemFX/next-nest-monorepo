import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectDocumentationFilesPathParams,
	GetProjectDocumentationFilesQueryResponse,
} from '../../types/projectDocumentationFiles/GetProjectDocumentationFiles';

type GetProjectDocumentationFilesClient = typeof client<
	GetProjectDocumentationFilesQueryResponse,
	Error,
	never
>;
type GetProjectDocumentationFiles = {
	data: GetProjectDocumentationFilesQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectDocumentationFilesPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectDocumentationFilesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectDocumentationFilesClient>[0]>;
		return: Awaited<ReturnType<GetProjectDocumentationFilesClient>>;
	};
};
export const getProjectDocumentationFilesQueryKey = (
	projectId: GetProjectDocumentationFilesPathParams['projectId'],
) =>
	[
		{
			url: '/api/projects/:projectId/project-documentation',
			params: { projectId: projectId },
		},
	] as const;
export type GetProjectDocumentationFilesQueryKey = ReturnType<
	typeof getProjectDocumentationFilesQueryKey
>;
export function getProjectDocumentationFilesQueryOptions(
	projectId: GetProjectDocumentationFilesPathParams['projectId'],
	options: GetProjectDocumentationFiles['client']['parameters'] = {},
) {
	const queryKey = getProjectDocumentationFilesQueryKey(projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectDocumentationFiles['data'],
				GetProjectDocumentationFiles['error']
			>({
				method: 'get',
				url: `/api/projects/${projectId}/project-documentation`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/projects/:projectId/project-documentation
 */
export function useGetProjectDocumentationFiles<
	TData = GetProjectDocumentationFiles['response'],
	TQueryData = GetProjectDocumentationFiles['response'],
	TQueryKey extends QueryKey = GetProjectDocumentationFilesQueryKey,
>(
	projectId: GetProjectDocumentationFilesPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectDocumentationFiles['response'],
				GetProjectDocumentationFiles['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectDocumentationFiles['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectDocumentationFiles['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectDocumentationFilesQueryKey(projectId);
	const query = useQuery({
		...(getProjectDocumentationFilesQueryOptions(
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectDocumentationFiles['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
