import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	SignInMutationRequest,
	SignInMutationResponse,
} from '../../types/auth/SignIn';

type SignInClient = typeof client<
	SignInMutationResponse,
	Error,
	SignInMutationRequest
>;
type SignIn = {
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
