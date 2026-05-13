import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetPlanPaymentsOptionsQueryParams,
	GetPlanPaymentsOptionsQueryResponse,
} from '../../types/planPayments/GetPlanPaymentsOptions';

type GetPlanPaymentsOptionsClient = typeof client<
	GetPlanPaymentsOptionsQueryResponse,
	Error,
	never
>;
type GetPlanPaymentsOptions = {
	data: GetPlanPaymentsOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetPlanPaymentsOptionsQueryParams;
	headerParams: never;
	response: GetPlanPaymentsOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetPlanPaymentsOptionsClient>[0]>;
		return: Awaited<ReturnType<GetPlanPaymentsOptionsClient>>;
	};
};
export const getPlanPaymentsOptionsQueryKey = (
	params?: GetPlanPaymentsOptions['queryParams'],
) =>
	[{ url: '/api/plan-payments/options' }, ...(params ? [params] : [])] as const;
export type GetPlanPaymentsOptionsQueryKey = ReturnType<
	typeof getPlanPaymentsOptionsQueryKey
>;
export function getPlanPaymentsOptionsQueryOptions(
	params?: GetPlanPaymentsOptions['queryParams'],
	options: GetPlanPaymentsOptions['client']['parameters'] = {},
) {
	const queryKey = getPlanPaymentsOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetPlanPaymentsOptions['data'],
				GetPlanPaymentsOptions['error']
			>({
				method: 'get',
				url: '/api/plan-payments/options',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение плановых платежей в формате ключ-значение (value-content).
 * @summary Список опции
 * @link /api/plan-payments/options
 */
export function useGetPlanPaymentsOptions<
	TData = GetPlanPaymentsOptions['response'],
	TQueryData = GetPlanPaymentsOptions['response'],
	TQueryKey extends QueryKey = GetPlanPaymentsOptionsQueryKey,
>(
	params?: GetPlanPaymentsOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetPlanPaymentsOptions['response'],
				GetPlanPaymentsOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetPlanPaymentsOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetPlanPaymentsOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getPlanPaymentsOptionsQueryKey(params);
	const query = useQuery({
		...(getPlanPaymentsOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetPlanPaymentsOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
