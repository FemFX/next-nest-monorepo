import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetPlanPaymentPathParams,
	GetPlanPaymentQueryResponse,
} from '../../types/planPayments/GetPlanPayment';

type GetPlanPaymentClient = typeof client<
	GetPlanPaymentQueryResponse,
	Error,
	never
>;
type GetPlanPayment = {
	data: GetPlanPaymentQueryResponse;
	error: Error;
	request: never;
	pathParams: GetPlanPaymentPathParams;
	queryParams: never;
	headerParams: never;
	response: GetPlanPaymentQueryResponse;
	client: {
		parameters: Partial<Parameters<GetPlanPaymentClient>[0]>;
		return: Awaited<ReturnType<GetPlanPaymentClient>>;
	};
};
export const getPlanPaymentQueryKey = (id: GetPlanPaymentPathParams['id']) =>
	[{ url: '/api/plan-payments/:id', params: { id: id } }] as const;
export type GetPlanPaymentQueryKey = ReturnType<typeof getPlanPaymentQueryKey>;
export function getPlanPaymentQueryOptions(
	id: GetPlanPaymentPathParams['id'],
	options: GetPlanPayment['client']['parameters'] = {},
) {
	const queryKey = getPlanPaymentQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<GetPlanPayment['data'], GetPlanPayment['error']>(
				{
					method: 'get',
					url: `/api/plan-payments/${id}`,
					...options,
				},
			);
			return res.data;
		},
	});
}
/**
 * @description Поиск конкретной плановый платеж по идентификатору.
 * @summary Найти
 * @link /api/plan-payments/:id
 */
export function useGetPlanPayment<
	TData = GetPlanPayment['response'],
	TQueryData = GetPlanPayment['response'],
	TQueryKey extends QueryKey = GetPlanPaymentQueryKey,
>(
	id: GetPlanPaymentPathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetPlanPayment['response'],
				GetPlanPayment['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetPlanPayment['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetPlanPayment['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getPlanPaymentQueryKey(id);
	const query = useQuery({
		...(getPlanPaymentQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetPlanPayment['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
