import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectFinancesPathParams,
	GetProjectFinancesQueryResponse,
} from '../../types/projects/GetProjectFinances';

type GetProjectFinancesClient = typeof client<
	GetProjectFinancesQueryResponse,
	Error,
	never
>;
type GetProjectFinances = {
	data: GetProjectFinancesQueryResponse;
	error: Error;
	request: never;
	pathParams: GetProjectFinancesPathParams;
	queryParams: never;
	headerParams: never;
	response: GetProjectFinancesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectFinancesClient>[0]>;
		return: Awaited<ReturnType<GetProjectFinancesClient>>;
	};
};
export const getProjectFinancesQueryKey = (
	id: GetProjectFinancesPathParams['id'],
) => [{ url: '/api/projects/:id/finances', params: { id: id } }] as const;
export type GetProjectFinancesQueryKey = ReturnType<
	typeof getProjectFinancesQueryKey
>;
export function getProjectFinancesQueryOptions(
	id: GetProjectFinancesPathParams['id'],
	options: GetProjectFinances['client']['parameters'] = {},
) {
	const queryKey = getProjectFinancesQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectFinances['data'],
				GetProjectFinances['error']
			>({
				method: 'get',
				url: `/api/projects/${id}/finances`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Финансы
 * @link /api/projects/:id/finances
 */
export function useGetProjectFinances<
	TData = GetProjectFinances['response'],
	TQueryData = GetProjectFinances['response'],
	TQueryKey extends QueryKey = GetProjectFinancesQueryKey,
>(
	id: GetProjectFinancesPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectFinances['response'],
				GetProjectFinances['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectFinances['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectFinances['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getProjectFinancesQueryKey(id);
	const query = useQuery({
		...(getProjectFinancesQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectFinances['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
