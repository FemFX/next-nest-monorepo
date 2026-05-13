import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetPaymentStagesOptionsQueryParams,
	GetPaymentStagesOptionsQueryResponse,
} from '../../types/paymentStages/GetPaymentStagesOptions';

type GetPaymentStagesOptionsClient = typeof client<
	GetPaymentStagesOptionsQueryResponse,
	Error,
	never
>;
type GetPaymentStagesOptions = {
	data: GetPaymentStagesOptionsQueryResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: GetPaymentStagesOptionsQueryParams;
	headerParams: never;
	response: GetPaymentStagesOptionsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetPaymentStagesOptionsClient>[0]>;
		return: Awaited<ReturnType<GetPaymentStagesOptionsClient>>;
	};
};
export const getPaymentStagesOptionsQueryKey = (
	params?: GetPaymentStagesOptions['queryParams'],
) =>
	[
		{ url: '/api/payment-stages/options' },
		...(params ? [params] : []),
	] as const;
export type GetPaymentStagesOptionsQueryKey = ReturnType<
	typeof getPaymentStagesOptionsQueryKey
>;
export function getPaymentStagesOptionsQueryOptions(
	params?: GetPaymentStagesOptions['queryParams'],
	options: GetPaymentStagesOptions['client']['parameters'] = {},
) {
	const queryKey = getPaymentStagesOptionsQueryKey(params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetPaymentStagesOptions['data'],
				GetPaymentStagesOptions['error']
			>({
				method: 'get',
				url: '/api/payment-stages/options',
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
 * @link /api/payment-stages/options
 */
export function useGetPaymentStagesOptions<
	TData = GetPaymentStagesOptions['response'],
	TQueryData = GetPaymentStagesOptions['response'],
	TQueryKey extends QueryKey = GetPaymentStagesOptionsQueryKey,
>(
	params?: GetPaymentStagesOptions['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetPaymentStagesOptions['response'],
				GetPaymentStagesOptions['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetPaymentStagesOptions['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetPaymentStagesOptions['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getPaymentStagesOptionsQueryKey(params);
	const query = useQuery({
		...(getPaymentStagesOptionsQueryOptions(
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetPaymentStagesOptions['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
