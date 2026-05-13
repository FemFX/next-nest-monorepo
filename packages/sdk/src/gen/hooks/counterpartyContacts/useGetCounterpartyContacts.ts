import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	GetCounterpartyContactsPathParams,
	GetCounterpartyContactsQueryResponse,
} from '../../types/counterpartyContacts/GetCounterpartyContacts';

type GetCounterpartyContactsClient = typeof client<
	GetCounterpartyContactsQueryResponse,
	Error,
	never
>;
type GetCounterpartyContacts = {
	data: GetCounterpartyContactsQueryResponse;
	error: Error;
	request: never;
	pathParams: GetCounterpartyContactsPathParams;
	queryParams: never;
	headerParams: never;
	response: GetCounterpartyContactsQueryResponse;
	client: {
		parameters: Partial<Parameters<GetCounterpartyContactsClient>[0]>;
		return: Awaited<ReturnType<GetCounterpartyContactsClient>>;
	};
};
export const getCounterpartyContactsQueryKey = (
	counterpartyId: GetCounterpartyContactsPathParams['counterpartyId'],
) =>
	[
		{
			url: '/api/counterparties/:counterpartyId/contacts',
			params: { counterpartyId: counterpartyId },
		},
	] as const;
export type GetCounterpartyContactsQueryKey = ReturnType<
	typeof getCounterpartyContactsQueryKey
>;
export function getCounterpartyContactsQueryOptions(
	counterpartyId: GetCounterpartyContactsPathParams['counterpartyId'],
	options: GetCounterpartyContacts['client']['parameters'] = {},
) {
	const queryKey = getCounterpartyContactsQueryKey(counterpartyId);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<
				GetCounterpartyContacts['data'],
				GetCounterpartyContacts['error']
			>({
				method: 'get',
				url: `/api/counterparties/${counterpartyId}/contacts`,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Список
 * @link /api/counterparties/:counterpartyId/contacts
 */
export function useGetCounterpartyContacts<
	TData = GetCounterpartyContacts['response'],
	TQueryData = GetCounterpartyContacts['response'],
	TQueryKey extends QueryKey = GetCounterpartyContactsQueryKey,
>(
	counterpartyId: GetCounterpartyContactsPathParams['counterpartyId'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				GetCounterpartyContacts['response'],
				GetCounterpartyContacts['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: GetCounterpartyContacts['client']['parameters'];
	} = {},
): UseQueryResult<TData, GetCounterpartyContacts['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? getCounterpartyContactsQueryKey(counterpartyId);
	const query = useQuery({
		...(getCounterpartyContactsQueryOptions(
			counterpartyId,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, GetCounterpartyContacts['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
