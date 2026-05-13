import type { OAuthAccountEntity } from '../OAuthAccountEntity';
import type { PathOAuthProvider } from '../PathOAuthProvider';

export type UnlinkOAuthAccountPathParams = {
	/**
	 * @type string
	 */
	providerUserId: string;
	/**
	 * @type string
	 */
	providerId: PathOAuthProvider;
};
export type UnlinkOAuthAccount200 = OAuthAccountEntity;
export type UnlinkOAuthAccountMutationResponse = OAuthAccountEntity;
export type UnlinkOAuthAccountMutation = {
	Response: UnlinkOAuthAccountMutationResponse;
	PathParams: UnlinkOAuthAccountPathParams;
};
