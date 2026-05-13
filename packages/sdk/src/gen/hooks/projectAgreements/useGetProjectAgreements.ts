import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectAgreementsPathParams,
	GetProjectAgreementsQueryResponse,
} from '../../types/projectAgreements/GetProjectAgreements';

type GetProjectAgreementsClient = typeof client<
	GetProjectAgreementsQueryResponse,
	Error,
	never
>;
type GetProjectAgreements = {
	data: GetProjectAgreementsQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectAgreementsPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectAgreementsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectAgreementsClient>[0]>;
		return: Awaited<ReturnType<GetProjectAgreementsClient>>;
	};
};
export const getProjectAgreementsQueryKey = (
	projectId: GetProjectAgreementsPathParams['projectId'],
) =>
	[
		{
			url: '/api/projects/:projectId/additional-agreements',
			params: { projectId: projectId },
		},
	] as const;
export type GetProjectAgreementsQueryKey = ReturnType<
	typeof getProjectAgreementsQueryKey
>;
export function getProjectAgreementsQueryOptions(
	projectId: GetProjectAgreementsPathParams['projectId'],
	options: GetProjectAgreements['client']['parameters'] = {},
) {
	const queryKey = getProjectAgreementsQueryKey(projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectAgreements['data'],
				GetProjectAgreements['error']
			>({
				method: 'get',
				url: `/api/projects/${projectId}/additional-agreements`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/projects/:projectId/additional-agreements
 */
export function useGetProjectAgreements<
	TData = GetProjectAgreements['response'],
	TQueryData = GetProjectAgreements['response'],
	TQueryKey extends QueryKey = GetProjectAgreementsQueryKey,
>(
	projectId: GetProjectAgreementsPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectAgreements['response'],
				GetProjectAgreements['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectAgreements['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectAgreements['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectAgreementsQueryKey(projectId);
	const query = useQuery({
		...(getProjectAgreementsQueryOptions(
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectAgreements['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
