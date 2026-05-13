import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetStageWorkPathParams,
	GetStageWorkQueryResponse,
} from '../../types/stageWorks/GetStageWork';

type GetStageWorkClient = typeof client<
	GetStageWorkQueryResponse,
	Error,
	never
>;
type GetStageWork = {
	data: GetStageWorkQueryResponse;
	error: Error;
	request: never;
	pathParams: GetStageWorkPathParams;
	queryParams: never;
	headerParams: never;
	response: GetStageWorkQueryResponse;
	client: {
		parameters: Partial<Parameters<GetStageWorkClient>[0]>;
		return: Awaited<ReturnType<GetStageWorkClient>>;
	};
};
export const getStageWorkQueryKey = (
	workId: GetStageWorkPathParams['workId'],
	stageId: GetStageWorkPathParams['stageId'],
) =>
	[
		{
			url: '/api/stages/:stageId/works/:workId',
			params: { stageId: stageId, workId: workId },
		},
	] as const;
export type GetStageWorkQueryKey = ReturnType<typeof getStageWorkQueryKey>;
export function getStageWorkQueryOptions(
	workId: GetStageWorkPathParams['workId'],
	stageId: GetStageWorkPathParams['stageId'],
	options: GetStageWork['client']['parameters'] = {},
) {
	const queryKey = getStageWorkQueryKey(workId, stageId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetStageWork['data'], GetStageWork['error']>({
				method: 'get',
				url: `/api/stages/${stageId}/works/${workId}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/stages/:stageId/works/:workId
 */
export function useGetStageWork<
	TData = GetStageWork['response'],
	TQueryData = GetStageWork['response'],
	TQueryKey extends QueryKey = GetStageWorkQueryKey,
>(
	workId: GetStageWorkPathParams['workId'],
	stageId: GetStageWorkPathParams['stageId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetStageWork['response'],
				GetStageWork['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetStageWork['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetStageWork['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getStageWorkQueryKey(workId, stageId);
	const query = useQuery({
		...(getStageWorkQueryOptions(
			workId,
			stageId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetStageWork['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
