import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	UpdateUserMutationRequest,
	UpdateUserMutationResponse,
	UpdateUserPathParams,
} from '../../types/users/UpdateUser';

type UpdateUserClient = typeof client<
	UpdateUserMutationResponse,
	Error,
	UpdateUserMutationRequest
>;
type UpdateUser = {
	data: UpdateUserMutationResponse;
	error: Error;
	request: UpdateUserMutationRequest;
	pathParams: UpdateUserPathParams;
	queryParams: never;
	headerParams: never;
	response: UpdateUserMutationResponse;
	client: {
		parameters: Partial<Parameters<UpdateUserClient>[0]>;
		return: Awaited<ReturnType<UpdateUserClient>>;
	};
};
/**
 * @description Обновление существующего пользователя.
 * @summary Обновить
 * @link /api/users/:id
 */
export function useUpdateUser(
	options: {
		mutation?: UseMutationOptions<
			UpdateUser['response'],
			UpdateUser['error'],
			{
				id: UpdateUserPathParams['id'];
				data?: UpdateUser['request'];
			}
		>;
		client?: UpdateUser['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useUpdateUser');
	return useMutation({
		mutationFn: async ({ id, data }) => {
			const res = await client<
				UpdateUser['data'],
				UpdateUser['error'],
				UpdateUser['request']
			>({
				method: 'patch',
				url: `/api/users/${id}`,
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
