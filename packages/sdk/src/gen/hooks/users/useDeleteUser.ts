import { useMutation } from '@tanstack/react-query';
import type { UseMutationOptions } from '@tanstack/react-query';
import client from '../../../client';
import { useInvalidationForMutation } from '../../../tanstack-query/use-invalidation-for-mutation';
import type {
	DeleteUserMutationResponse,
	DeleteUserPathParams,
} from '../../types/users/DeleteUser';

type DeleteUserClient = typeof client<DeleteUserMutationResponse, Error, never>;
type DeleteUser = {
	data: DeleteUserMutationResponse;
	error: Error;
	request: never;
	pathParams: DeleteUserPathParams;
	queryParams: never;
	headerParams: never;
	response: DeleteUserMutationResponse;
	client: {
		parameters: Partial<Parameters<DeleteUserClient>[0]>;
		return: Awaited<ReturnType<DeleteUserClient>>;
	};
};
/**
 * @description Удаление пользователя.
 * @summary Удалить
 * @link /api/users/:id
 */
export function useDeleteUser(
	options: {
		mutation?: UseMutationOptions<
			DeleteUser['response'],
			DeleteUser['error'],
			{
				id: DeleteUserPathParams['id'];
			}
		>;
		client?: DeleteUser['client']['parameters'];
	} = {},
) {
	const { mutation: mutationOptions, client: clientOptions = {} } =
		options ?? {};
	const invalidationOnSuccess = useInvalidationForMutation('useDeleteUser');
	return useMutation({
		mutationFn: async ({ id }) => {
			const res = await client<
				DeleteUser['data'],
				DeleteUser['error'],
				DeleteUser['request']
			>({
				method: 'delete',
				url: `/api/users/${id}`,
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
