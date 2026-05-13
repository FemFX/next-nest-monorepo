import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetCounterpartyContactPathParams,
	GetCounterpartyContactQueryResponse,
} from '../../types/counterpartyContacts/GetCounterpartyContact';

type GetCounterpartyContactClient = typeof client<
	GetCounterpartyContactQueryResponse,
	Error,
	never
>;
type GetCounterpartyContact = {
	data: GetCounterpartyContactQueryResponse;
	error: Error;
	request: never;
	pathParams: GetCounterpartyContactPathParams;
	queryParams: never;
	headerParams: never;
	response: GetCounterpartyContactQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCounterpartyContactClient>[0]>;
		return: Awaited<ReturnType<GetCounterpartyContactClient>>;
	};
};
export const getCounterpartyContactQueryKey = (
	contactId: GetCounterpartyContactPathParams['contactId'],
	counterpartyId: GetCounterpartyContactPathParams['counterpartyId'],
) =>
	[
		{
			url: '/api/counterparties/:counterpartyId/contacts/:contactId',
			params: { counterpartyId: counterpartyId, contactId: contactId },
		},
	] as const;
export type GetCounterpartyContactQueryKey = ReturnType<
	typeof getCounterpartyContactQueryKey
>;
export function getCounterpartyContactQueryOptions(
	contactId: GetCounterpartyContactPathParams['contactId'],
	counterpartyId: GetCounterpartyContactPathParams['counterpartyId'],
	options: GetCounterpartyContact['client']['parameters'] = {},
) {
	const queryKey = getCounterpartyContactQueryKey(contactId, counterpartyId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetCounterpartyContact['data'],
				GetCounterpartyContact['error']
			>({
				method: 'get',
				url: `/api/counterparties/${counterpartyId}/contacts/${contactId}`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Найти
 * @link /api/counterparties/:counterpartyId/contacts/:contactId
 */
export function useGetCounterpartyContact<
	TData = GetCounterpartyContact['response'],
	TQueryData = GetCounterpartyContact['response'],
	TQueryKey extends QueryKey = GetCounterpartyContactQueryKey,
>(
	contactId: GetCounterpartyContactPathParams['contactId'],
	counterpartyId: GetCounterpartyContactPathParams['counterpartyId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCounterpartyContact['response'],
				GetCounterpartyContact['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCounterpartyContact['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCounterpartyContact['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ??
		getCounterpartyContactQueryKey(contactId, counterpartyId);
	const query = useQuery({
		...(getCounterpartyContactQueryOptions(
			contactId,
			counterpartyId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCounterpartyContact['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
