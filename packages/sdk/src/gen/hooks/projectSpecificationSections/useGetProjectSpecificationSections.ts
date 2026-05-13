import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectSpecificationSectionsPathParams,
	GetProjectSpecificationSectionsQueryResponse,
} from '../../types/projectSpecificationSections/GetProjectSpecificationSections';

type GetProjectSpecificationSectionsClient = typeof client<
	GetProjectSpecificationSectionsQueryResponse,
	Error,
	never
>;
type GetProjectSpecificationSections = {
	data: GetProjectSpecificationSectionsQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectSpecificationSectionsPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectSpecificationSectionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectSpecificationSectionsClient>[0]>;
		return: Awaited<ReturnType<GetProjectSpecificationSectionsClient>>;
	};
};
export const getProjectSpecificationSectionsQueryKey = (
	projectId: GetProjectSpecificationSectionsPathParams['projectId'],
) =>
	[
		{
			url: '/api/projects/:projectId/specification-sections',
			params: { projectId: projectId },
		},
	] as const;
export type GetProjectSpecificationSectionsQueryKey = ReturnType<
	typeof getProjectSpecificationSectionsQueryKey
>;
export function getProjectSpecificationSectionsQueryOptions(
	projectId: GetProjectSpecificationSectionsPathParams['projectId'],
	options: GetProjectSpecificationSections['client']['parameters'] = {},
) {
	const queryKey = getProjectSpecificationSectionsQueryKey(projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectSpecificationSections['data'],
				GetProjectSpecificationSections['error']
			>({
				method: 'get',
				url: `/api/projects/${projectId}/specification-sections`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/projects/:projectId/specification-sections
 */
export function useGetProjectSpecificationSections<
	TData = GetProjectSpecificationSections['response'],
	TQueryData = GetProjectSpecificationSections['response'],
	TQueryKey extends QueryKey = GetProjectSpecificationSectionsQueryKey,
>(
	projectId: GetProjectSpecificationSectionsPathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectSpecificationSections['response'],
				GetProjectSpecificationSections['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectSpecificationSections['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectSpecificationSections['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		getProjectSpecificationSectionsQueryKey(projectId);
	const query = useQuery({
		...(getProjectSpecificationSectionsQueryOptions(
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectSpecificationSections['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
