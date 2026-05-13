import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectContactsPathParams,
	GetProjectContactsQueryResponse,
} from '../../types/projectContacts/GetProjectContacts';

type GetProjectContactsClient = typeof client<
	GetProjectContactsQueryResponse,
	Error,
	never
>;
type GetProjectContacts = {
	data: GetProjectContactsQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectContactsPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectContactsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectContactsClient>[0]>;
		return: Awaited<ReturnType<GetProjectContactsClient>>;
	};
};
export const getProjectContactsQueryKey = (
	projectId: GetProjectContactsPathParams['projectId'],
) =>
	[
		{
			url: '/api/projects/:projectId/contacts',
			params: { projectId: projectId },
		},
	] as const;
export type GetProjectContactsQueryKey = ReturnType<
	typeof getProjectContactsQueryKey
>;
export function getProjectContactsQueryOptions(
	projectId: GetProjectContactsPathParams['projectId'],
	options: GetProjectContacts['client']['parameters'] = {},
) {
	const queryKey = getProjectContactsQueryKey(projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectContacts['data'],
				GetProjectContacts['error']
			>({
				method: 'get',
				url: `/api/projects/${projectId}/contacts`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/projects/:projectId/contacts
 */
export function useGetProjectContacts<
	TData = GetProjectContacts['response'],
	TQueryData = GetProjectContacts['response'],
	TQueryKey extends QueryKey = GetProjectContactsQueryKey,
>(
	projectId: GetProjectContactsPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectContacts['response'],
				GetProjectContacts['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectContacts['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectContacts['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectContactsQueryKey(projectId);
	const query = useQuery({
		...(getProjectContactsQueryOptions(
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectContacts['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
