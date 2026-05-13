import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	ChangePassword400,
	ChangePassword403,
	ChangePasswordMutationRequest,
	ChangePasswordMutationResponse,
	ChangePasswordPathParams,
} from '../../types/users/ChangePassword';

type ChangePasswordClient = typeof client<
	ChangePasswordMutationResponse,
	ChangePassword400 | ChangePassword403,
	ChangePasswordMutationRequest
>;
type ChangePassword = {
	data: ChangePasswordMutationResponse;
	error: ChangePassword400 | ChangePassword403;
	request: ChangePasswordMutationRequest;
	pathParams: ChangePasswordPathParams;
	queryParams: never;
	headerParams: never;
	response: ChangePasswordMutationResponse;
	client: {
		parameters: Partial<Parameters<ChangePasswordClient>[0]>;
		return: Awaited<ReturnType<ChangePasswordClient>>;
	};
};
/**
 * @description Смена пароля пользователя.
 * @summary Сменить пароль
 * @link /api/users/:id/password
 */
export function useChangePassword(
	options: {
		mutation?: UseMutationOptions<
			ChangePassword['response'],
			ChangePassword['error'],
			{
				id: ChangePasswordPathParams['id'];
				data: ChangePassword['request'];
			}
		>;
		client?: ChangePassword['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useChangePassword');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				ChangePassword['data'],
				ChangePassword['error'],
				ChangePassword['request']
			>({
				method: 'patch',
				url: `/api/users/${id}/password`,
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
