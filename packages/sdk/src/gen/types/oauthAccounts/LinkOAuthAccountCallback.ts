import type { PathOAuthProvider } from '../PathOAuthProvider';

export type LinkOAuthAccountCallbackPathParams = {
	/**
	 * @type string
	 */
	provider: PathOAuthProvider;
};
export type LinkOAuthAccountCallbackQueryParams = {
	/**
	 * @type string | undefined
	 */
	state?: string;
	/**
	 * @type string | undefined
	 */
	code?: string;
};
export type LinkOAuthAccountCallback200 = unknown;
export type LinkOAuthAccountCallbackQueryResponse = unknown;
export type LinkOAuthAccountCallbackQuery = {
	Response: LinkOAuthAccountCallbackQueryResponse;
	PathParams: LinkOAuthAccountCallbackPathParams;
	QueryParams: LinkOAuthAccountCallbackQueryParams;
};
