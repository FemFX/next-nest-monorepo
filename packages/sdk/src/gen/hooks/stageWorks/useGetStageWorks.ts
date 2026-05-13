import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetStageWorksPathParams,
	GetStageWorksQueryResponse,
} from '../../types/stageWorks/GetStageWorks';

type GetStageWorksClient = typeof client<
	GetStageWorksQueryResponse,
	Error,
	never
>;
type GetStageWorks = {
	data: GetStageWorksQueryResponse;
	error: Error;
	request: never;
	pathParams: GetStageWorksPathParams;
	queryParams: never;
	headerParams: never;
	response: GetStageWorksQueryResponse;
	client: {
		parameters: Partial<Parameters<GetStageWorksClient>[0]>;
		return: Awaited<ReturnType<GetStageWorksClient>>;
	};
};
export const getStageWorksQueryKey = (
	stageId: GetStageWorksPathParams['stageId'],
) =>
	[
		{ url: '/api/stages/:stageId/works', params: { stageId: stageId } },
	] as const;
export type GetStageWorksQueryKey = ReturnType<typeof getStageWorksQueryKey>;
export function getStageWorksQueryOptions(
	stageId: GetStageWorksPathParams['stageId'],
	options: GetStageWorks['client']['parameters'] = {},
) {
	const queryKey = getStageWorksQueryKey(stageId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetStageWorks['data'], GetStageWorks['error']>({
				method: 'get',
				url: `/api/stages/${stageId}/works`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/stages/:stageId/works
 */
export function useGetStageWorks<
	TData = GetStageWorks['response'],
	TQueryData = GetStageWorks['response'],
	TQueryKey extends QueryKey = GetStageWorksQueryKey,
>(
	stageId: GetStageWorksPathParams['stageId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetStageWorks['response'],
				GetStageWorks['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetStageWorks['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetStageWorks['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getStageWorksQueryKey(stageId);
	const query = useQuery({
		...(getStageWorksQueryOptions(
			stageId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetStageWorks['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
