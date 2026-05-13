import type { PathOAuthProvider } from '../PathOAuthProvider';

export type OAuthCallbackPathParams = {
	/**
	 * @type string
	 */
	provider: PathOAuthProvider;
};
export type OAuthCallbackQueryParams = {
	/**
	 * @type string | undefined
	 */
	state?: string;
	/**
	 * @type string | undefined
	 */
	code?: string;
};
export type OAuthCallback200 = unknown;
export type OAuthCallbackQueryResponse = unknown;
export type OAuthCallbackQuery = {
	Response: OAuthCallbackQueryResponse;
	PathParams: OAuthCallbackPathParams;
	QueryParams: OAuthCallbackQueryParams;
};
