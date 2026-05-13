import type { PathOAuthProvider } from '../PathOAuthProvider';

export type OAuthAuthorizePathParams = {
	/**
	 * @type string
	 */
	provider: PathOAuthProvider;
};
export type OAuthAuthorize302 = unknown;
export type OAuthAuthorizeQueryResponse = unknown;
export type OAuthAuthorizeQuery = {
	Response: OAuthAuthorizeQueryResponse;
	PathParams: OAuthAuthorizePathParams;
};
