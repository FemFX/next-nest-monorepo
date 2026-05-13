import client from '@manage-easy/sdk/client';
import {
	SignInMutationRequest,
	SignInMutationResponse,
} from '@manage-easy/sdk/types';
import { useInvalidationForMutation } from '@manage-easy/sdk/use-invalidation-for-mutation';
import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import { signInSetCookie } from './use-sign-in-action';

export type SignInClient = typeof client<
	SignInMutationResponse,
	Error,
	SignInMutationRequest
>;
export type SignIn = {
	data: SignInMutationResponse;
	error: Error;
	request: SignInMutationRequest;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: SignInMutationResponse;
	client: {
		parameters: Partial<Parameters<SignInClient>[0]>;
		return: Awaited<ReturnType<SignInClient>>;
	};
};
/**
 * @summary Войти в систему
 * @link /api/auth/sign-in
 */
export function useSignIn(
	options: {
		mutation?: UseMutationOptions<
			SignIn['response'],
			SignIn['error'],
			{
				data: SignIn['request'];
			}
		>;
		client?: SignIn['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useSignIn');
	return useMutation({
		mutationFn: async ({ data }) => {
			if (process.env.NEXT_PUBLIC_USE_FORCE_SIGN_IN_COOKIE_SET) {
				console.log('server');
				return signInSetCookie({ data, clientOptions });
			}
			console.log('client');

			const res = await client<
				SignIn['data'],
				SignIn['error'],
				SignIn['request']
			>({
				method: 'post',
				url: '/api/auth/sign-in',
				data,
				...clientOptions,
			});
			return res.data;
		},
		...mutationOptions,
		onSuccess: async (...args) => {
			const [argData, ...argsRest] = args;
			if (invalidationOnSuccess)
				await invalidationOnSuccess(argData, ...argsRest);
			if (mutationOptions?.onSuccess) mutationOptions.onSuccess(...args);
		},
	});
}
