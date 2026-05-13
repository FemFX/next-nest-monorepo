import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectContactPathParams,
	GetProjectContactQueryResponse,
} from '../../types/projectContacts/GetProjectContact';

type GetProjectContactClient = typeof client<
	GetProjectContactQueryResponse,
	Error,
	never
>;
type GetProjectContact = {
	data: GetProjectContactQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectContactPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectContactQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectContactClient>[0]>;
		return: Awaited<ReturnType<GetProjectContactClient>>;
	};
};
export const getProjectContactQueryKey = (
	contactId: GetProjectContactPathParams['contactId'],
	projectId: GetProjectContactPathParams['projectId'],
) =>
	[
		{
			url: '/api/projects/:projectId/contacts/:contactId',
			params: { projectId: projectId, contactId: contactId },
		},
	] as const;
export type GetProjectContactQueryKey = ReturnType<
	typeof getProjectContactQueryKey
>;
export function getProjectContactQueryOptions(
	contactId: GetProjectContactPathParams['contactId'],
	projectId: GetProjectContactPathParams['projectId'],
	options: GetProjectContact['client']['parameters'] = {},
) {
	const queryKey = getProjectContactQueryKey(contactId, projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectContact['data'],
				GetProjectContact['error']
			>({
				method: 'get',
				url: `/api/projects/${projectId}/contacts/${contactId}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/projects/:projectId/contacts/:contactId
 */
export function useGetProjectContact<
	TData = GetProjectContact['response'],
	TQueryData = GetProjectContact['response'],
	TQueryKey extends QueryKey = GetProjectContactQueryKey,
>(
	contactId: GetProjectContactPathParams['contactId'],
	projectId: GetProjectContactPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectContact['response'],
				GetProjectContact['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectContact['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectContact['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectContactQueryKey(contactId, projectId);
	const query = useQuery({
		...(getProjectContactQueryOptions(
			contactId,
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectContact['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
