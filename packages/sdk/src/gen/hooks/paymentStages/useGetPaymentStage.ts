import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetPaymentStagePathParams,
	GetPaymentStageQueryResponse,
} from '../../types/paymentStages/GetPaymentStage';

type GetPaymentStageClient = typeof client<
	GetPaymentStageQueryResponse,
	Error,
	never
>;
type GetPaymentStage = {
	data: GetPaymentStageQueryResponse;
	error: Error;
	request: never;
	pathParams: GetPaymentStagePathParams;
	queryParams: never;
	headerParams: never;
	response: GetPaymentStageQueryResponse;
	client: {
		parameters: Partial<Parameters<GetPaymentStageClient>[0]>;
		return: Awaited<ReturnType<GetPaymentStageClient>>;
	};
};
export const getPaymentStageQueryKey = (id: GetPaymentStagePathParams['id']) =>
	[{ url: '/api/payment-stages/:id', params: { id: id } }] as const;
export type GetPaymentStageQueryKey = ReturnType<
	typeof getPaymentStageQueryKey
>;
export function getPaymentStageQueryOptions(
	id: GetPaymentStagePathParams['id'],
	options: GetPaymentStage['client']['parameters'] = {},
) {
	const queryKey = getPaymentStageQueryKey(id);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetPaymentStage['data'],
				GetPaymentStage['error']
			>({
				method: 'get',
				url: `/api/payment-stages/${id}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @description Поиск конкретной плановый платеж по идентификатору.
 * @summary Найти
 * @link /api/payment-stages/:id
 */
export function useGetPaymentStage<
	TData = GetPaymentStage['response'],
	TQueryData = GetPaymentStage['response'],
	TQueryKey extends QueryKey = GetPaymentStageQueryKey,
>(
	id: GetPaymentStagePathParams['id'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetPaymentStage['response'],
				GetPaymentStage['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetPaymentStage['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetPaymentStage['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? getPaymentStageQueryKey(id);
	const query = useQuery({
		...(getPaymentStageQueryOptions(
			id,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetPaymentStage['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
