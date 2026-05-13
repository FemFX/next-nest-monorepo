import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectStagePathParams,
	GetProjectStageQueryResponse,
} from '../../types/projectsStages/GetProjectStage';

type GetProjectStageClient = typeof client<
	GetProjectStageQueryResponse,
	Error,
	never
>;
type GetProjectStage = {
	data: GetProjectStageQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectStagePathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectStageQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectStageClient>[0]>;
		return: Awaited<ReturnType<GetProjectStageClient>>;
	};
};
export const getProjectStageQueryKey = (id: GetProjectStagePathParams['id']) =>
	[{ url: '/api/project-stages/:id', params: { id: id } }] as const;
export type GetProjectStageQueryKey = ReturnType<
	typeof getProjectStageQueryKey
>;
export function getProjectStageQueryOptions(
	id: GetProjectStagePathParams['id'],
	options: GetProjectStage['client']['parameters'] = {},
) {
	const queryKey = getProjectStageQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectStage['data'],
				GetProjectStage['error']
			>({
				method: 'get',
				url: `/api/project-stages/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/project-stages/:id
 */
export function useGetProjectStage<
	TData = GetProjectStage['response'],
	TQueryData = GetProjectStage['response'],
	TQueryKey extends QueryKey = GetProjectStageQueryKey,
>(
	id: GetProjectStagePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectStage['response'],
				GetProjectStage['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectStage['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectStage['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectStageQueryKey(id);
	const query = useQuery({
		...(getProjectStageQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectStage['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
