import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetStagePathParams,
	GetStageQueryResponse,
} from '../../types/stages/GetStage';

type GetStageClient = typeof client<GetStageQueryResponse, Error, never>;
type GetStage = {
	data: GetStageQueryResponse;
	error: Error;
	request: never;
	pathParams: GetStagePathParams;
	queryParams: never;
	headerParams: never;
	response: GetStageQueryResponse;
	client: {
		parameters: Partial<Parameters<GetStageClient>[0]>;
		return: Awaited<ReturnType<GetStageClient>>;
	};
};
export const getStageQueryKey = (id: GetStagePathParams['id']) =>
	[{ url: '/api/stages/:id', params: { id: id } }] as const;
export type GetStageQueryKey = ReturnType<typeof getStageQueryKey>;
export function getStageQueryOptions(
	id: GetStagePathParams['id'],
	options: GetStage['client']['parameters'] = {},
) {
	const queryKey = getStageQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetStage['data'], GetStage['error']>({
				method: 'get',
				url: `/api/stages/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/stages/:id
 */
export function useGetStage<
	TData = GetStage['response'],
	TQueryData = GetStage['response'],
	TQueryKey extends QueryKey = GetStageQueryKey,
>(
	id: GetStagePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetStage['response'],
				GetStage['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetStage['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetStage['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getStageQueryKey(id);
	const query = useQuery({
		...(getStageQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetStage['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
