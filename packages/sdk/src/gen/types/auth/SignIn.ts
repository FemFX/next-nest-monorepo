import type { SignInDto } from '../SignInDto';

export type SignIn200 = unknown;
export type SignInMutationRequest = SignInDto;
export type SignInMutationResponse = unknown;
export type SignInMutation = {
	Response: SignInMutationResponse;
	Request: SignInMutationRequest;
};
