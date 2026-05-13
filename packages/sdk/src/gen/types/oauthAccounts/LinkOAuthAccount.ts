import type { PathOAuthProvider } from '../PathOAuthProvider';

export type LinkOAuthAccountPathParams = {
	/**
	 * @type string
	 */
	provider: PathOAuthProvider;
};
export type LinkOAuthAccount200 = unknown;
export type LinkOAuthAccountQueryResponse = unknown;
export type LinkOAuthAccountQuery = {
	Response: LinkOAuthAccountQueryResponse;
	PathParams: LinkOAuthAccountPathParams;
};
