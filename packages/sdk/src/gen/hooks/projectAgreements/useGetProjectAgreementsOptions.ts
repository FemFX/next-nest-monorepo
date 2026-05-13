import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetProjectAgreementsOptionsQueryParams,
	GetProjectAgreementsOptionsQueryResponse,
} from '../../types/projectAgreements/GetProjectAgreementsOptions';

type GetProjectAgreementsOptionsClient = typeof client<
	GetProjectAgreementsOptionsQueryResponse,
	Error,
	never
>;
type GetProjectAgreementsOptions = {
	data: GetProjectAgreementsOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetProjectAgreementsOptionsQueryParams;
	headerParams: never;
	response: GetProjectAgreementsOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetProjectAgreementsOptionsClient>[0]>;
		return: Awaited<ReturnType<GetProjectAgreementsOptionsClient>>;
	};
};
export const getProjectAgreementsOptionsQueryKey = (
	params?: GetProjectAgreementsOptions['queryParams'],
) =>
	[
		{ url: '/api/projects/additional-agreements/options' },
		...(params ? [params] : []),
	] as const;
export type GetProjectAgreementsOptionsQueryKey = ReturnType<
	typeof getProjectAgreementsOptionsQueryKey
>;
export function getProjectAgreementsOptionsQueryOptions(
	params?: GetProjectAgreementsOptions['queryParams'],
	options: GetProjectAgreementsOptions['client']['parameters'] = {},
) {
	const queryKey = getProjectAgreementsOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetProjectAgreementsOptions['data'],
				GetProjectAgreementsOptions['error']
			>({
				method: 'get',
				url: '/api/projects/additional-agreements/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Опции
 * @link /api/projects/additional-agreements/options
 */
export function useGetProjectAgreementsOptions<
	TData = GetProjectAgreementsOptions['response'],
	TQueryData = GetProjectAgreementsOptions['response'],
	TQueryKey extends QueryKey = GetProjectAgreementsOptionsQueryKey,
>(
	params?: GetProjectAgreementsOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetProjectAgreementsOptions['response'],
				GetProjectAgreementsOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetProjectAgreementsOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetProjectAgreementsOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getProjectAgreementsOptionsQueryKey(params);
	const query = useQuery({
		...(getProjectAgreementsOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetProjectAgreementsOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
