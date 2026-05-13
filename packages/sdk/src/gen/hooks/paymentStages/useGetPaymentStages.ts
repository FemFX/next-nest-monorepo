import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetPaymentStagesQueryParams,
	GetPaymentStagesQueryResponse,
} from '../../types/paymentStages/GetPaymentStages';

type GetPaymentStagesClient = typeof client<
	GetPaymentStagesQueryResponse,
	Error,
	never
>;
type GetPaymentStages = {
	data: GetPaymentStagesQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetPaymentStagesQueryParams;
	headerParams: never;
	response: GetPaymentStagesQueryResponse;
	client: {
		parameters: Partial<Parameters<GetPaymentStagesClient>[0]>;
		return: Awaited<ReturnType<GetPaymentStagesClient>>;
	};
};
export const getPaymentStagesQueryKey = (
	params?: GetPaymentStages['queryParams'],
) => [{ url: '/api/payment-stages' }, ...(params ? [params] : [])] as const;
export type GetPaymentStagesQueryKey = ReturnType<
	typeof getPaymentStagesQueryKey
>;
export function getPaymentStagesQueryOptions(
	params?: GetPaymentStages['queryParams'],
	options: GetPaymentStages['client']['parameters'] = {},
) {
	const queryKey = getPaymentStagesQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetPaymentStages['data'],
				GetPaymentStages['error']
			>({
				method: 'get',
				url: '/api/payment-stages',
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
 * @link /api/payment-stages
 */
export function useGetPaymentStages<
	TData = GetPaymentStages['response'],
	TQueryData = GetPaymentStages['response'],
	TQueryKey extends QueryKey = GetPaymentStagesQueryKey,
>(
	params?: GetPaymentStages['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetPaymentStages['response'],
				GetPaymentStages['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetPaymentStages['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetPaymentStages['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getPaymentStagesQueryKey(params);
	const query = useQuery({
		...(getPaymentStagesQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetPaymentStages['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
