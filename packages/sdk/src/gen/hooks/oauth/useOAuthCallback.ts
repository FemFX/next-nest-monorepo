import { queryOptions, useQuery } from '@tanstack/react-query';
import type {
	QueryKey,
	QueryObserverOptions,
	UseQueryResult,
} from '@tanstack/react-query';
import client from '../../../client';
import type {
	OAuthCallbackPathParams,
	OAuthCallbackQueryParams,
	OAuthCallbackQueryResponse,
} from '../../types/oauth/OAuthCallback';

type OAuthCallbackClient = typeof client<
	OAuthCallbackQueryResponse,
	Error,
	never
>;
type OAuthCallback = {
	data: OAuthCallbackQueryResponse;
	error: Error;
	request: never;
	pathParams: OAuthCallbackPathParams;
	queryParams: OAuthCallbackQueryParams;
	headerParams: never;
	response: OAuthCallbackQueryResponse;
	client: {
		parameters: Partial<Parameters<OAuthCallbackClient>[0]>;
		return: Awaited<ReturnType<OAuthCallbackClient>>;
	};
};
export const oAuthCallbackQueryKey = (
	provider: OAuthCallbackPathParams['provider'],
	params?: OAuthCallback['queryParams'],
) =>
	[
		{ url: '/api/oauth/:provider/callback', params: { provider: provider } },
		...(params ? [params] : []),
	] as const;
export type OAuthCallbackQueryKey = ReturnType<typeof oAuthCallbackQueryKey>;
export function oAuthCallbackQueryOptions(
	provider: OAuthCallbackPathParams['provider'],
	params?: OAuthCallback['queryParams'],
	options: OAuthCallback['client']['parameters'] = {},
) {
	const queryKey = oAuthCallbackQueryKey(provider, params);
	return queryOptions({
		queryKey,
		queryFn: async () => {
			const res = await client<OAuthCallback['data'], OAuthCallback['error']>({
				method: 'get',
				url: `/api/oauth/${provider}/callback`,
				params,
				...options,
			});
			return res.data;
		},
	});
}
/**
 * @summary Обработать callback
 * @link /api/oauth/:provider/callback
 */
export function useOAuthCallback<
	TData = OAuthCallback['response'],
	TQueryData = OAuthCallback['response'],
	TQueryKey extends QueryKey = OAuthCallbackQueryKey,
>(
	provider: OAuthCallbackPathParams['provider'],
	params?: OAuthCallback['queryParams'],
	options: {
		query?: Partial<
			QueryObserverOptions<
				OAuthCallback['response'],
				OAuthCallback['error'],
				TData,
				TQueryData,
				TQueryKey
			>
		>;
		client?: OAuthCallback['client']['parameters'];
	} = {},
): UseQueryResult<TData, OAuthCallback['error']> & {
	queryKey: TQueryKey;
} {
	const { query: queryOptions, client: clientOptions = {} } = options ?? {};
	const queryKey =
		queryOptions?.queryKey ?? oAuthCallbackQueryKey(provider, params);
	const query = useQuery({
		...(oAuthCallbackQueryOptions(
			provider,
			params,
			clientOptions,
		) as unknown as QueryObserverOptions),
		queryKey,
		...(queryOptions as unknown as Omit<QueryObserverOptions, 'queryKey'>),
	}) as UseQueryResult<TData, OAuthCallback['error']> & {
		queryKey: TQueryKey;
	};
	query.queryKey = queryKey as TQueryKey;
	return query;
}
