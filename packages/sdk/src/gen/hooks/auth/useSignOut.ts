import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type { SignOutMutationResponse } from '../../types/auth/SignOut';

type SignOutClient = typeof client<SignOutMutationResponse, Error, never>;
type SignOut = {
	data: SignOutMutationResponse;
	error: Error;
	request: never;
	pathParams: never;
	queryParams: never;
	headerParams: never;
	response: SignOutMutationResponse;
	client: {
		parameters: Partial<Parameters<SignOutClient>[0]>;
		return: Awaited<ReturnType<SignOutClient>>;
	};
};
/**
 * @summary Выйти из системы
 * @link /api/auth/sign-out
 */
export function useSignOut(
	options: {
		mutation?: UseMutationOptions<SignOut['response'], SignOut['error']>;
		client?: SignOut['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useSignOut');
	return useMutation({
		mutationFn: async () => {
			const res = await client<SignOut['data'], SignOut['error'], void>({
				method: 'post',
				url: '/api/auth/sign-out',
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
