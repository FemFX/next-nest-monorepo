import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectSpecificationLinePathParams,
	GetProjectSpecificationLineQueryResponse,
} from '../../types/projectSpecificationLines/GetProjectSpecificationLine';

type GetProjectSpecificationLineClient = typeof client<
	GetProjectSpecificationLineQueryResponse,
	Error,
	never
>;
type GetProjectSpecificationLine = {
	data: GetProjectSpecificationLineQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectSpecificationLinePathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectSpecificationLineQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectSpecificationLineClient>[0]>;
		return: Awaited<ReturnType<GetProjectSpecificationLineClient>>;
	};
};
export const getProjectSpecificationLineQueryKey = (
	id: GetProjectSpecificationLinePathParams['id'],
	projectId: GetProjectSpecificationLinePathParams['projectId'],
) =>
	[
		{
			url: '/api/projects/:projectId/specification-lines/:id',
			params: { projectId: projectId, id: id },
		},
	] as const;
export type GetProjectSpecificationLineQueryKey = ReturnType<
	typeof getProjectSpecificationLineQueryKey
>;
export function getProjectSpecificationLineQueryOptions(
	id: GetProjectSpecificationLinePathParams['id'],
	projectId: GetProjectSpecificationLinePathParams['projectId'],
	options: GetProjectSpecificationLine['client']['parameters'] = {},
) {
	const queryKey = getProjectSpecificationLineQueryKey(id, projectId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectSpecificationLine['data'],
				GetProjectSpecificationLine['error']
			>({
				method: 'get',
				url: `/api/projects/${projectId}/specification-lines/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Поиск
 * @link /api/projects/:projectId/specification-lines/:id
 */
export function useGetProjectSpecificationLine<
	TData = GetProjectSpecificationLine['response'],
	TQueryData = GetProjectSpecificationLine['response'],
	TQueryKey extends QueryKey = GetProjectSpecificationLineQueryKey,
>(
	id: GetProjectSpecificationLinePathParams['id'],
	projectId: GetProjectSpecificationLinePathParams['projectId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectSpecificationLine['response'],
				GetProjectSpecificationLine['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectSpecificationLine['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectSpecificationLine['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		getProjectSpecificationLineQueryKey(id, projectId);
	const query = useQuery({
		...(getProjectSpecificationLineQueryOptions(
			id,
			projectId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectSpecificationLine['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
