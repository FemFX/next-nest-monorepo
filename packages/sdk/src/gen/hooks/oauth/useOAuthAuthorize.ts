import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	OAuthAuthorizePathParams,
	OAuthAuthorizeQueryResponse,
} from '../../types/oauth/OAuthAuthorize';

type OAuthAuthorizeClient = typeof client<
	OAuthAuthorizeQueryResponse,
	Error,
	never
>;
type OAuthAuthorize = {
	data: OAuthAuthorizeQueryResponse;
	error: Error;
	request: never;
	pathParams: OAuthAuthorizePathParams;
	queryParams: never;
	headerParams: never;
	response: OAuthAuthorizeQueryResponse;
	client: {
		parameters: Partial<Parameters<OAuthAuthorizeClient>[0]>;
		return: Awaited<ReturnType<OAuthAuthorizeClient>>;
	};
};
export const oAuthAuthorizeQueryKey = (
	provider: OAuthAuthorizePathParams['provider'],
) =>
	[
		{ url: '/api/oauth/:provider/authorize', params: { provider: provider } },
	] as const;
export type OAuthAuthorizeQueryKey = ReturnType<typeof oAuthAuthorizeQueryKey>;
export function oAuthAuthorizeQueryOptions(
	provider: OAuthAuthorizePathParams['provider'],
	options: OAuthAuthorize['client']['parameters'] = {},
) {
	const queryKey = oAuthAuthorizeQueryKey(provider);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<OAuthAuthorize['data'], OAuthAuthorize['error']>(
				{
					method: 'get',
					url: `/api/oauth/${provider}/authorize`,
					...options,
				},
			);
			return res.data;
		},
	});
}
/**
 * @summary Начать аутентификацию
 * @link /api/oauth/:provider/authorize
 */
export function useOAuthAuthorize<
	TData = OAuthAuthorize['response'],
	TQueryData = OAuthAuthorize['response'],
	TQueryKey extends QueryKey = OAuthAuthorizeQueryKey,
>(
	provider: OAuthAuthorizePathParams['provider'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				OAuthAuthorize['response'],
				OAuthAuthorize['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: OAuthAuthorize['client']['parameters'];
	} = {},
): UseQueryResult<TData, OAuthAuthorize['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey = queryOptions?.queryKey ?? oAuthAuthorizeQueryKey(provider);
	const query = useQuery({
		...(oAuthAuthorizeQueryOptions(
			provider,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, OAuthAuthorize['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
