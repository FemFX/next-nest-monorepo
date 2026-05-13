import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetPlanPaymentsQueryParams,
	GetPlanPaymentsQueryResponse,
} from '../../types/planPayments/GetPlanPayments';

type GetPlanPaymentsClient = typeof client<
	GetPlanPaymentsQueryResponse,
	Error,
	never
>;
type GetPlanPayments = {
	data: GetPlanPaymentsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetPlanPaymentsQueryParams;
	headerParams: never;
	response: GetPlanPaymentsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetPlanPaymentsClient>[0]>;
		return: Awaited<ReturnType<GetPlanPaymentsClient>>;
	};
};
export const getPlanPaymentsQueryKey = (
	params?: GetPlanPayments['queryParams'],
) => [{ url: '/api/plan-payments' }, ...(params ? [params] : [])] as const;
export type GetPlanPaymentsQueryKey = ReturnType<
	typeof getPlanPaymentsQueryKey
>;
export function getPlanPaymentsQueryOptions(
	params?: GetPlanPayments['queryParams'],
	options: GetPlanPayments['client']['parameters'] = {},
) {
	const queryKey = getPlanPaymentsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetPlanPayments['data'],
				GetPlanPayments['error']
			>({
				method: 'get',
				url: '/api/plan-payments',
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Получение плановых платежей.
 * @summary Список
 * @link /api/plan-payments
 */
export function useGetPlanPayments<
	TData = GetPlanPayments['response'],
	TQueryData = GetPlanPayments['response'],
	TQueryKey extends QueryKey = GetPlanPaymentsQueryKey,
>(
	params?: GetPlanPayments['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetPlanPayments['response'],
				GetPlanPayments['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetPlanPayments['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetPlanPayments['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getPlanPaymentsQueryKey(params);
	const query = useQuery({
		...(getPlanPaymentsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetPlanPayments['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
